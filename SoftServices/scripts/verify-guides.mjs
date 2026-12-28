import { posts } from './check-guides.mjs';
import { setTimeout as pause } from 'node:timers/promises';
import { writeFileSync } from 'node:fs';
const base='https://pdfsolutiobtools.com';
const read=async path=>{
  for(let i=1;i<=3;i++){
    try{
      const r=await fetch(base+path,{redirect:'error',signal:AbortSignal.timeout(45000)});
      if (!r.ok)throw Error('HTTP '+r.status);
      return await r.text();
    }catch(e){if(i===3)throw e;await pause(i*2000)}
  }
};
const pathOf=p=>'/blog/'+p.slug+'/';
const rows=[];
for(const p of posts)rows.push({slug:p.slug,url:base+pathOf(p),title:p.title,tool:p.tool});
for(const [key,path] of [['listing','/blog/'],['sitemap','/sitemap.xml'],['ai','/llms.txt']]){
  const html=await read(path);
  rows.forEach((row,i)=>row[key]=html.includes(pathOf(posts[i])));
  console.log(key,rows.filter(r=>r[key]).length);
  if(key==='sitemap')console.log('Total articles',Array.from(html.matchAll(/<loc>[^<]+\/blog\/[^/]+\/<\/loc>/g)).length);
}
const work=[...rows.keys()];
async function worker(){
  while(work.length){
    const i=work.shift(),row=rows[i],p=posts[i];
    if (!row.sitemap)continue;
    try{
      const html=await read(pathOf(p));
      const schema=Array.from(html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),m=>JSON.parse(m[1]));
      row.canonical=html.includes('rel="canonical" href="'+row.url+'"');
      row.article=schema.some(s=>s['@type']==='Article' && s.headline===p.title && s.description===p.description);
      row.steps=html.includes('<ol') && html.includes('href="/'+p.tool+'/"');
      row.indexable=!/<meta name="robots" content="[^"]*noindex/.test(html);
      row.ok=row.listing && row.ai && row.canonical && row.article && row.steps && row.indexable;
      if(!row.ok)console.log(row);
    }catch(e){console.log(row.slug,e.message)}
    if(i%10===9)console.log('Reached',i+1);
    await pause(300);
  }
}
await Promise.all([worker(),worker(),worker()]);
const keys=['slug','url','title','tool','listing','sitemap','ai','canonical','article','steps','indexable','ok'];
writeFileSync('content/guides/published.csv',[keys.join(','),...rows.map(r=>keys.map(k=>JSON.stringify(r[k]??'')).join(','))].join('\n')+'\n');
console.log('Verified',rows.filter(r=>r.ok).length);
if(!rows.every(r=>r.ok))process.exitCode=1;
