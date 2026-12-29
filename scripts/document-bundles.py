#!/usr/bin/env python3
# KWComment WS:MODULO documentBundles — Verifica o actualiza las bibliotecas PDF incluidas en el HTML usando las versiones fijadas en tests/package-lock.json.
import argparse
import base64
import hashlib
import json
from pathlib import Path
import re

root=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument('--write',action='store_true')
parser.add_argument('--font',type=Path)
args=parser.parse_args()
html_path=root/'WorkSpace.html'
html=html_path.read_text()
spec=json.loads((root/'docs/Document-Dependencies.json').read_text())
locations={
    'wsPdfJsBundle':root/'tests/node_modules/pdfjs-dist/build/pdf.min.mjs',
    'wsPdfWorkerBundle':root/'tests/node_modules/pdfjs-dist/build/pdf.worker.min.mjs',
    'wsJsPdfBundle':root/'tests/node_modules/jspdf/dist/jspdf.umd.min.js'
}
for package,expected in [('pdfjs-dist',spec['pdfjs']),('jspdf',spec['jspdf'])]:
    actual=json.loads((root/'tests/node_modules'/package/'package.json').read_text())['version']
    if actual!=expected:
        raise SystemExit('La dependencia instalada no coincide con la versión fijada: '+package)
for entry in spec['embedded']:
    pattern=r'(<script[^>]+id="'+entry['id']+r'"[^>]*>)([\s\S]*?)(</script>)'
    match=re.search(pattern,html)
    if not match:
        raise SystemExit('Falta el bloque incluido: '+entry['id'])
    embedded=base64.b64decode(match[2].strip(),validate=True)
    source=(args.font.read_bytes() if args.font else embedded) if entry['id']=='wsPdfFont' else locations[entry['id']].read_bytes()
    digest=hashlib.sha256(source).hexdigest()
    if len(source)!=entry['bytes'] or digest!=entry['sha256']:
        raise SystemExit('Cambió la dependencia; revisá la licencia y su hash antes de actualizar: '+entry['id'])
    if args.write:
        html=html[:match.start(2)]+base64.b64encode(source).decode('ascii')+html[match.end(2):]
    elif source!=embedded:
        raise SystemExit('El HTML no contiene los bytes fijados: '+entry['id'])
if args.write:
    html_path.write_text(html)
print('Cuatro bloques incluidos verificados: PDF.js, worker, jsPDF y fuente; versiones y hashes coinciden.')
