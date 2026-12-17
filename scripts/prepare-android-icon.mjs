import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// The launcher icon is the exact image supplied for Pourgold.
const png = await readFile('assets/pourgold-icon.png');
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
const xml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/pourgold_icon_background"/>
    <foreground android:drawable="@mipmap/ic_launcher"/>
</adaptive-icon>
`;
await writeFile(join(adaptive, 'ic_launcher.xml'), xml);
await writeFile(join(adaptive, 'ic_launcher_round.xml'), xml);
const values = join(root, 'values');
await mkdir(values, { recursive: true });
await writeFile(join(values, 'pourgold_icon_colors.xml'), `<?xml version="1.0" encoding="utf-8"?>
<resources><color name="pourgold_icon_background">#0a0703</color></resources>
`);
console.log(`Applied supplied Pourgold icon (${png.length} bytes).`);
