import {posts} from './check-guides.mjs';
import assert from 'node:assert/strict';
import {setTimeout as pause} from 'node:timers/promises';

const base = 'https://pdfsolutiobtools.com';
const jar = new Map();
async function request(path,body,anonymous=false){
  const u = new URL(path,base);
  assert.equal(u.origin,base);
  const headers = {};
  if (!anonymous) headers.cookie=Array.from(jar,([k,v])=>k+'='+v).join('; ');
  if(body) Object.assign(headers,{origin:base,referer:base+path});
  const r=await fetch(u,{redirect:'manual',headers,method:body?'POST':'GET',body,signal:AbortSignal.timeout(60000)});
  if(!anonymous) for(const c of r.headers.getSetCookie()){
    const pair=c.split(';')[0],i=pair.indexOf('=');
    jar.set(pair.slice(0,i),pair.slice(i+1));
  }
  const html=await r.text();
  return {status:r.status,html,location:r.headers.get('location')||''};
}
async function read(path,anon=false){
  for(let n=1;n<=3;n++){
    try{
      const r=await request(path,null,anon);
      if(r.status===200)return r.html;
      throw Error(path+' HTTP '+r.status);
    }catch(e){if(n===3)throw e;await pause(1500*n)}
  }
}
async function verify(p){
  const path='/blog/'+p.slug+'/';
  const html=await read(path,true);
  assert.ok(html.includes('href="'+base+path+'"') && html.includes('href="/'+p.tool+'/"') && html.includes('<ol') && html.includes('"@type":"Article"') && html.includes(p.description.slice(0,25).split("'")[0]),'Public article mismatch '+path);
}
async function run(){
  assert.equal(process.argv[2],'publish');
  const csrfToken=JSON.parse(await read('/api/auth/csrf/')).csrfToken;
  assert.ok(csrfToken);
  const password=process.env.PDF_CMS_PASSWORD;
  delete process.env.PDF_CMS_PASSWORD;
  assert.ok(password && process.env.PDF_CMS_EMAIL);
  const auth=await request('/api/auth/callback/credentials/',new URLSearchParams({csrfToken,email:process.env.PDF_CMS_EMAIL,password,json:'true',callbackUrl:base+'/admin/blog/'}));
  if(auth.status!==200 || !Array.from(jar.keys()).some(k=>k.includes('session-token'))) throw Error('CMS sign-in not confirmed, HTTP '+auth.status);
  const form=await read('/admin/blog/new/');
  const action=form.match(/name="(\$ACTION_ID_[a-zA-Z0-9]+)"/)?.[1];
  assert.ok(action && form.includes('name="body"') && form.includes('name="title"') && form.includes('name="published"'),'New post form unavailable');
  console.log('CMS authenticated. New article form confirmed.');
  const xml=await read('/sitemap.xml',true);
  const existing=await read('/admin/blog/');
  for(const p of posts) {
    assert.ok(form.includes('value="'+p.tool+'"'),'Tool unavailable in form '+p.tool);
    for(const m of p.body.matchAll(/\]\((\/[^)]+)\)/g)) assert.ok(xml.includes(base+m[1]+'<'),'Missing '+m[1]);
  }
  let created=0;
  for(const [idx,p] of posts.entries()){
    const path='/blog/'+p.slug+'/';
    if(xml.includes(base+path+'<') || existing.includes(path)){
      console.log('Already listed',p.slug);
      continue;
    }
    const data=new FormData();
    data.append(action,'');
    data.append('back','/admin/blog/new/');
    for(const field of ['title','slug','description','body','tool'])data.append(field,p[field]);
    data.append('tags',p.tags.join(', '));
    data.append('date',new Date().toISOString().slice(0,10));
    data.append('published','0');data.append('published','1');
    const r=await request('/admin/blog/new/',data);
    const loc=new URL(r.location,base);
    if (loc.origin!==base || ![303,307].includes(r.status) || !/^\/admin\/blog\/[^/]+\/$/.test(loc.pathname) || loc.searchParams.has('err') || loc.pathname.endsWith('/new/')){
      throw Error('Check creation of '+p.slug+' HTTP '+r.status+' '+loc.pathname.slice(0,30)+' error='+loc.searchParams.has('err'));
    }
    created++;
    console.log('Saved',idx+1,p.slug);
    if(created===1) {await verify(p);console.log('First public detail verified')}
    await pause(650);
  }
  console.log('Created',created);
  jar.clear();
}
run().catch(e=>{console.error(e.message,e.cause?.code||'');process.exitCode=1});
