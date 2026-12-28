import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {setTimeout as pause} from 'node:timers/promises';
import {read,request,login,base} from './cms-session.mjs';
const {parse}=createRequire(import.meta.url)('next/dist/compiled/node-html-parser');
const file=new URL('../content/guides/internal-links.json',import.meta.url);
const plan=JSON.parse(fs.readFileSync(file));
const all=Object.keys(plan);
const path=s=>'/blog/'+s+'/';
const destinations=s=>[...plan[s].matchAll(/\]\(\/blog\/([^/]+)\/\)/g)].map(m=>m[1]);
const edges=all.flatMap(destinations);
assert.equal(all.length,69);
assert.equal(edges.length,138);
for(const s of all){
  assert.ok(edges.includes(s) && new Set(destinations(s)).size===2);
  assert.ok(destinations(s).every(t=>t!==s && all.includes(t)));
}
console.log('Validated 138 links across 69 articles.');
function fields(html,slug,edit){
  const root=parse(html);
  const form=root.querySelectorAll('form').find(f=>f.querySelector('textarea[name=body]'));
  assert.ok(form,'No article edit form');
  const data=new FormData();
  for(const el of form.querySelectorAll('input,textarea,select')){
    const a=el.attributes;
    if(!a.name || a.type==='file' || (a.type==='checkbox' && !el.hasAttribute('checked')))continue;
    let val=a.value||'';
    if(el.tagName==='TEXTAREA')val=el.text;
    if(el.tagName==='SELECT')val=el.querySelector('option[selected]')?.attributes.value||'';
    data.append(a.name,val);
  }
  assert.ok([...data.keys()].some(k=>k.startsWith('$ACTION_ID_')),'No save action');
  assert.ok(data.get('slug')===slug && data.get('id') && edit==='/admin/blog/'+data.get('id')+'/' && data.getAll('published').at(-1)==='1','Not a published match');
  assert.ok(data.has('coverImageUrl') && data.get('removeCover')==='0' && data.get('date') && data.get('title') && data.get('description') && data.get('body')?.length>120,'Incomplete article');
  assert.ok(data.get('title').length<=120 && data.get('description').length<=200 && data.get('body').length+plan[slug].length<49990);
  return data;
}
function checkPage(html,s){
 const body=parse(html).querySelector('.prose-content');
 assert.ok(body && destinations(s).every(d=>body.querySelectorAll('a').some(a=>a.attributes.href===path(d))),'Missing live links on '+s);
}
async function main(){
 if(process.argv[2]==='validate')return;
 assert.equal(process.argv[2],'update');
 const xml=await read('/sitemap.xml',true);
 assert.ok(all.every(s=>xml.includes(base+path(s)+'<')));
 await login();
 const list=parse(await read('/admin/blog/'));
 const refs={};
 for(const row of list.querySelectorAll('li')){
   const hrefs=row.querySelectorAll('a').map(a=>a.attributes.href||'');
   const link=hrefs.find(h=>h.startsWith('/blog/'));
   const edit=hrefs.find(h=>/^\/admin\/blog\/[a-z0-9-]+\/$/i.test(h));
   if(link && edit)refs[link]=edit;
 }
 console.log('Admin entries',Object.keys(refs).length);
 assert.ok(all.every(s=>refs[path(s)]),'Incomplete admin list');
 const todo=all.slice();
 let changed=0;
 async function update(s){
   const edit=refs[path(s)];
   const data=fields(await read(edit),s,edit);
   const old=data.get('body');
   if(old.includes(plan[s]))return;
   assert.ok(!destinations(s).some(t=>old.includes(path(t))),'Existing link on '+s);
   data.set('body',old.trimEnd()+'\n\n'+plan[s]);
   const r=await request(edit,data);
   const loc=new URL(r.location,base);
   assert.ok([303,307].includes(r.status)&&loc.origin===base&&loc.pathname===edit&&!loc.searchParams.has('err'),'Save not confirmed '+s+' '+r.status);
   console.log('Updated',++changed,s);
   if(changed===1){
     const saved=fields(await read(edit),s,edit);
     for(const k of ['title','description','slug','date','coverImageUrl','tool','tags','body'])assert.ok(saved.get(k)===data.get(k),'Review '+k);
     checkPage(await read(path(s),true),s);
     console.log('Public links and CMS metadata confirmed');
   }
   await pause(450);
 }
 while(todo.length && !changed)await update(todo.shift());
 async function worker(){while(todo.length)await update(todo.shift())}
 await Promise.all([worker(),worker()]);
 console.log('Complete',changed);
}
main().catch(e=>{console.error(e.message,e.cause?.code||'');process.exitCode=1});
