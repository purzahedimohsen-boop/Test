import { readFile, mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
const image = await readFile('assets/pourgold-icon.jpg');
const root = 'android/app/src/main/res';
for (const density of ['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi']) {
  const dir = join(root, 'mipmap-' + density);
  await mkdir(dir, {recursive:true});
  await writeFile(join(dir,'ic_launcher.jpg'),image);
  await writeFile(join(dir,'ic_launcher_round.jpg'),image);
  await writeFile(join(dir,'ic_launcher_foreground.jpg'),image);
  await rm(join(dir,'ic_launcher_foreground.png'),{force:true});
}
const adaptive=join(root,'mipmap-anydpi-v26');
await mkdir(adaptive,{recursive:true});
const xml=`<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
<background android:drawable="@color/pourgold_icon_background"/>
<foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>`;
await writeFile(join(adaptive,'ic_launcher.xml'),xml);
await writeFile(join(adaptive,'ic_launcher_round.xml'),xml);
const values=join(root,'values');
await mkdir(values,{recursive:true});
await writeFile(join(values,'pourgold_icon_colors.xml'),`<?xml version="1.0" encoding="utf-8"?>
<resources><color name="pourgold_icon_background">#080604</color></resources>`);
console.log('Applied supplied artwork to legacy and adaptive launcher icons.');
