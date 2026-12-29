import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../../', import.meta.url);
const project = new URL('../', import.meta.url);
const output = new URL('dist/', project);
await mkdir(output, { recursive: true });
await copyFile(new URL('WorkSpace.html', root), new URL('index.html', output));
const html = await readFile(new URL('index.html', output));
const version = html.toString('utf8').match(/const WORKSPACE_VERSION="([^"]+)"/)[1];
// KWComment La estable conserva un número interno de build independiente del nombre público.
const revision = Number(html.toString('utf8').match(/const WORKSPACE_BUILD=(\d+);/)?.[1] || version.match(/-rev(\d+)$/)?.[1]);
if (!Number.isInteger(revision) || revision < 1) throw Error('Falta el número de compilación del motor.');
const config = JSON.parse(await readFile(new URL('src-tauri/tauri.conf.json', project), 'utf8'));
const expected = /^\d+\.\d+\.\d+$/.test(version) ? version : version.split('.').slice(0,2).join('.') + '.' + revision;
if (config.version !== expected) throw Error('Actualizá la versión del contenedor Windows a ' + expected + '.');
let key = (process.env.WORKSPACE_DROPBOX_APP_KEY || '').trim();
// KWComment La identificación de aplicación es pública. Recuperarla del paquete vigente permite
// KWComment distribuir la misma conexión sin copiar tokens ni configuraciones personales.
if (!key) {
  key = execFileSync(process.platform === 'win32' ? 'python' : 'python3', [
    '-c', 'import json,sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);print(json.loads(z.read("assets/workspace-config.json")).get("dropboxAppKey",""))',
    fileURLToPath(new URL('releases/WorkSpace.apk', root)),
  ], { encoding: 'utf8' }).trim();
}
if (key && !/^[A-Za-z0-9_-]{5,100}$/.test(key)) throw Error('Clave pública de Dropbox inválida.');
const bridge = (await readFile(new URL('bridge.js', project), 'utf8'))
  .replace('"__WORKSPACE_DROPBOX_APP_KEY__"', JSON.stringify(key));
await writeFile(new URL('src-tauri/bridge.generated.js', project), bridge);
await writeFile(new URL('source-manifest.json', output), JSON.stringify({
  source: 'WorkSpace.html', sha256: createHash('sha256').update(html).digest('hex'),
  revision, engineVersion: version, commit: process.env.GITHUB_SHA || null,
}, null, 2) + '\n');
console.log('HTML compartido y puente Windows preparados.');
