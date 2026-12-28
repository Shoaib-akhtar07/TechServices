import fs from 'node:fs';
import {setTimeout as pause} from 'node:timers/promises';
const base='https://pdfsolutiobtools.com';
async function get(path){
 for(let i=0;i<3;i++)try{
   const t=Date.now(),r=await fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(45000)});
   const html=await r.text();
   if(r.status>=500&&i<2)continue;
   return {html,status:r.status,ms:Date.now()-t,location:r.headers.get('location'),robots:r.headers.get('x-robots-tag')};
 }catch(e){if(i===2)return {status:0,html:''};await pause(1000)}
}
const {html:xml}=await get('/sitemap.xml');
const paths=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const report={pages:{},redirects:{}};
report.robots=(await get('/robots.txt')).html.slice(0,2500);
console.log(report.robots.slice(0,280),paths.length);
for(const path of ['http://pdfsolutiobtools.com/','https://www.pdfsolutiobtools.com/','/merge-pdf','/missing-article-check-28/']){
 const {status,location}=await get(path); report.redirects[path]={status,location};
}
console.log(report.redirects);
const work=paths.slice();
const links=h=>[...new Set([...h.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)].map(m=>m[1]))];
async function worker(){
 while(work.length){
   const path=work.shift();
   const {html,...rest}=await get(path);
   const page=html.split('</body>')[0];
   const body=page.match(/<div class="prose-content[^"]*">([\s\S]*?)<\/div>/)?.[1]||'';
   const canonical=page.match(/rel="canonical" href="([^"]*)"/)?.[1];
   const robots=page.match(/name="robots" content="([^"]*)"/)?.[1]||'';
   report.pages[path]={...rest,canonical,robots:[robots,rest.robots].join(' '),title:page.match(/<title>(.*?)<\/title>/)?.[1],links:links(page),context:links(body),body:body.length};
   await pause(180);
 }
}
await Promise.all([worker(),worker(),worker()]);
fs.writeFileSync(process.argv[2],JSON.stringify(report));
const pages=Object.entries(report.pages);
console.log('Issues',pages.filter(([k,v])=>v.status!==200||v.canonical!==base+k||v.robots.includes('noindex')).map(([k])=>k));
console.log('No inlinks',paths.filter(k=>!pages.some(([a,v])=>a!==k&&v.links.includes(k))));
console.log('Articles with prose',pages.filter(([,v])=>v.body).length);
console.log('Context links',pages.flatMap(([,v])=>v.context.filter(l=>l.startsWith('/blog/'))).length);
console.log('Median ms',pages.map(([,v])=>v.ms).sort((a,b)=>a-b)[Math.floor(pages.length/2)]);
