import fs from 'node:fs';
import assert from 'node:assert/strict';
export const posts = Array.from({length:5},(_,i)=>JSON.parse(fs.readFileSync(new URL('../content/guides/collection-'+(i+1)+'.json',import.meta.url)))).flat();
assert.equal(posts.length,50);
for(const key of ['title','description','slug','body']) assert.equal(new Set(posts.map(p=>p[key])).size,50);
for(const p of posts){
  assert.ok(/^[a-z0-9-]{1,80}$/.test(p.slug));
  assert.ok(p.published && p.title.length<=120 && p.description.length<=200 && p.body.includes('](/'+p.tool+'/)'));
  assert.equal(p.body.match(/^## /gm)?.length,2);
  assert.ok(p.body.split(/\s+/).length>130 && p.body.match(/^3\. /m));
}
if(process.argv[2]==='check'){
  const paths=fs.readFileSync(process.argv[3],'utf8').split(/\r?\n/);
  for(const p of posts){
    assert.ok(!paths.includes('blog/'+p.slug+'/'));
    for(const m of p.body.matchAll(/\]\(\/(.*?)\)/g))assert.ok(paths.includes(m[1]),m[1]);
  }
  console.log(posts.length,'unique guides checked against sitemap');
}
if(process.argv[2]==='local'){
  const url='http://127.0.0.1:51328/api/';
  const send=async(path,data,token)=>{
    const r=await fetch(url+path,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data)});
    assert.ok(r.ok,path+' '+r.status);return r.json();
  };
  const session=await send('auth/login',{email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD});
  for (const p of posts) {
    const result=await send('posts',p,session.token);
    assert.equal(result.slug,p.slug);
    assert.equal(result.body.filter(b=>b.h2).length,2);
    assert.equal(result.body.find(b=>b.ol)?.ol.length,3);
    assert.ok(result.published);
  }
  console.log('CMS created and parsed all',posts.length);
  const base='http://127.0.0.1:31429';
  for (const path of ['/blog/','/sitemap.xml','/llms.txt']){
    const r=await fetch(base+path),html=await r.text();
    assert.ok(r.ok);
    for(const p of posts)assert.ok(html.includes('/blog/'+p.slug+'/'),p.slug+' missing at '+path);
    console.log(path,posts.length);
  }
  for (const p of posts){
    const r=await fetch(base+'/blog/'+p.slug+'/'),html=await r.text();
    assert.ok(r.ok && html.includes('<ol') && html.includes('href="/'+p.tool+'/"') && html.includes('"@type":"Article"'),p.slug);
  }
  console.log('Local article checks passed');
}
