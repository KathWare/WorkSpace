#!/usr/bin/env python3
# KWComment WS:MODULO manifestAndroid — Publica metadatos de la APK compilada solo si identidad, certificado y HTML coinciden con la entrega compartida.
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import zipfile

root=Path(__file__).resolve().parents[1]
apk=Path(sys.argv[1]).resolve()
output=Path(sys.argv[2]).resolve()
html=(root/'WorkSpace.html').read_bytes()
source=html.decode('utf-8')
version=re.search(r'const WORKSPACE_VERSION="([^"]+)"',source)[1]
build=int(re.search(r'const WORKSPACE_BUILD=(\d+);',source)[1])
manifest=json.loads((root/'releases/manifest.json').read_text())
sdk=Path(os.environ.get('ANDROID_HOME') or os.environ['ANDROID_SDK_ROOT'])/'build-tools/36.0.0'
badging=subprocess.check_output([str(sdk/'aapt'),'dump','badging',str(apk)],text=True)
package=re.search(r"package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'",badging)
if not package or package[1]!='com.kathware.workspace.clean' or int(package[2])!=build or package[3]!=version:
    raise SystemExit('La identidad o versión Android difiere del motor compartido.')
certificate=subprocess.check_output([str(sdk/'apksigner'),'verify','--print-certs',str(apk)],text=True)
match=re.search(r'Signer #1 certificate SHA-256 digest: ([0-9a-fA-F:]+)',certificate)
expected='5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a'
if not match or match[1].lower().replace(':','')!=expected:
    raise SystemExit('La APK no usa el certificado persistente de WorkSpace.')
with zipfile.ZipFile(apk) as archive:
    if archive.read('assets/public/index.html')!=html:
        raise SystemExit('El HTML de Android difiere byte por byte del motor principal.')
    public=json.loads(archive.read('assets/workspace-config.json')).get('dropboxAppKey','')
    configured=re.search(r'const WORKSPACE_DROPBOX_CLIENT_ID="([^"]+)"',source)
    if not public or not configured or public!=configured[1]:
        raise SystemExit('La identificación pública Dropbox de Android difiere del motor.')
web_sha=hashlib.sha256(html).hexdigest()
if manifest['web']['sha256']!=web_sha or manifest['version']!=version or manifest['revision']!=build:
    raise SystemExit('El manifiesto de origen todavía no describe este HTML.')
manifest['android']={
    'path':'releases/WorkSpace.apk','applicationId':package[1],
    'versionCode':build,'versionName':version,
    'sha256':hashlib.sha256(apk.read_bytes()).hexdigest(),
    'certificateSha256':expected,'engineVersion':version,'webSha256':web_sha,
    'bytes':apk.stat().st_size,'commit':os.environ.get('GITHUB_SHA')
}
manifest['nativeBuild']=True
manifest['scope']='all-platforms'
manifest['buildStatus']='android-verified-awaiting-windows'
output.parent.mkdir(parents=True,exist_ok=True)
output.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('APK verificada: misma identidad, certificado persistente y HTML compartido; manifiesto generado.')
