#![allow(non_snake_case)]
//! Decoupled Tauri 2 desktop client host `Nexus.` (`Nexus.exe`, `410x580`).
//!
//! Launches the external `NexusCore` daemon (`NexusCore.exe`) as a loopback-only sidecar process,
//! hands it a freshly generated per-session Bearer token strictly via `NEXUS_API_TOKEN` env,
//! waits for its single-line `--ready-json` readiness handshake, and passes `{ api_base, token }`
//! to the Svelte 5 UI via `get_api_bootstrap`.
//!
//! If `NexusCore.exe` is missing, the client opens cleanly and provides `download_and_start_core`
//! to fetch & SHA256-verify the official `nexus-core` GitHub Release and start it live.

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod addons;
mod core_download;

use std::io::{BufRead, BufReader};
use std::path::PathBuf;
use std::process::{Child, Command, Stdio};
use std::sync::{Arc, Mutex, mpsc};
use std::time::Duration;

use serde::{Deserialize, Serialize};
use tauri::Manager;
use uuid::Uuid;

use crate::core_download::{download_and_verify_core, effective_core_source, load_installed_meta};

#[cfg(target_os = "windows")]
use std::os::windows::process::CommandExt;

#[cfg(target_os = "windows")]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

const SIDECAR_READY_TIMEOUT: Duration = Duration::from_secs(10);

#[derive(Clone, Serialize)]
struct ApiBootstrap {
    api_base: String,
    token: String,
    core_error: Option<String>,
    core_installed: bool,
    core_binary: Option<String>,
    core_repo: String,
    core_tag: Option<String>,
    core_sha256: Option<String>,
}

#[derive(Deserialize)]
struct ReadyEnvelope {
    ready: bool,
    api_base: String,
}

struct CoreRuntime {
    bootstrap: ApiBootstrap,
    child: Option<Child>,
}

impl CoreRuntime {
    fn stop_child(&mut self) {
        if let Some(mut child) = self.child.take() {
            // Dropping stdin signals `--exit-on-stdin-eof`; follow up with kill if needed.
            drop(child.stdin.take());
            std::thread::sleep(Duration::from_millis(120));
            let _ = child.kill();
            let _ = child.wait();
        }
    }
}

#[derive(Clone)]
struct CoreHostState {
    inner: Arc<Mutex<CoreRuntime>>,
}

impl CoreHostState {
    fn shutdown(&self) {
        if let Ok(mut guard) = self.inner.lock() {
            guard.stop_child();
        }
    }
}

#[tauri::command]
fn get_api_bootstrap(state: tauri::State<'_, CoreHostState>) -> ApiBootstrap {
    match state.inner.lock() {
        Ok(guard) => guard.bootstrap.clone(),
        Err(_) => empty_bootstrap(Some(
            "Внутренняя ошибка блокировки состояния ядра".to_owned(),
        )),
    }
}

/// Downloads and SHA256-verifies `NexusCore.exe` from GitHub Releases, stops any previous sidecar,
/// starts the freshly verified daemon, and returns the live `ApiBootstrap`.
#[tauri::command]
async fn download_and_start_core(
    state: tauri::State<'_, CoreHostState>,
    repo: Option<String>,
    tag: Option<String>,
) -> Result<ApiBootstrap, String> {
    // Stop running sidecar first so Windows unlocks `NexusCore.exe` before atomic replace.
    if let Ok(mut guard) = state.inner.lock() {
        guard.stop_child();
    }

    let meta = tauri::async_runtime::spawn_blocking(move || {
        download_and_verify_core(repo.as_deref(), tag.as_deref())
    })
    .await
    .map_err(|err| format!("Фоновая задача загрузки прервана: {err}"))??;

    let bin_path = PathBuf::from(&meta.binary_path);
    let (bootstrap, child) = spawn_core_from_path(Some(bin_path));
    if let Some(err) = bootstrap.core_error.clone() {
        return Err(err);
    }

    if let Ok(mut guard) = state.inner.lock() {
        guard.stop_child();
        guard.bootstrap = bootstrap.clone();
        guard.child = child;
    }

    Ok(bootstrap)
}

#[tauri::command]
fn list_addons() -> Result<addons::AddonsSnapshotDto, String> {
    addons::list_addons_in_dir(&addons::default_addons_dir())
}

#[tauri::command]
fn set_addon_enabled(id: String, enabled: bool) -> Result<addons::AddonsSnapshotDto, String> {
    addons::set_addon_enabled_in_dir(&addons::default_addons_dir(), &id, enabled)
}

#[tauri::command]
fn delete_addon(id: String) -> Result<addons::AddonsSnapshotDto, String> {
    addons::delete_addon_in_dir(&addons::default_addons_dir(), &id)
}

#[tauri::command]
fn open_addons_folder() -> Result<String, String> {
    addons::open_addons_folder_os(&addons::default_addons_dir())
}

#[tauri::command]
async fn fetch_addon_marketplace(
    repo: Option<String>,
) -> Result<addons::MarketplaceCatalogDto, String> {
    tauri::async_runtime::spawn_blocking(move || {
        addons::fetch_marketplace_catalog(&addons::default_addons_dir(), repo.as_deref())
    })
    .await
    .map_err(|e| format!("Marketplace task failed: {e}"))?
}

#[tauri::command]
async fn install_marketplace_addon(
    repo: Option<String>,
    file: String,
    sha256: Option<String>,
) -> Result<addons::AddonsSnapshotDto, String> {
    tauri::async_runtime::spawn_blocking(move || {
        addons::install_marketplace_addon_in_dir(
            &addons::default_addons_dir(),
            repo.as_deref(),
            &file,
            sha256.as_deref(),
        )
    })
    .await
    .map_err(|e| format!("Install addon task failed: {e}"))?
}

#[tauri::command]
fn window_minimize(window: tauri::Window) {
    let _ = window.minimize();
}

#[tauri::command]
fn window_close(window: tauri::Window) {
    let _ = window.close();
}

#[tauri::command]
fn window_start_dragging(window: tauri::Window) {
    let _ = window.start_dragging();
}

/// Strictly allowlisted opener for local Telegram MTProto proxy links (`tg://proxy?server=127.0.0.1&...`).
#[tauri::command]
fn open_tg_proxy_link(url: String) -> Result<(), String> {
    if !is_valid_local_tg_proxy_uri(&url) {
        return Err("Разрешены только локальные ссылки tg://proxy?server=127.0.0.1".to_owned());
    }
    #[cfg(target_os = "windows")]
    {
        use std::ffi::OsStr;
        use std::os::windows::ffi::OsStrExt;
        use windows_sys::Win32::UI::Shell::ShellExecuteW;
        use windows_sys::Win32::UI::WindowsAndMessaging::SW_SHOWNORMAL;

        let op: Vec<u16> = OsStr::new("open")
            .encode_wide()
            .chain(std::iter::once(0))
            .collect();
        let wide_url: Vec<u16> = OsStr::new(&url)
            .encode_wide()
            .chain(std::iter::once(0))
            .collect();
        // SAFETY: `url` passed strict `is_valid_local_tg_proxy_uri` validation; both strings are
        // NUL-terminated UTF-16 buffers valid for the duration of `ShellExecuteW`.
        let rc = unsafe {
            ShellExecuteW(
                std::ptr::null_mut(),
                op.as_ptr(),
                wide_url.as_ptr(),
                std::ptr::null(),
                std::ptr::null(),
                SW_SHOWNORMAL,
            )
        } as isize;
        if rc <= 32 {
            return Err(format!(
                "Не удалось открыть tg:// в Telegram (ShellExecuteW={rc}). Скопируйте ссылку и вставьте вручную."
            ));
        }
        Ok(())
    }
    #[cfg(not(target_os = "windows"))]
    {
        Err("Открытие tg:// ссылки поддержано только на Windows".to_owned())
    }
}

fn is_valid_local_tg_proxy_uri(url: &str) -> bool {
    let Some(rest) = url.strip_prefix("tg://proxy?server=127.0.0.1&port=") else {
        return false;
    };
    let Some((port_str, secret_part)) = rest.split_once("&secret=dd") else {
        return false;
    };
    if port_str.is_empty() || port_str.len() > 5 || !port_str.bytes().all(|b| b.is_ascii_digit()) {
        return false;
    }
    let Ok(port) = port_str.parse::<u16>() else {
        return false;
    };
    if port < 1024 {
        return false;
    }
    secret_part.len() == 32
        && secret_part
            .bytes()
            .all(|b| matches!(b, b'0'..=b'9' | b'a'..=b'f'))
}

fn generate_session_token() -> String {
    format!("{}{}", Uuid::new_v4().simple(), Uuid::new_v4().simple())
}

fn empty_bootstrap(core_error: Option<String>) -> ApiBootstrap {
    let src = effective_core_source();
    let meta = load_installed_meta();
    ApiBootstrap {
        api_base: "http://127.0.0.1:17777".to_owned(),
        token: String::new(),
        core_error,
        core_installed: false,
        core_binary: meta.as_ref().map(|m| m.binary_path.clone()),
        core_repo: src.repo,
        core_tag: meta.as_ref().map(|m| m.tag.clone()),
        core_sha256: meta.map(|m| m.sha256),
    }
}

fn locate_core_binary() -> Option<PathBuf> {
    if let Ok(explicit) = std::env::var("NEXUS_CORE_BIN") {
        let p = PathBuf::from(explicit.trim());
        if p.is_file() {
            return Some(p);
        }
    }

    let exe_names: &[&str] = if cfg!(target_os = "windows") {
        &["NexusCore.exe", "nexusd.exe"]
    } else {
        &["NexusCore", "nexusd"]
    };

    for exe_name in exe_names {
        if let Ok(current_exe) = std::env::current_exe()
            && let Some(dir) = current_exe.parent()
        {
            let sibling = dir.join(exe_name);
            if sibling.is_file() && sibling != current_exe {
                return Some(sibling);
            }
            let bin_sub = dir.join("bin").join(exe_name);
            if bin_sub.is_file() {
                return Some(bin_sub);
            }
        }

        if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
            let installed = PathBuf::from(local_app_data)
                .join("NexusCore")
                .join("bin")
                .join(exe_name);
            if installed.is_file() {
                return Some(installed);
            }
        }

        #[cfg(debug_assertions)]
        {
            let dev_candidate = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
                .join("bin")
                .join(exe_name);
            if dev_candidate.is_file() {
                return Some(dev_candidate);
            }
        }
    }

    None
}

fn spawn_core_from_path(explicit_path: Option<PathBuf>) -> (ApiBootstrap, Option<Child>) {
    let token = generate_session_token();
    let Some(bin_path) = explicit_path.or_else(locate_core_binary) else {
        return (
            empty_bootstrap(Some(
                "Ядро NexusCore (NexusCore.exe) ещё не скачано. Нажмите «Скачать ядро с GitHub»."
                    .to_owned(),
            )),
            None,
        );
    };

    let mut cmd = Command::new(&bin_path);
    cmd.args([
        "--port",
        "0",
        "--persistent-db",
        "--ready-json",
        "--exit-on-stdin-eof",
    ])
    .env("NEXUS_API_TOKEN", &token)
    .stdin(Stdio::piped())
    .stdout(Stdio::piped())
    .stderr(Stdio::null());

    #[cfg(target_os = "windows")]
    {
        cmd.creation_flags(CREATE_NO_WINDOW);
    }

    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(err) => {
            return (
                empty_bootstrap(Some(format!("Не удалось запустить NexusCore: {err}"))),
                None,
            );
        }
    };

    let Some(stdout) = child.stdout.take() else {
        let _ = child.kill();
        return (
            empty_bootstrap(Some("Не удалось получить stdout от NexusCore".to_owned())),
            None,
        );
    };

    let (tx, rx) = mpsc::channel::<Result<String, String>>();
    std::thread::spawn(move || {
        let mut reader = BufReader::new(stdout);
        let mut line = String::new();
        match reader.read_line(&mut line) {
            Ok(0) => {
                let _ = tx.send(Err("NexusCore завершился до готовности API".to_owned()));
            }
            Ok(_) => {
                let parsed: Result<ReadyEnvelope, _> = serde_json::from_str(line.trim());
                match parsed {
                    Ok(env) if env.ready && env.api_base.starts_with("http://127.0.0.1:") => {
                        let _ = tx.send(Ok(env.api_base));
                    }
                    Ok(_) => {
                        let _ = tx.send(Err("NexusCore вернул не-loopback адрес API".to_owned()));
                    }
                    Err(err) => {
                        let _ =
                            tx.send(Err(format!("Некорректный ready-json от NexusCore: {err}")));
                    }
                }
            }
            Err(err) => {
                let _ = tx.send(Err(format!("Ошибка чтения готовности NexusCore: {err}")));
            }
        }
    });

    let src = effective_core_source();
    let meta = load_installed_meta();

    match rx.recv_timeout(SIDECAR_READY_TIMEOUT) {
        Ok(Ok(api_base)) => (
            ApiBootstrap {
                api_base,
                token,
                core_error: None,
                core_installed: true,
                core_binary: Some(bin_path.to_string_lossy().into_owned()),
                core_repo: src.repo,
                core_tag: meta.as_ref().map(|m| m.tag.clone()),
                core_sha256: meta.map(|m| m.sha256),
            },
            Some(child),
        ),
        Ok(Err(reason)) => {
            let _ = child.kill();
            let _ = child.wait();
            (empty_bootstrap(Some(reason)), None)
        }
        Err(_) => {
            let _ = child.kill();
            let _ = child.wait();
            (
                empty_bootstrap(Some(
                    "Таймаут запуска локального ядра NexusCore (10с)".to_owned(),
                )),
                None,
            )
        }
    }
}

fn main() {
    let (bootstrap, child) = spawn_core_from_path(None);
    let host_state = CoreHostState {
        inner: Arc::new(Mutex::new(CoreRuntime { bootstrap, child })),
    };
    let cleanup_state = host_state.clone();

    if let Err(err) = tauri::Builder::default()
        .manage(host_state)
        .setup(|app| {
            if let Some(icon) = app.default_window_icon().cloned()
                && let Some(window) = app.get_webview_window("main")
            {
                let _ = window.set_icon(icon);
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_api_bootstrap,
            download_and_start_core,
            list_addons,
            set_addon_enabled,
            delete_addon,
            open_addons_folder,
            fetch_addon_marketplace,
            install_marketplace_addon,
            window_minimize,
            window_close,
            window_start_dragging,
            open_tg_proxy_link
        ])
        .run(tauri::generate_context!())
    {
        eprintln!("tauri runtime error: {err}");
    }

    cleanup_state.shutdown();
}
