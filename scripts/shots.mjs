// Saves every chat as a PNG in screenshots/. Needs Google Chrome.  Optional: node scripts/shots.mjs sky globe
import {chromium} from 'playwright-core';
import {fileURLToPath} from 'node:url';
import {mkdir} from 'node:fs/promises';
const root=new URL('..',import.meta.url),out=process.env.OUT||fileURLToPath(new URL('screenshots/',root)),only=process.argv.slice(2);await mkdir(out,{recursive:true});
// These flags let headless Chrome on Linux use the real graphics chip. GPU=0 goes back to the slow software one.
const b=await chromium.launch(process.env.GPU==='0'?{channel:'chrome'}:{channel:'chrome',headless:false,ignoreDefaultArgs:['--headless','--disable-gpu'],args:'--headless=new --ignore-gpu-blocklist --disable-gpu-sandbox --use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --ozone-platform=x11 --disable-vulkan-surface'.split(' ')});
const open=async()=>{const p=await b.newPage({viewport:{width:440,height:760},deviceScaleFactor:2});p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});p.on('console',m=>{if(m.type()==='error'&&!/ERR_FILE/.test(m.text())){console.error(m.text());process.exitCode=1}});await p.addInitScript(()=>{window.HQ=true});await p.goto(new URL('index.html',root).href);await p.waitForTimeout(1500);await p.evaluate(()=>document.fonts.ready);return p};
const first=await open(),jobs=(await first.evaluate(()=>GUIS.flatMap(g=>g.qs.map((q,i)=>[g.id,i])))).filter(j=>!only.length||only.includes(j[0]));
const WAIT={water:2600,run:6200,meds:2000,stretch:2400,cook:3600,power:3000,wash:3200,room:3000,parcel:5200,chord:2600,stars:3600,popup:3400,split:3000,plane:9800,gift:3000,abm:2500,unpaid:3300,onboard:6600,nurture:9000,plg:3900,party:2600,taste:5200,hold:2650,after:2900,sched:3600,near:5200,bulk:6500,tall:5200,save:3000,time:3000,inv:3600,rcpt:4200,clause:2600,sign:3600,xls:5200,bars:3200,gantt:3400,zones:2600,meet:2600,tone:4200,deck:2700,who:3600,drum:5200,trip:4600,cab:4500,globe:3900,breathe:4600,sleep:3200,lamp:2600,day:3200,
  port:6300,drop:2700,cash:3200,cart:3200,
  train:3600,pack:3400,fuel:2600,park:1500,fare:2800,papers:3000,
  quiz:900,exam:3600,choc:2600,moon:3000,gram:3300,cafe:900,algebra:1500,
  baby:1500,tale:1800,dog:1500,leaf:2400,chore:2000,leak:1400,bins:1500,diya:3200,
  thali:2600,blood:2600,burn:2600,streak:2600,lift:2400,
  dome:3200,cans:3000,wait:1200,wake:2600,hire:2600,server:1300,bug:1800,posts:2600,
  film:1500,cric:2100,photo:2600,launch:7600,invite:6200,survey:5400,winback:2400,
  egg:2600,cake:2200,cube:1900,gold:2600,vault:2600,tooth:2300,heart:3200,mug:2400,chess:2000,dna:2600,paint:3000,runway:2200,snow:2600,ripe:4600,odds:3300,flat:9500,beat:2300,stock:3000,seat:3000,
  hole:1500,tide:2000,air:4200,pond:2600,volt:2000,eyes:3900,xray:4300,deep:4200,wifi:1800,loud:3200,quake:2600,
  full:4200,sands:2600,hair:2700,kite:3200,funnel:2600,poll:4600,carrom:2300,bday:5200,cover:3600,
  inbox:1400,wear:2600,tie:3900,scam:3000,worth:5000,race:2300,metro:4600,charge:4400,sorry:3400,digest:1500,refer:2700,
  quarter:9000,desk:4200,renew:5600,secure:1800,recap:2200,offer:1800,webin:4200,patch:2200,untie:3600,paid:4600,rings:7600,arch:3000,
  price:4200,maint:6600,ticket:6600,bag:1800,early:4200,scope:1500,kick:6600,moved:6800,docs:4000,award:1800,page:4400,relay:1800};
await Promise.all([first,...await Promise.all([1,2,3].map(open))].map(async p=>{for(let j;j=jobs.shift();){const[id,i]=j;
  await p.evaluate(([id,i])=>{const c=chat(GUIS.find(g=>g.id===id),i);c.style.width='412px';document.body.replaceChildren(c);document.documentElement.style.background=document.body.style.background='transparent'},[id,i]);
  await p.waitForTimeout(WAIT[id]||2400);
  await p.locator('.chat').screenshot({path:`${out}/${id}-${i+1}.png`,omitBackground:true});if(process.env.CARDS&&!i)await p.locator('.card').screenshot({path:`${out}/card-${id}.png`,omitBackground:true})}}));
await b.close();
