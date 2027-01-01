use std::path::PathBuf;
use tauri::{AppHandle, Manager, WebviewUrl, WebviewWindowBuilder};

// Isolated session design:
// Every AI account opens in its own webview window with its own
// data_directory under the app data folder: sessions/<account-id>/
// Cookies, local storage and login sessions never mix between accounts.
// MakkiDesk never reads or stores the account password. The user signs
// in on the provider's own page inside that isolated webview.

fn sanitize_id(raw: &str) -> String {
    raw.chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '-' || c == '_' { c } else { '-' })
        .collect::<String>()
        .trim_matches('-')
        .to_lowercase()
}

#[tauri::command]
async fn open_account(app: AppHandle, account_id: String, url: String) -> Result<String, String> {
    let id = sanitize_id(&account_id);
    if id.is_empty() {
        return Err("account id is empty".into());
    }
    let parsed: tauri::Url = url.parse().map_err(|e| format!("invalid url: {e}"))?;
    if parsed.scheme() != "https" {
        return Err("only https account urls are allowed".into());
    }
    let label = format!("account-{id}");
    if let Some(win) = app.get_webview_window(&label) {
        let _ = win.set_focus();
        return Ok(label);
    }
    let base: PathBuf = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("app data dir: {e}"))?;
    let data_dir = base.join("sessions").join(&id);
    std::fs::create_dir_all(&data_dir).map_err(|e| format!("create session dir: {e}"))?;

    WebviewWindowBuilder::new(&app, &label, WebviewUrl::External(parsed))
        .title(format!("MakkiDesk AI: {id}"))
        .inner_size(1180.0, 800.0)
        .data_directory(data_dir)
        .build()
        .map_err(|e| format!("open account window: {e}"))?;
    Ok(label)
}

#[tauri::command]
fn list_sessions(app: AppHandle) -> Result<Vec<String>, String> {
    let base = app.path().app_data_dir().map_err(|e| e.to_string())?;
    let dir = base.join("sessions");
    let mut out = Vec::new();
    if let Ok(entries) = std::fs::read_dir(dir) {
        for e in entries.flatten() {
            if e.path().is_dir() {
                out.push(e.file_name().to_string_lossy().to_string());
            }
        }
    }
    out.sort();
    Ok(out)
}

#[tauri::command]
fn clear_session(app: AppHandle, account_id: String) -> Result<(), String> {
    let id = sanitize_id(&account_id);
    let label = format!("account-{id}");
    if let Some(win) = app.get_webview_window(&label) {
        let _ = win.close();
    }
    let base = app.path().app_data_dir().map_err(|e| e.to_string())?;
    let dir = base.join("sessions").join(&id);
    if dir.exists() {
        std::fs::remove_dir_all(&dir).map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![open_account, list_sessions, clear_session])
        .run(tauri::generate_context!())
        .expect("error while running MakkiDesk AI");
}
