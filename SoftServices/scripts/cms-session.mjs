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
async function login(){
  const csrfToken=JSON.parse(await read('/api/auth/csrf/')).csrfToken;
  assert.ok(csrfToken);
  const password=process.env.PDF_CMS_PASSWORD;
  delete process.env.PDF_CMS_PASSWORD;
  assert.ok(password && process.env.PDF_CMS_EMAIL);
  const auth=await request('/api/auth/callback/credentials/',new URLSearchParams({csrfToken,email:process.env.PDF_CMS_EMAIL,password,json:'true',callbackUrl:base+'/admin/blog/'}));
  if(auth.status!==200 || !Array.from(jar.keys()).some(k=>k.includes('session-token'))) throw Error('CMS sign-in not confirmed, HTTP '+auth.status);
}
export {read,request,login,base};
