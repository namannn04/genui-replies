// Saves every chat box as a PNG in screenshots/. Needs Google Chrome.
import {chromium} from 'playwright-core';
import {fileURLToPath} from 'node:url';
import {rm,mkdir} from 'node:fs/promises';
const root=new URL('..',import.meta.url),out=fileURLToPath(new URL('screenshots/',root));
const b=await chromium.launch({channel:'chrome'});
const open=async()=>{const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});await p.goto(new URL('index.html',root).href);await p.evaluate(()=>document.fonts.ready);return p};
const first=await open(),jobs=await first.evaluate(()=>GUIS.flatMap(g=>g.qs.map((q,i)=>[g.id,i])));
await rm(out,{recursive:true,force:true});await mkdir(out);
// Four pages share the work: enough to be quick without starving the animations.
await Promise.all([first,...await Promise.all([1,2,3].map(open))].map(async p=>{for(let j;j=jobs.shift();){const[id,i]=j;
  await p.evaluate(([id,i])=>{document.body.replaceChildren(chat(GUIS.find(g=>g.id===id),i));document.documentElement.style.background=document.body.style.background='transparent'},[id,i]);
  await p.waitForTimeout(id==='mission'?5200:id==='climb'?4200:1900);
  await p.locator('.chat').screenshot({path:`${out}${id}-${i+1}.png`,omitBackground:true})}}));
await b.close();
