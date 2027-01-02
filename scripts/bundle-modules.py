# KWComment WS:MODULO bundleModules — Inserta fuentes legibles propias en el HTML autónomo sin dependencias de red.
from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
target=root/'WorkSpace.html'
html=target.read_text()
modules=[('workspaceKSQL','src/ksql-core.js'),('workspaceCompose','src/workspace-compose.js')]
for identifier,source in modules:
    text=(root/source).read_text()
    if '</script' in text.lower():
        raise ValueError('Un módulo no puede cerrar su contenedor HTML.')
    if identifier=='workspaceKSQL':
        text+='\n/* KWComment WS:ENLACE KSQL — Usa el mismo analizador y las mismas transacciones del motor actual. */\nglobalThis.KSQL=createKSQL({parse:sql=>wsAiSql.parse(sql),prepare:sql=>wsDatabase.prepare(sql),apply:result=>wsDatabase.apply(result),schema:()=>wsSqlModel.schema()});\n'
    block='<script id="'+identifier+'">\n'+text+'</script>'
    pattern=r'<script id="'+identifier+r'">[\s\S]*?</script>'
    if re.search(pattern,html):
        html=re.sub(pattern,lambda match:block,html,count=1)
    else:
        html=html.replace('</body>',block+'\n</body>',1)
target.write_text(html)
print('Módulos propios integrados en WorkSpace.html')
