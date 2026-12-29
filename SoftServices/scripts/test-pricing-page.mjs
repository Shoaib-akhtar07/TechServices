import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import http from 'node:http';
import {randomUUID} from 'node:crypto';
import {once} from 'node:events';
import {setTimeout as delay} from 'node:timers/promises';

// Run from SoftServices after npm run build. Never request a real checkout.
const cfg={freeMode:false,methods:{stripe:true},plans:{monthly:{price:7},yearly:{price:48,perMonth:4},currency:'USD'}};
const api=http.createServer((req,res)=>{
  res.setHeader('Content-Type','application/json');
  res.end(JSON.stringify(cfg));
});
api.listen(0,'127.0.0.1');
await once(api,'listening');
const url='http://127.0.0.1:31529';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p','31529'],{
  windowsHide:true,stdio:'inherit',
  env:{...process.env,API_URL:'http://127.0.0.1:'+api.address().port,NEXTAUTH_SECRET:randomUUID(),NEXTAUTH_URL:url}
});
try {
  await delay(4000);
  for(const state of ['InStock','OutOfStock','free']){
    assert.equal(server.exitCode,null);
    const r=await fetch(url+'/pricing/',{redirect:'manual'});
    const html=await r.text();
    if(state==='free'){
      assert.equal(r.status,307);
      assert.equal(new URL(r.headers.get('location'),url).href,url+'/');
      console.log('Free mode redirect OK');
      break;
    }
    assert.equal(r.status,200);
    const product=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .flatMap(m=>JSON.parse(m[1])['@graph']||[]).find(x=>x['@type']==='Product');
    assert.equal(product.offers.length,2);
    assert.ok(product.offers.every(o=>o.availability==='https://schema.org/'+state));
    assert.equal(html.includes('Online payments are coming soon.'),state==='OutOfStock');
    assert.equal(html.includes('Create account &amp; subscribe'),state==='InStock');
    console.log('Both offers and UI match',state);
    if(state==='InStock')cfg.methods.stripe=false;
    else cfg.freeMode=true;
    await delay(10500); // public site settings have a 10 second cache
  }
} finally {
  server.kill();
  api.close();
}
