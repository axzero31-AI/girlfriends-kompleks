import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const nativeRoot = join(root, 'android', 'app', 'src', 'main');
const drawableDir = join(nativeRoot, 'res', 'drawable');
const iconPath = join(drawableDir, 'gk_launcher.xml');
const manifestPath = join(nativeRoot, 'AndroidManifest.xml');

const vector = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path android:fillColor="#321B3D" android:pathData="M18,4 H90 Q104,4 104,18 V90 Q104,104 90,104 H18 Q4,104 4,90 V18 Q4,4 18,4 Z" />
    <path android:fillColor="#FF85BD" android:pathData="M54,20 C47,12 34,17 34,29 C34,41 54,54 54,54 C54,54 74,41 74,29 C74,17 61,12 54,20 Z" />
    <path android:fillColor="#FFEAF4" android:pathData="M52,10 L54,16 L60,18 L54,20 L52,26 L50,20 L44,18 L50,16 Z" />
    <path android:fillColor="#00000000" android:strokeColor="#FFEAF4" android:strokeWidth="5" android:strokeLineCap="round" android:strokeLineJoin="round" android:pathData="M17,80 L32,39 L47,80 M23,64 L41,64 M64,42 V62 C64,82 91,82 91,62 V42" />
    <path android:fillColor="#FFB9D8" android:pathData="M16,27 L18,32 L23,34 L18,36 L16,41 L14,36 L9,34 L14,32 Z M91,28 L93,33 L98,35 L93,37 L91,42 L89,37 L84,35 L89,33 Z" />
</vector>
`;

await mkdir(drawableDir, { recursive: true });
await writeFile(iconPath, vector, 'utf8');
let manifest = await readFile(manifestPath, 'utf8');
const oldIcon = /android:icon="@mipmap\/ic_launcher"/;
if (!oldIcon.test(manifest)) throw new Error('Capacitor launcher icon reference not found in AndroidManifest.xml');
manifest = manifest.replace(oldIcon, 'android:icon="@drawable/gk_launcher"');
manifest = manifest.replace(/android:roundIcon="@mipmap\/ic_launcher_round"/, 'android:roundIcon="@drawable/gk_launcher"');
await writeFile(manifestPath, manifest, 'utf8');
console.log('Applied the A-heart-U launcher icon.');
