import { readFile, mkdir, writeFile, copyFile } from 'node:fs/promises';
import { join } from 'node:path';

const html = await readFile('index.html', 'utf8');
const match = html.match(/var I192="data:image\/png;base64,([^"]+)"/);
if (!match) throw new Error('Could not find the original Pourgold I192 app icon in index.html');

const png = Buffer.from(match[1], 'base64');
const root = 'android/app/src/main/res';
const densities = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];

for (const density of densities) {
  const dir = join(root, 'mipmap-' + density);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'ic_launcher.png'), png);
  await writeFile(join(dir, 'ic_launcher_round.png'), png);
}
const adaptive = join(root, 'mipmap-anydpi-v26');
await mkdir(adaptive, { recursive: true });
const xml = (name) => `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/pourgold_icon_background"/>
    <foreground android:drawable="@mipmap/ic_launcher"/>
</adaptive-icon>
`;
await writeFile(join(adaptive, 'ic_launcher.xml'), xml('ic_launcher'));
await writeFile(join(adaptive, 'ic_launcher_round.xml'), xml('ic_launcher_round'));
const values = join(root, 'values');
await mkdir(values, { recursive: true });
await writeFile(join(values, 'pourgold_icon_colors.xml'), `<?xml version="1.0" encoding="utf-8"?>
<resources><color name="pourgold_icon_background">#0a0703</color></resources>
`);
console.log(`Applied original Pourgold web-app icon (${png.length} bytes) to Android launcher resources.`);
