#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri_plugin_dialog::DialogExt;
use base64::Engine;
use tauri_plugin_opener::OpenerExt;

#[derive(serde::Serialize)]
struct SaveResult { cancelled: bool }

#[tauri::command]
async fn ws_save_document(app: tauri::AppHandle, content: String, name: String, mime: String, encoding: Option<String>) -> Result<SaveResult, String> {
    if content.len() > 50 * 1024 * 1024 || name.is_empty() || name.len() > 120 ||
        !name.bytes().all(|c| c.is_ascii_alphanumeric() || b"._-".contains(&c)) {
        return Err("Archivo inválido o mayor a 50 MiB.".into());
    }
    let extensions = match mime.as_str() {
        "application/json" => vec!["json"],
        "application/x-ndjson" => vec!["jsonl"],
        "application/pdf" => vec!["pdf"],
        "application/octet-stream" => vec!["kwbackup", "kwrules"],
        "text/markdown" => vec!["md"],
        "text/plain" => vec!["txt"],
        _ => return Err("Formato de archivo no admitido.".into()),
    };
    // KWComment Los PDF conservan sus bytes, sin convertirlos a UTF-8 ni permitir rutas arbitrarias.
    let bytes = match encoding.as_deref().unwrap_or("utf8") {
        "utf8" => content.into_bytes(),
        "base64" => base64::engine::general_purpose::STANDARD.decode(content).map_err(|_| "Contenido binario inválido.".to_string())?,
        _ => return Err("Codificación no admitida.".into()),
    };
    if bytes.len() > 50 * 1024 * 1024 { return Err("Archivo mayor a 50 MiB.".into()); }
    tauri::async_runtime::spawn_blocking(move || {
        let chosen = app.dialog().file().set_file_name(&name).add_filter("WorkSpace", &extensions).blocking_save_file();
        let Some(chosen) = chosen else { return Ok(SaveResult {cancelled:true}); };
        let path = chosen.into_path().map_err(|_| "Destino de archivo inválido.".to_string())?;
        std::fs::write(path, &bytes).map_err(|_| "No se pudo guardar el archivo elegido.".to_string())?;
        Ok(SaveResult {cancelled:false})
    }).await.map_err(|_| "No se pudo completar el guardado.".to_string())?
}

#[tauri::command]
fn ws_open_external(app: tauri::AppHandle, url: String) -> Result<(), String> {
    let target = url::Url::parse(&url).map_err(|_| "Enlace inválido.".to_string())?;
    if !matches!(target.scheme(), "http" | "https") || target.host_str().is_none() || !target.username().is_empty() || target.password().is_some() {
        return Err("El enlace debe ser HTTP o HTTPS sin credenciales.".into());
    }
    app.opener().open_url(target.as_str(), None::<&str>).map_err(|_| "No se pudo abrir el enlace en el navegador.".into())
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_notification::init())
        .invoke_handler(tauri::generate_handler![ws_save_document, ws_open_external])
        .setup(|app| {
            tauri::WebviewWindowBuilder::new(app, "main", tauri::WebviewUrl::App("index.html".into()))
                .title(format!("KathWare WorkSpace {}", app.package_info().version))
                .inner_size(1100.0, 800.0).min_inner_size(320.0, 480.0)
                .use_https_scheme(true)
                .initialization_script(include_str!("../bridge.generated.js"))
                .on_navigation(|url| url.scheme() == "tauri" || (matches!(url.scheme(), "http" | "https") && url.host_str() == Some("tauri.localhost")))
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("No se pudo iniciar KathWare WorkSpace");
}
