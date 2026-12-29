import {posts} from './check-guides.mjs';
import assert from 'node:assert/strict';
import {request} from 'node:http';
const base='http://127.0.0.1:31429';
const api='http://127.0.0.1:51328/api/';
const post=async (path,data,token)=>{
  const r=await fetch(api+path,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data)});
  assert.ok(r.ok,path+' '+r.status);return r.json();
};
const {token}=await post('auth/login',{email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD});
const date='2026-01-01T00:00:00Z';
for(const p of posts)await post('posts',{...p,publishedAt:date},token);
await post('posts',{...posts[0],slug:'example-first-page',publishedAt:date},token);
await post('posts',{...posts[0],slug:'draft-never-link',published:false},token);
const sitemap=await (await fetch(base+'/sitemap.xml')).text();
assert.equal(new Set([...sitemap.matchAll(/<loc>[^<]+\/blog\/([^/]+)\/<\/loc>/g)].map(m=>m[1])).size,51);
assert.ok(!sitemap.includes('draft-never-link'));
for(const tool of ['',...new Set(posts.map(p=>p.tool))]){
 const r=await fetch(base+(tool?'/'+tool+'/':'/'));
 assert.equal(r.status,200);
 const html=(await r.text()).split('</body>')[0];
 const section=html.split('aria-labelledby="guide-links-title"')[1]?.split('</section>')[0]||'';
 const refs=[...section.matchAll(/href="\/blog\/([^/]+)\/"/g)].map(m=>m[1]);
 const expected=tool?posts.filter(p=>p.tool===tool):posts;
 assert.ok(refs.length>=Math.min(3,expected.length) && refs.length<=3,'Link count on '+tool+' '+refs.length);
 for(const slug of refs)assert.ok(expected.some(p=>p.slug===slug)||slug==='example-first-page'&&tool===posts[0].tool,slug);
}
console.log('Checked public pagination, draft exclusion, homepage and',new Set(posts.map(p=>p.tool)).size,'tool pages');
const www=path=>new Promise((resolve,reject)=>{
 const req=request(base+path,{headers:{Host:'www.pdfsolutiobtools.com'}},r=>{r.resume();resolve([r.statusCode,r.headers.location])});
 req.on('error',reject);req.end();
});
for(const path of ['/','/merge-pdf/','/blog/example-first-page/?page=2','/robots.txt']){
 const [status,location]=await www(path);
 console.log(path,status,location);
 assert.equal(status,308);
 assert.equal(location,'https://pdfsolutiobtools.com'+path);
}
assert.equal((await fetch(base+'/ads.txt')).status,200);
assert.equal((await fetch(base+'/pricing/',{redirect:'manual'})).status,307);
