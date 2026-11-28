import { cp, mkdir, rm, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const webDir = join(root, 'www');

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });
for (const file of ['index.html', 'style.css', 'script.js']) {
  await copyFile(join(root, file), join(webDir, file));
}
await cp(join(root, 'assets'), join(webDir, 'assets'), { recursive: true });
console.log('Web files copied to www/ for the Android app.');
