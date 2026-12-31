// Saves the twelve email illustrations as looping GIFs in emails/, 704 x 428. Needs Google Chrome, and Python with Pillow.
// Give names to save only those: node scripts/gifs.mjs launch survey
// Some mail apps only show the first frame, so each GIF starts on a frame that works as a still.
import {chromium} from 'playwright-core';
import {execFileSync} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const root=new URL('..',import.meta.url),N=60,JOBS={abm:[2.7,{n:'Your client',k:0,c:'#5b7cff',d:'#3a55c9',sky:'#c9d8ff'}],unpaid:[0,{late:.62,flat:1}],onboard:[0,{n:3}],nurture:[2.9,{}],plg:[0,{}],invite:[0,{n:'Launch night'}],winback:[0,{d:.7}],survey:[0,{v:5}],launch:[0,{p:2}],sorry:[0,{f:.3}],digest:[0,{}],refer:[1.5,{n:2}]};
const b=await chromium.launch({channel:'chrome'}),p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});await p.goto(new URL('index.html',root).href);await p.evaluate(()=>document.fonts.ready);
for(const[name,[t0,o]]of Object.entries(JOBS)){if(process.argv[2]&&!process.argv.slice(2).includes(name))continue;const dir=await mkdtemp(join(tmpdir(),'gif-'));
  const fr=await p.evaluate(([name,t0,o,N])=>{const c=document.createElement('canvas');c.width=AW*2;c.height=AH*2;const x=c.getContext('2d');x.scale(2,2);x.lineCap=x.lineJoin='round';return[...Array(N)].map((_,i)=>{ART[name](x,(t0+i/N*LOOP)%LOOP,o);return c.toDataURL().split(',')[1]})},[name,t0,o,N]);
  await Promise.all(fr.map((f,i)=>writeFile(join(dir,String(i).padStart(3,'0')+'.png'),Buffer.from(f,'base64'))));
  execFileSync('python3',['-c',`
import sys,glob
from PIL import Image
f=[Image.open(p).convert('RGB') for p in sorted(glob.glob(sys.argv[1]+'/*.png'))]
w,h=f[0].size;m=Image.new('RGB',(w,h*6))
for i in range(6):m.paste(f[i*10],(0,h*i))
pal=m.quantize(int(sys.argv[3]),method=Image.Quantize.MEDIANCUT)
q=[i.quantize(palette=pal,dither=Image.Dither.NONE) for i in f]
q[0].save(sys.argv[2],save_all=True,append_images=q[1:],duration=70,loop=0,optimize=False)`,dir,new URL(`emails/${name}.gif`,root).pathname,name==='unpaid'?'72':'128']);await rm(dir,{recursive:true})}
await b.close();
