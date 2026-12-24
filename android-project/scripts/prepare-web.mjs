import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const webDir = new URL('../www/', import.meta.url);
const source = new URL('../../WorkSpace.html', import.meta.url);
await mkdir(webDir, { recursive: true });
await copyFile(source, new URL('index.html', webDir));
console.log('Workspace preparado en ' + fileURLToPath(webDir));
