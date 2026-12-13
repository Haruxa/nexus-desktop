//! Fail-closed GitHub Release downloader and SHA256 verifier for `NexusCore.exe`.
//!
//! Enforces:
//! - Strict HTTPS allowlist (`api.github.com`, `github.com`, `*.githubusercontent.com`).
//! - Strict `owner/repo` slug validation.
//! - Mandatory SHA256 verification against `SHA256SUMS.txt` and/or GitHub asset digest
//!   (and optional `pinned_sha256`) before placing `NexusCore.exe` into `%LOCALAPPDATA%\NexusCore\bin`.

use std::io::Write;
use std::path::{Path, PathBuf};
use std::time::Duration;

use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};

const MAX_BINARY_BYTES: u64 = 100 * 1024 * 1024;
const HTTP_TIMEOUT: Duration = Duration::from_secs(60);

const EMBEDDED_CORE_SOURCE: &str = include_str!("../core-source.json");

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CoreSourceConfig {
    pub repo: String,
    pub tag: String,
    pub asset_name: String,
    pub checksums_asset: String,
    pub pinned_sha256: Option<String>,
}

impl Default for CoreSourceConfig {
    fn default() -> Self {
        serde_json::from_str(EMBEDDED_CORE_SOURCE).unwrap_or_else(|_| Self {
            repo: "Haruxa/nexus-core".to_owned(),
            tag: "latest".to_owned(),
            asset_name: "NexusCore-windows-x64.exe".to_owned(),
            checksums_asset: "SHA256SUMS.txt".to_owned(),
            pinned_sha256: None,
        })
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InstalledCoreMeta {
    pub repo: String,
    pub tag: String,
    pub sha256: String,
    pub binary_path: String,
}

#[derive(Debug, Deserialize)]
struct GitHubRelease {
    tag_name: String,
    #[serde(default)]
    draft: bool,
    #[serde(default)]
    assets: Vec<GitHubAsset>,
}

#[derive(Debug, Deserialize)]
struct GitHubAsset {
    name: String,
    browser_download_url: String,
    #[serde(default)]
    size: u64,
    #[serde(default)]
    digest: Option<String>,
}

pub fn default_core_bin_dir() -> Result<PathBuf, String> {
    let local = std::env::var("LOCALAPPDATA")
        .map_err(|_| "Переменная LOCALAPPDATA не найдена".to_owned())?;
    Ok(PathBuf::from(local).join("NexusCore").join("bin"))
}

pub fn load_installed_meta() -> Option<InstalledCoreMeta> {
    let dir = default_core_bin_dir().ok()?;
    let raw = std::fs::read_to_string(dir.join("core-meta.json")).ok()?;
    serde_json::from_str(&raw).ok()
}

pub fn effective_core_source() -> CoreSourceConfig {
    let mut cfg = CoreSourceConfig::default();
    if let Ok(env_repo) = std::env::var("NEXUS_CORE_REPO") {
        let trimmed = env_repo.trim();
        if !trimmed.is_empty() {
            cfg.repo = trimmed.to_owned();
        }
    }
    if let Some(meta) = load_installed_meta()
        && validate_repo_slug(&meta.repo).is_ok()
    {
        cfg.repo = meta.repo;
    }
    cfg
}

/// Validates GitHub `owner/repo` slug strictly (no URLs, traversal, whitespace, or query chars).
pub fn validate_repo_slug(slug: &str) -> Result<String, String> {
    let trimmed = slug.trim().trim_matches('/');
    let Some((owner, repo)) = trimmed.split_once('/') else {
        return Err("Укажите репозиторий в формате owner/nexus-core".to_owned());
    };
    if repo.contains('/') {
        return Err("Репозиторий должен содержать ровно один '/' (owner/repo)".to_owned());
    }
    let valid_part = |s: &str| {
        !s.is_empty()
            && s.len() <= 100
            && s != "."
            && s != ".."
            && s.bytes()
                .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_' | b'.'))
    };
    if !valid_part(owner) || !valid_part(repo) {
        return Err("Недопустимые символы в имени репозитория GitHub".to_owned());
    }
    Ok(format!("{owner}/{repo}"))
}

/// Validates optional release tag (`latest` or `vX.Y.Z...`).
pub fn validate_release_tag(tag: &str) -> Result<String, String> {
    let trimmed = tag.trim();
    if trimmed.is_empty() || trimmed.eq_ignore_ascii_case("latest") {
        return Ok("latest".to_owned());
    }
    if trimmed.len() > 64
        || !trimmed
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'.' | b'-' | b'_'))
    {
        return Err("Недопустимый формат тега релиза".to_owned());
    }
    Ok(trimmed.to_owned())
}

/// Enforces HTTPS and an explicit GitHub host allowlist.
pub fn is_allowed_github_url(url: &str) -> bool {
    let Some(rest) = url.strip_prefix("https://") else {
        return false;
    };
    let host = rest.split('/').next().unwrap_or("");
    matches!(
        host,
        "api.github.com"
            | "github.com"
            | "objects.githubusercontent.com"
            | "release-assets.githubusercontent.com"
            | "raw.githubusercontent.com"
    )
}

/// Parses a `SHA256SUMS.txt` file and returns the 64-char lowercase hex digest for `target_file`.
pub fn parse_sha256sums(content: &str, target_file: &str) -> Option<String> {
    for line in content.lines() {
        let trimmed = line.trim();
        if trimmed.is_empty() || trimmed.starts_with('#') {
            continue;
        }
        let mut parts = trimmed.split_whitespace();
        let hash = parts.next()?;
        let name = parts.next()?.trim_start_matches('*');
        if name == target_file && is_valid_sha256_hex(hash) {
            return Some(hash.to_ascii_lowercase());
        }
    }
    None
}

pub fn is_valid_sha256_hex(s: &str) -> bool {
    s.len() == 64 && s.bytes().all(|b| b.is_ascii_hexdigit())
}

pub fn sha256_hex(bytes: &[u8]) -> String {
    let digest = Sha256::digest(bytes);
    let mut out = String::with_capacity(64);
    for b in digest {
        out.push_str(&format!("{b:02x}"));
    }
    out
}

/// Downloads `NexusCore-windows-x64.exe` from GitHub Releases, verifies its SHA256 digest
/// fail-closed, and atomically installs it to `%LOCALAPPDATA%\NexusCore\bin\NexusCore.exe`.
pub fn download_and_verify_core(
    repo_override: Option<&str>,
    tag_override: Option<&str>,
) -> Result<InstalledCoreMeta, String> {
    let mut cfg = effective_core_source();
    if let Some(r) = repo_override
        && !r.trim().is_empty()
    {
        cfg.repo = validate_repo_slug(r)?;
    } else {
        cfg.repo = validate_repo_slug(&cfg.repo)?;
    }
    if let Some(t) = tag_override
        && !t.trim().is_empty()
    {
        cfg.tag = validate_release_tag(t)?;
    } else {
        cfg.tag = validate_release_tag(&cfg.tag)?;
    }

    let api_url = if cfg.tag == "latest" {
        format!("https://api.github.com/repos/{}/releases/latest", cfg.repo)
    } else {
        format!(
            "https://api.github.com/repos/{}/releases/tags/{}",
            cfg.repo, cfg.tag
        )
    };
    if !is_allowed_github_url(&api_url) {
        return Err("URL релиза не проходит проверку allowlist GitHub".to_owned());
    }

    let client = reqwest::blocking::Client::builder()
        .timeout(HTTP_TIMEOUT)
        .user_agent("nexus-desktop-core-updater/0.1")
        .build()
        .map_err(|err| format!("Ошибка инициализации HTTP-клиента: {err}"))?;

    let release_resp = client
        .get(&api_url)
        .header("Accept", "application/vnd.github+json")
        .send()
        .map_err(|err| format!("Не удалось подключиться к GitHub ({}): {err}", cfg.repo))?;

    let release: GitHubRelease = if release_resp.status().as_u16() == 404 && cfg.tag == "latest" {
        // GitHub `/releases/latest` omits pre-releases (e.g. `v0.1.0-beta.1`); fall back to the
        // newest published non-draft release when no stable release exists yet.
        let list_url = format!(
            "https://api.github.com/repos/{}/releases?per_page=5",
            cfg.repo
        );
        if !is_allowed_github_url(&list_url) {
            return Err("URL списка релизов не проходит проверку allowlist GitHub".to_owned());
        }
        let list_resp = client
            .get(&list_url)
            .header("Accept", "application/vnd.github+json")
            .send()
            .map_err(|err| format!("Не удалось получить список релизов ({}): {err}", cfg.repo))?;
        if !list_resp.status().is_success() {
            return Err(format!(
                "GitHub вернул HTTP {} для {} (проверьте наличие опубликованного Release)",
                list_resp.status().as_u16(),
                cfg.repo
            ));
        }
        let releases: Vec<GitHubRelease> = list_resp
            .json()
            .map_err(|err| format!("Ошибка чтения списка релизов GitHub: {err}"))?;
        releases
            .into_iter()
            .find(|r| !r.draft && !r.assets.is_empty())
            .ok_or_else(|| {
                format!(
                    "В репозитории {} пока нет опубликованных релизов с файлами",
                    cfg.repo
                )
            })?
    } else if !release_resp.status().is_success() {
        return Err(format!(
            "GitHub вернул HTTP {} для {} (проверьте имя репозитория и наличие опубликованного Release)",
            release_resp.status().as_u16(),
            cfg.repo
        ));
    } else {
        release_resp
            .json()
            .map_err(|err| format!("Ошибка чтения JSON релиза GitHub: {err}"))?
    };

    let bin_asset = release
        .assets
        .iter()
        .find(|a| a.name == cfg.asset_name)
        .ok_or_else(|| {
            format!(
                "В релизе {} не найден файл {}",
                release.tag_name, cfg.asset_name
            )
        })?;

    if bin_asset.size > MAX_BINARY_BYTES {
        return Err("Размер бинарника превышает допустимый лимит 100 МБ".to_owned());
    }
    if !is_allowed_github_url(&bin_asset.browser_download_url) {
        return Err("Ссылка скачивания бинарника не принадлежит GitHub".to_owned());
    }

    // Resolve expected SHA256 fail-closed from SHA256SUMS.txt and/or GitHub API digest.
    let mut expected_sha256: Option<String> = None;

    if let Some(sums_asset) = release
        .assets
        .iter()
        .find(|a| a.name == cfg.checksums_asset)
        && is_allowed_github_url(&sums_asset.browser_download_url)
        && let Ok(resp) = client.get(&sums_asset.browser_download_url).send()
        && resp.status().is_success()
        && let Ok(text) = resp.text()
    {
        expected_sha256 = parse_sha256sums(&text, &cfg.asset_name);
    }

    if expected_sha256.is_none()
        && let Some(raw_digest) = bin_asset.digest.as_deref()
        && let Some(hex) = raw_digest.strip_prefix("sha256:")
        && is_valid_sha256_hex(hex)
    {
        expected_sha256 = Some(hex.to_ascii_lowercase());
    }

    if let Some(ref pinned) = cfg.pinned_sha256 {
        let pinned_norm = pinned.trim().to_ascii_lowercase();
        if !is_valid_sha256_hex(&pinned_norm) {
            return Err("Некорректный pinned_sha256 в core-source.json".to_owned());
        }
        if let Some(ref rel_hash) = expected_sha256
            && rel_hash != &pinned_norm
        {
            return Err("Хеш релиза не совпадает с закреплённым pinned_sha256".to_owned());
        }
        expected_sha256 = Some(pinned_norm);
    }

    let expected = expected_sha256.ok_or_else(|| {
        format!(
            "В релизе {} отсутствует SHA256SUMS.txt / digest — установка неподтверждённого бинарника заблокирована",
            release.tag_name
        )
    })?;

    let bin_resp = client
        .get(&bin_asset.browser_download_url)
        .send()
        .map_err(|err| format!("Ошибка загрузки {}: {err}", cfg.asset_name))?;
    if !bin_resp.status().is_success() {
        return Err(format!(
            "Ошибка скачивания {} (HTTP {})",
            cfg.asset_name,
            bin_resp.status().as_u16()
        ));
    }

    let bytes = bin_resp
        .bytes()
        .map_err(|err| format!("Ошибка чтения тела {}: {err}", cfg.asset_name))?;
    if bytes.len() as u64 > MAX_BINARY_BYTES {
        return Err("Загруженный файл превышает лимит 100 МБ".to_owned());
    }

    let actual = sha256_hex(&bytes);
    if actual != expected {
        return Err(format!(
            "Контрольная сумма SHA256 не совпала (ожидалось {expected}, получено {actual}) — файл отклонён"
        ));
    }

    let bin_dir = default_core_bin_dir()?;
    std::fs::create_dir_all(&bin_dir)
        .map_err(|err| format!("Не удалось создать папку {}: {err}", bin_dir.display()))?;

    let exe_name = if cfg!(target_os = "windows") {
        "NexusCore.exe"
    } else {
        "NexusCore"
    };
    let final_path = bin_dir.join(exe_name);
    let tmp_path = bin_dir.join(format!("{exe_name}.tmp"));

    write_file_atomic(&tmp_path, &final_path, &bytes)?;

    let meta = InstalledCoreMeta {
        repo: cfg.repo,
        tag: release.tag_name,
        sha256: actual,
        binary_path: final_path.to_string_lossy().into_owned(),
    };
    if let Ok(serialized) = serde_json::to_string_pretty(&meta) {
        let _ = std::fs::write(bin_dir.join("core-meta.json"), serialized);
    }

    Ok(meta)
}

fn write_file_atomic(tmp_path: &Path, final_path: &Path, bytes: &[u8]) -> Result<(), String> {
    {
        let mut f = std::fs::File::create(tmp_path)
            .map_err(|err| format!("Не удалось создать временный файл: {err}"))?;
        f.write_all(bytes)
            .map_err(|err| format!("Ошибка записи временного файла: {err}"))?;
        f.sync_all()
            .map_err(|err| format!("Ошибка синхронизации временного файла: {err}"))?;
    }

    if final_path.exists() {
        let _ = std::fs::remove_file(final_path);
    }
    std::fs::rename(tmp_path, final_path).map_err(|err| {
        let _ = std::fs::remove_file(tmp_path);
        format!("Не удалось установить NexusCore.exe (возможно, процесс ещё занят): {err}")
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn validates_github_repo_slugs_strictly() {
        assert_eq!(
            validate_repo_slug("my-org/nexus-core").ok().as_deref(),
            Some("my-org/nexus-core")
        );
        assert!(validate_repo_slug("https://evil.example/a/b").is_err());
        assert!(validate_repo_slug("../escape/repo").is_err());
        assert!(validate_repo_slug("onlyone").is_err());
    }

    #[test]
    fn enforces_https_github_host_allowlist() {
        assert!(is_allowed_github_url(
            "https://api.github.com/repos/a/b/releases/latest"
        ));
        assert!(is_allowed_github_url(
            "https://github.com/a/b/releases/download/v0.1.0/NexusCore-windows-x64.exe"
        ));
        assert!(!is_allowed_github_url(
            "http://github.com/a/b/releases/download/v0.1.0/NexusCore.exe"
        ));
        assert!(!is_allowed_github_url("https://evil.example/NexusCore.exe"));
    }

    #[test]
    fn parses_sha256sums_and_rejects_malformed_hashes() {
        let valid_hash = "9424c6bf053e2e31e1534c94da5be913c88121e180bb8e4824406acf6a1e415e";
        let sums = format!(
            "# comment\n{valid_hash}  NexusCore-windows-x64.exe\nnot-a-hash  nexusctl-windows-x64.exe\n"
        );
        assert_eq!(
            parse_sha256sums(&sums, "NexusCore-windows-x64.exe").as_deref(),
            Some(valid_hash)
        );
        assert!(parse_sha256sums(&sums, "nexusctl-windows-x64.exe").is_none());
        assert!(parse_sha256sums(&sums, "missing.exe").is_none());
    }
}
