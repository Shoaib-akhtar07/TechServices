import {read} from './cms-session.mjs';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {setTimeout as pause} from 'node:timers/promises';
const {parse}=createRequire(import.meta.url)('next/dist/compiled/node-html-parser');
const base='https://pdfsolutiobtools.com';
const plan=JSON.parse(fs.readFileSync('content/guides/internal-links.json'));
const before=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])).pages:null;
const work=Object.keys(plan);
const rows=[];
const xml=await read('/sitemap.xml',true);
console.log('Sitemap entries',xml.match(/<loc>/g).length);
async function verify(){
 while(work.length){
  const s=work.shift(),path='/blog/'+s+'/';
  const html=await read(path,true);
  const root=parse(html);
  const content=root.querySelector('.prose-content');
  const links=content.querySelectorAll('a').map(a=>[a.attributes.href,a.text]);
  const canon=root.querySelector('link[rel=canonical]')?.attributes.href;
  assert.equal(canon,base+path);
  assert.ok(xml.includes(canon+'<') && !root.querySelector('meta[name=robots]')?.attributes.content.includes('noindex'));
  if(before){
    assert.equal(before[path].title,html.match(/<title>(.*?)<\/title>/)?.[1]);
    for(const href of before[path].context)assert.ok(links.some(([h])=>h===href),'Old link missing '+s);
  }
  for(const [,label,href] of plan[s].matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)){
    assert.ok(links.some(([h,l])=>h===href&&l===label),s+' '+label);
    rows.push([canon,label,base+href]);
  }
  if(rows.length%30===0)console.log('Verified',rows.length);
  await pause(180);
 }
}
await Promise.all([verify(),verify(),verify()]);
const targets=new Set(rows.map(r=>r[2]));
assert.ok(rows.length===138 && targets.size===69 && rows.every(r=>targets.has(r[0])));
fs.writeFileSync('content/guides/verified-links.csv','Source,Anchor,Destination\n'+rows.sort().map(r=>r.map(x=>JSON.stringify(x)).join(',')).join('\n')+'\n');
console.log('Verified',rows.length,'links and',targets.size,'public destinations');
