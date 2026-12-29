import {setTimeout as sleep} from 'node:timers/promises';
const origin = 'https://pdfsolutiobtools.com';
async function read(url) {
  if (new URL(url).origin !== origin) throw Error('Unexpected host');
  for (let i=0;i<3;i++) {
    try {
      const response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(30000)});
      if (response.status!==200) throw Error(String(response.status));
      return await response.text();
    } catch (e) {
      if (i===2) throw e;
      await sleep(1200);
    }
  }
}
const xml=await read(origin+'/sitemap.xml');
const urls=[...new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]))];
if (!urls.length) throw Error('Empty sitemap');
const counts={urls:urls.length,products:0,apps:0,missingAvailability:0,missingRating:0,errors:0};
function inspect(node,url) {
  if (!node || typeof node!=='object') return;
  const types=[node['@type']].flat();
  if(types.includes('WebApplication')) counts.apps++;
  if(types.includes('Product')) {
    counts.products++;
    const offers=[node.offers].flat().filter(Boolean);
    counts.missingAvailability+=offers.filter(item=>!item.availability).length;
    if(!node.aggregateRating)counts.missingRating++;
    console.log('Product',url,offers.map(o=>o.availability));
  }
  for(const v of Object.values(node))inspect(v,url);
}
async function worker(){
  while(urls.length){
    const url=urls.shift();
    try {
      const html=await read(url);
      const blocks=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      if(!blocks.length)throw Error('No JSON-LD');
      for(const m of blocks)inspect(JSON.parse(m[1]),url);
      if(/itemtype=["'][^"']*schema.org\/Product["']/i.test(html))throw Error('Review Product microdata');
    }catch(e){counts.errors++;console.log(url,e.message)}
    await sleep(250);
  }
}
await Promise.all([worker(),worker(),worker()]);
console.log(counts);
if(counts.errors||counts.missingAvailability)process.exitCode=1;
