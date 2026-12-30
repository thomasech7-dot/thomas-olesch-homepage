import { cp, rm, readFile, access } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const dist = new URL('dist/',root);
await rm(dist,{recursive:true,force:true});
await cp(new URL('website/',root),dist,{recursive:true});
for (const page of ['','ausbildung-netzwerk/','blog/','impressum/','datenschutz/','website-roentgen/','demos/lukas/']) {
  const html = await readFile(new URL(page+'index.html',dist),'utf8');
  if (!html.includes('<h1')) throw new Error('Missing heading on /'+page);
  for (const [,file] of html.matchAll(/(?:src|href)="\/(?!\/)([^"?#]*)/g)) {
    if (!file.startsWith('demos/king-kong/') && file!=='demos/lukas/ansicht/') await access(new URL(file,dist));
  }
}
