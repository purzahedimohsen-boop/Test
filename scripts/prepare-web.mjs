import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('www',{recursive:true});
await copyFile('index.html','www/index.html');
try { await copyFile('sw.js','www/sw.js'); } catch {}
console.log('Prepared Pourgold web app');