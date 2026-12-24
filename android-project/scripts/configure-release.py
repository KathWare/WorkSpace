from pathlib import Path
import json, os

key=os.environ.get("WORKSPACE_DROPBOX_APP_KEY","").strip()
if key and not all(c.isalnum() or c in "_-" for c in key):
    raise SystemExit("La clave pública de Dropbox no tiene un formato válido.")
assets=Path(__file__).resolve().parents[1]/"android/app/src/main/assets"
assets.mkdir(parents=True,exist_ok=True)
(assets/"workspace-config.json").write_text(json.dumps({"dropboxAppKey":key}))
