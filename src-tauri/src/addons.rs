//! `.nexus` Addon Manager & GitHub Marketplace loader for `Nexus.` (`src-tauri`).
//!
//! Security & integrity invariants:
//! - Addons live strictly inside `%LOCALAPPDATA%\NexusCore\addons\*.nexus`.
//! - Every `.nexus` package is bounded to `MAX_ADDON_BYTES` (512 KiB) and validated against
//!   `format == "nexus-addon"`, `api_version == 1`, and a strict safe `id` (`[a-z0-9-_]{2..48}`).
//! - Marketplace downloads only allow valid GitHub `owner/repo` paths over HTTPS and verify
//!   SHA256 fail-closed whenever the catalog declares a digest.
//! - Newly installed or seeded addons default to `enabled = false` until explicitly enabled.

use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};

pub const DEFAULT_MARKETPLACE_REPO: &str = "Haruxa/nexus-addons";
pub const MAX_ADDON_BYTES: usize = 512 * 1024;
pub const MAX_INDEX_BYTES: usize = 512 * 1024;
const HTTP_TIMEOUT: Duration = Duration::from_secs(12);

const BUNDLED_AURORA_GLASS: &str = include_str!("../../addons/aurora-glass.nexus");
const BUNDLED_QUICK_OPS_HUD: &str = include_str!("../../addons/quick-ops-hud.nexus");

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NexusAddonPackage {
    pub format: String,
    pub api_version: u32,
    pub id: String,
    pub name: String,
    pub version: String,
    #[serde(default)]
    pub author: String,
    #[serde(default = "default_category")]
    pub category: String,
    #[serde(default)]
    pub description: String,
    #[serde(default)]
    pub permissions: Vec<String>,
    #[serde(default)]
    pub styles: String,
    #[serde(default)]
    pub script: String,
}

fn default_category() -> String {
    "functional".to_owned()
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InstalledAddonDto {
    pub id: String,
    pub name: String,
    pub version: String,
    pub author: String,
    pub category: String,
    pub description: String,
    pub permissions: Vec<String>,
    pub styles: String,
    pub script: String,
    pub enabled: bool,
    pub file_name: String,
    pub sha256: String,
    pub bytes: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AddonsSnapshotDto {
    pub addons_dir: String,
    pub marketplace_repo: String,
    pub addons: Vec<InstalledAddonDto>,
    pub warnings: Vec<String>,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
struct AddonsStateFile {
    #[serde(default)]
    enabled: BTreeMap<String, bool>,
    #[serde(default)]
    marketplace_repo: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarketplaceIndexFile {
    #[serde(default = "default_index_version")]
    pub version: u32,
    #[serde(default)]
    pub addons: Vec<MarketplaceAddonEntry>,
}

const fn default_index_version() -> u32 {
    1
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarketplaceAddonEntry {
    pub id: String,
    pub name: String,
    pub version: String,
    #[serde(default)]
    pub author: String,
    #[serde(default = "default_category")]
    pub category: String,
    #[serde(default)]
    pub description: String,
    #[serde(default)]
    pub permissions: Vec<String>,
    pub file: String,
    #[serde(default)]
    pub sha256: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarketplaceCatalogDto {
    pub repo: String,
    pub index_url: String,
    pub items: Vec<MarketplaceAddonEntry>,
}

pub fn default_addons_dir() -> PathBuf {
    if let Ok(local) = std::env::var("LOCALAPPDATA") {
        return PathBuf::from(local).join("NexusCore").join("addons");
    }
    if let Ok(home) = std::env::var("HOME") {
        return PathBuf::from(home).join(".nexuscore").join("addons");
    }
    PathBuf::from("addons")
}

pub fn validate_addon_id(id: &str) -> Result<String, String> {
    let trimmed = id.trim();
    if trimmed.len() < 2 || trimmed.len() > 48 {
        return Err("Addon id must be 2..=48 characters".to_owned());
    }
    if !trimmed
        .bytes()
        .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'-' || b == b'_')
    {
        return Err("Addon id may only contain lowercase a-z, 0-9, '-', '_'".to_owned());
    }
    Ok(trimmed.to_owned())
}

pub fn validate_github_repo(raw: &str) -> Result<String, String> {
    let trimmed = raw
        .trim()
        .trim_start_matches("https://github.com/")
        .trim_start_matches("http://github.com/")
        .trim_end_matches('/')
        .trim_end_matches(".git");
    let Some((owner, repo)) = trimmed.split_once('/') else {
        return Err("GitHub repository must be in 'owner/repo' format".to_owned());
    };
    let valid_part = |s: &str| {
        !s.is_empty()
            && s.len() <= 64
            && s.bytes()
                .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_' || b == b'.')
            && !s.contains("..")
    };
    if !valid_part(owner) || !valid_part(repo) || repo.contains('/') {
        return Err("Invalid GitHub repository name".to_owned());
    }
    Ok(format!("{owner}/{repo}"))
}

pub fn parse_and_validate_addon(raw: &[u8]) -> Result<NexusAddonPackage, String> {
    if raw.len() > MAX_ADDON_BYTES {
        return Err(format!(
            "Addon exceeds maximum size of {MAX_ADDON_BYTES} bytes"
        ));
    }
    let pkg: NexusAddonPackage =
        serde_json::from_slice(raw).map_err(|e| format!("Invalid .nexus JSON: {e}"))?;
    if pkg.format != "nexus-addon" {
        return Err(format!(
            "Unsupported format '{}'; expected 'nexus-addon'",
            pkg.format
        ));
    }
    if pkg.api_version != 1 {
        return Err(format!(
            "Unsupported api_version {}; expected 1",
            pkg.api_version
        ));
    }
    let _ = validate_addon_id(&pkg.id)?;
    if pkg.name.trim().is_empty() || pkg.name.len() > 80 {
        return Err("Addon name must be 1..=80 characters".to_owned());
    }
    if pkg.version.trim().is_empty() || pkg.version.len() > 32 {
        return Err("Addon version must be 1..=32 characters".to_owned());
    }
    Ok(pkg)
}

fn sha256_hex(bytes: &[u8]) -> String {
    let mut h = Sha256::new();
    h.update(bytes);
    let out = h.finalize();
    let mut hex = String::with_capacity(64);
    for b in out {
        use std::fmt::Write as _;
        let _ = write!(&mut hex, "{b:02x}");
    }
    hex
}

fn state_file_path(dir: &Path) -> PathBuf {
    dir.join("state.json")
}

fn load_state(dir: &Path) -> AddonsStateFile {
    let path = state_file_path(dir);
    fs::read(&path)
        .ok()
        .and_then(|b| serde_json::from_slice::<AddonsStateFile>(&b).ok())
        .unwrap_or_default()
}

fn save_state(dir: &Path, state: &AddonsStateFile) -> Result<(), String> {
    let path = state_file_path(dir);
    let json = serde_json::to_vec_pretty(state)
        .map_err(|e| format!("Failed to serialize addon state: {e}"))?;
    fs::write(&path, json).map_err(|e| format!("Failed to write addon state: {e}"))
}

fn ensure_dir_and_seed(dir: &Path) -> Result<(), String> {
    fs::create_dir_all(dir)
        .map_err(|e| format!("Failed to create addons directory '{}': {e}", dir.display()))?;
    let marker = dir.join(".seeded-v1");
    if !marker.exists() {
        let aurora_path = dir.join("aurora-glass.nexus");
        if !aurora_path.exists() {
            let _ = fs::write(&aurora_path, BUNDLED_AURORA_GLASS.as_bytes());
        }
        let hud_path = dir.join("quick-ops-hud.nexus");
        if !hud_path.exists() {
            let _ = fs::write(&hud_path, BUNDLED_QUICK_OPS_HUD.as_bytes());
        }
        let _ = fs::write(&marker, b"1");
    }
    Ok(())
}

pub fn list_addons_in_dir(dir: &Path) -> Result<AddonsSnapshotDto, String> {
    ensure_dir_and_seed(dir)?;
    let state = load_state(dir);
    let marketplace_repo = state
        .marketplace_repo
        .clone()
        .unwrap_or_else(|| DEFAULT_MARKETPLACE_REPO.to_owned());

    let mut addons = Vec::new();
    let mut warnings = Vec::new();

    let entries = fs::read_dir(dir)
        .map_err(|e| format!("Failed to read addons directory '{}': {e}", dir.display()))?;

    for entry in entries.flatten() {
        let path = entry.path();
        if !path.is_file() {
            continue;
        }
        let Some(ext) = path.extension().and_then(|e| e.to_str()) else {
            continue;
        };
        if !ext.eq_ignore_ascii_case("nexus") {
            continue;
        }
        let file_name = entry.file_name().to_string_lossy().into_owned();
        let raw = match fs::read(&path) {
            Ok(b) => b,
            Err(err) => {
                warnings.push(format!("{file_name}: read failed ({err})"));
                continue;
            }
        };
        let pkg = match parse_and_validate_addon(&raw) {
            Ok(p) => p,
            Err(err) => {
                warnings.push(format!("{file_name}: {err}"));
                continue;
            }
        };
        let enabled = state.enabled.get(&pkg.id).copied().unwrap_or(false);
        addons.push(InstalledAddonDto {
            id: pkg.id,
            name: pkg.name,
            version: pkg.version,
            author: pkg.author,
            category: pkg.category,
            description: pkg.description,
            permissions: pkg.permissions,
            styles: pkg.styles,
            script: pkg.script,
            enabled,
            file_name,
            sha256: sha256_hex(&raw),
            bytes: raw.len(),
        });
    }

    addons.sort_by_key(|a| a.name.to_lowercase());

    Ok(AddonsSnapshotDto {
        addons_dir: dir.to_string_lossy().into_owned(),
        marketplace_repo,
        addons,
        warnings,
    })
}

pub fn set_addon_enabled_in_dir(
    dir: &Path,
    id: &str,
    enabled: bool,
) -> Result<AddonsSnapshotDto, String> {
    let valid_id = validate_addon_id(id)?;
    ensure_dir_and_seed(dir)?;
    let mut state = load_state(dir);
    state.enabled.insert(valid_id, enabled);
    save_state(dir, &state)?;
    list_addons_in_dir(dir)
}

pub fn delete_addon_in_dir(dir: &Path, id: &str) -> Result<AddonsSnapshotDto, String> {
    let valid_id = validate_addon_id(id)?;
    ensure_dir_and_seed(dir)?;

    let entries = fs::read_dir(dir).map_err(|e| format!("Failed to read addons dir: {e}"))?;
    for entry in entries.flatten() {
        let path = entry.path();
        if path
            .extension()
            .and_then(|e| e.to_str())
            .is_some_and(|e| e.eq_ignore_ascii_case("nexus"))
            && let Ok(raw) = fs::read(&path)
            && let Ok(pkg) = parse_and_validate_addon(&raw)
            && pkg.id == valid_id
        {
            fs::remove_file(&path)
                .map_err(|e| format!("Failed to delete '{}': {e}", path.display()))?;
        }
    }

    let mut state = load_state(dir);
    state.enabled.remove(&valid_id);
    save_state(dir, &state)?;
    list_addons_in_dir(dir)
}

pub fn open_addons_folder_os(dir: &Path) -> Result<String, String> {
    ensure_dir_and_seed(dir)?;
    let path_str = dir.to_string_lossy().into_owned();
    #[cfg(target_os = "windows")]
    {
        std::process::Command::new("explorer.exe")
            .arg(&path_str)
            .spawn()
            .map_err(|e| format!("Failed to open Explorer: {e}"))?;
        Ok(path_str)
    }
    #[cfg(not(target_os = "windows"))]
    {
        Ok(path_str)
    }
}

fn build_http_client() -> Result<reqwest::blocking::Client, String> {
    reqwest::blocking::Client::builder()
        .timeout(HTTP_TIMEOUT)
        .user_agent("Nexus-Desktop/0.1")
        .build()
        .map_err(|e| format!("HTTP client error: {e}"))
}

pub fn fetch_marketplace_catalog(
    dir: &Path,
    repo_override: Option<&str>,
) -> Result<MarketplaceCatalogDto, String> {
    ensure_dir_and_seed(dir)?;
    let mut state = load_state(dir);
    let repo = match repo_override {
        Some(r) if !r.trim().is_empty() => {
            let valid = validate_github_repo(r)?;
            state.marketplace_repo = Some(valid.clone());
            let _ = save_state(dir, &state);
            valid
        }
        _ => state
            .marketplace_repo
            .clone()
            .unwrap_or_else(|| DEFAULT_MARKETPLACE_REPO.to_owned()),
    };

    let index_url = format!("https://raw.githubusercontent.com/{repo}/main/index.json");
    let client = build_http_client()?;
    let resp = client
        .get(&index_url)
        .send()
        .map_err(|e| format!("Marketplace unreachable ({repo}): {e}"))?;

    if !resp.status().is_success() {
        return Err(format!(
            "Marketplace index not found at {repo} (HTTP {})",
            resp.status().as_u16()
        ));
    }
    let body = resp
        .bytes()
        .map_err(|e| format!("Failed to read marketplace index: {e}"))?;
    if body.len() > MAX_INDEX_BYTES {
        return Err("Marketplace index exceeds 512 KiB limit".to_owned());
    }
    let parsed: MarketplaceIndexFile = serde_json::from_slice(&body)
        .map_err(|e| format!("Invalid marketplace index.json: {e}"))?;

    Ok(MarketplaceCatalogDto {
        repo,
        index_url,
        items: parsed.addons,
    })
}

pub fn install_marketplace_addon_in_dir(
    dir: &Path,
    repo_override: Option<&str>,
    file_rel: &str,
    expected_sha256: Option<&str>,
) -> Result<AddonsSnapshotDto, String> {
    ensure_dir_and_seed(dir)?;
    let state = load_state(dir);
    let repo = match repo_override {
        Some(r) if !r.trim().is_empty() => validate_github_repo(r)?,
        _ => state
            .marketplace_repo
            .clone()
            .unwrap_or_else(|| DEFAULT_MARKETPLACE_REPO.to_owned()),
    };

    let clean_rel = file_rel.trim().trim_start_matches('/');
    if clean_rel.is_empty()
        || clean_rel.contains("..")
        || clean_rel.contains('\\')
        || !clean_rel.ends_with(".nexus")
    {
        return Err("Marketplace addon path must be a relative .nexus file".to_owned());
    }

    let url = format!("https://raw.githubusercontent.com/{repo}/main/{clean_rel}");
    let client = build_http_client()?;
    let resp = client
        .get(&url)
        .send()
        .map_err(|e| format!("Failed to download addon: {e}"))?;
    if !resp.status().is_success() {
        return Err(format!(
            "Addon download failed (HTTP {})",
            resp.status().as_u16()
        ));
    }
    let bytes = resp
        .bytes()
        .map_err(|e| format!("Failed to read addon body: {e}"))?;

    if let Some(expected) = expected_sha256
        && !expected.trim().is_empty()
    {
        let actual = sha256_hex(&bytes);
        if !actual.eq_ignore_ascii_case(expected.trim()) {
            return Err(format!(
                "SHA256 mismatch for {clean_rel}: expected {}, got {actual}",
                expected.trim()
            ));
        }
    }

    let pkg = parse_and_validate_addon(&bytes)?;
    let target = dir.join(format!("{}.nexus", pkg.id));
    fs::write(&target, &bytes).map_err(|e| format!("Failed to save addon: {e}"))?;

    list_addons_in_dir(dir)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn bundled_example_addons_are_valid_nexus_packages() {
        let a = parse_and_validate_addon(BUNDLED_AURORA_GLASS.as_bytes())
            .unwrap_or_else(|e| panic!("aurora-glass invalid: {e}"));
        assert_eq!(a.id, "aurora-glass");
        assert_eq!(a.category, "visual");
        assert!(!a.styles.is_empty());
        assert!(!a.script.is_empty());

        let b = parse_and_validate_addon(BUNDLED_QUICK_OPS_HUD.as_bytes())
            .unwrap_or_else(|e| panic!("quick-ops-hud invalid: {e}"));
        assert_eq!(b.id, "quick-ops-hud");
        assert_eq!(b.category, "functional");
        assert!(!b.script.is_empty());
    }

    #[test]
    fn rejects_invalid_addon_ids_and_repos() {
        assert!(validate_addon_id("../evil").is_err());
        assert!(validate_addon_id("Upper_Case").is_err());
        assert!(validate_addon_id("aurora-glass").is_ok());

        assert!(validate_github_repo("https://github.com/Haruxa/nexus-addons").is_ok());
        assert!(validate_github_repo("invalid").is_err());
        assert!(validate_github_repo("a/../b").is_err());
    }

    #[test]
    fn seeds_toggles_and_deletes_addons_in_temp_dir() {
        let dir = std::env::temp_dir().join(format!("nexus-addons-test-{}", uuid::Uuid::new_v4()));
        let snap = list_addons_in_dir(&dir).unwrap_or_else(|e| panic!("list failed: {e}"));
        assert_eq!(snap.addons.len(), 2);
        assert!(snap.addons.iter().all(|a| !a.enabled));

        let snap2 = set_addon_enabled_in_dir(&dir, "aurora-glass", true)
            .unwrap_or_else(|e| panic!("enable failed: {e}"));
        assert!(
            snap2
                .addons
                .iter()
                .any(|a| a.id == "aurora-glass" && a.enabled)
        );

        let snap3 = delete_addon_in_dir(&dir, "aurora-glass")
            .unwrap_or_else(|e| panic!("delete failed: {e}"));
        assert_eq!(snap3.addons.len(), 1);
        let _ = fs::remove_dir_all(&dir);
    }
}
