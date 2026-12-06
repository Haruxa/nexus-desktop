//! Decoupled Tauri 2 desktop client host for Nexus Core (`410x580`).
//!
//! Launches the external `nexus-core` daemon (`nexusd.exe`) as a loopback-only sidecar process,
//! hands it a freshly generated per-session Bearer token strictly via `NEXUS_API_TOKEN` env,
//! waits for its single-line `--ready-json` readiness handshake, and passes `{ api_base, token }`
//! to the Svelte 5 UI via `get_api_bootstrap`.

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::io::{BufRead, BufReader};
use std::path::PathBuf;
use std::process::{Child, Command, Stdio};
use std::sync::{Arc, Mutex, mpsc};
use std::time::Duration;

use serde::{Deserialize, Serialize};
use tauri::Manager;
use uuid::Uuid;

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
}

#[derive(Deserialize)]
struct ReadyEnvelope {
    ready: bool,
    api_base: String,
}

struct SidecarGuard {
    child: Arc<Mutex<Option<Child>>>,
}

impl SidecarGuard {
    fn shutdown(&self) {
        if let Ok(mut guard) = self.child.lock()
            && let Some(mut child) = guard.take()
        {
            // Dropping stdin signals `--exit-on-stdin-eof`; follow up with kill if needed.
            drop(child.stdin.take());
            std::thread::sleep(Duration::from_millis(120));
            let _ = child.kill();
            let _ = child.wait();
        }
    }
}

impl Drop for SidecarGuard {
    fn drop(&mut self) {
        self.shutdown();
    }
}

#[tauri::command]
fn get_api_bootstrap(state: tauri::State<'_, ApiBootstrap>) -> ApiBootstrap {
    state.inner().clone()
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
        Command::new("explorer.exe")
            .arg(&url)
            .spawn()
            .map_err(|err| format!("Не удалось открыть Telegram: {err}"))?;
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

fn locate_nexusd_binary() -> Option<PathBuf> {
    if let Ok(explicit) = std::env::var("NEXUS_CORE_BIN") {
        let p = PathBuf::from(explicit.trim());
        if p.is_file() {
            return Some(p);
        }
    }

    let exe_name = if cfg!(target_os = "windows") {
        "nexusd.exe"
    } else {
        "nexusd"
    };

    if let Ok(current_exe) = std::env::current_exe()
        && let Some(dir) = current_exe.parent()
    {
        let sibling = dir.join(exe_name);
        if sibling.is_file() {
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

    None
}

fn spawn_nexusd_sidecar() -> (ApiBootstrap, SidecarGuard) {
    let token = generate_session_token();
    let Some(bin_path) = locate_nexusd_binary() else {
        return (
            ApiBootstrap {
                api_base: "http://127.0.0.1:17777".to_owned(),
                token: String::new(),
                core_error: Some(
                    "Не найден бинарник ядра nexusd.exe. Поместите nexusd.exe рядом с NexusCore.exe или задайте NEXUS_CORE_BIN."
                        .to_owned(),
                ),
            },
            SidecarGuard {
                child: Arc::new(Mutex::new(None)),
            },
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
                ApiBootstrap {
                    api_base: "http://127.0.0.1:17777".to_owned(),
                    token: String::new(),
                    core_error: Some(format!("Не удалось запустить nexusd: {err}")),
                },
                SidecarGuard {
                    child: Arc::new(Mutex::new(None)),
                },
            );
        }
    };

    let Some(stdout) = child.stdout.take() else {
        let _ = child.kill();
        return (
            ApiBootstrap {
                api_base: "http://127.0.0.1:17777".to_owned(),
                token: String::new(),
                core_error: Some("Не удалось получить stdout от nexusd".to_owned()),
            },
            SidecarGuard {
                child: Arc::new(Mutex::new(None)),
            },
        );
    };

    let (tx, rx) = mpsc::channel::<Result<String, String>>();
    std::thread::spawn(move || {
        let mut reader = BufReader::new(stdout);
        let mut line = String::new();
        match reader.read_line(&mut line) {
            Ok(0) => {
                let _ = tx.send(Err("nexusd завершился до готовности API".to_owned()));
            }
            Ok(_) => {
                let parsed: Result<ReadyEnvelope, _> = serde_json::from_str(line.trim());
                match parsed {
                    Ok(env) if env.ready && env.api_base.starts_with("http://127.0.0.1:") => {
                        let _ = tx.send(Ok(env.api_base));
                    }
                    Ok(_) => {
                        let _ = tx.send(Err("nexusd вернул не-loopback адрес API".to_owned()));
                    }
                    Err(err) => {
                        let _ = tx.send(Err(format!("Некорректный ready-json от nexusd: {err}")));
                    }
                }
            }
            Err(err) => {
                let _ = tx.send(Err(format!("Ошибка чтения готовности nexusd: {err}")));
            }
        }
    });

    match rx.recv_timeout(SIDECAR_READY_TIMEOUT) {
        Ok(Ok(api_base)) => (
            ApiBootstrap {
                api_base,
                token,
                core_error: None,
            },
            SidecarGuard {
                child: Arc::new(Mutex::new(Some(child))),
            },
        ),
        Ok(Err(reason)) => {
            let _ = child.kill();
            let _ = child.wait();
            (
                ApiBootstrap {
                    api_base: "http://127.0.0.1:17777".to_owned(),
                    token: String::new(),
                    core_error: Some(reason),
                },
                SidecarGuard {
                    child: Arc::new(Mutex::new(None)),
                },
            )
        }
        Err(_) => {
            let _ = child.kill();
            let _ = child.wait();
            (
                ApiBootstrap {
                    api_base: "http://127.0.0.1:17777".to_owned(),
                    token: String::new(),
                    core_error: Some("Таймаут запуска локального ядра nexusd (10с)".to_owned()),
                },
                SidecarGuard {
                    child: Arc::new(Mutex::new(None)),
                },
            )
        }
    }
}

fn main() {
    let (bootstrap, sidecar_guard) = spawn_nexusd_sidecar();

    if let Err(err) = tauri::Builder::default()
        .manage(bootstrap)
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
            window_minimize,
            window_close,
            window_start_dragging,
            open_tg_proxy_link
        ])
        .run(tauri::generate_context!())
    {
        eprintln!("tauri runtime error: {err}");
    }

    sidecar_guard.shutdown();
}
