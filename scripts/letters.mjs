// Saves the 3D email pictures in emails/: a looping GIF, and a JPG for apps such as Outlook that only show a still.
// Both are 704 x 464. Give names to save only those: node scripts/letters.mjs renew untie
// The GIF starts on the finished picture, so its first frame works by itself. Needs Google Chrome, and Python with Pillow.
import {chromium} from 'playwright-core';
import {execFileSync} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const root=new URL('..',import.meta.url),N=44,only=process.argv.slice(2);
// from one state of the picture to another, and back
const JOBS={quarter:[0,3],desk:[0,1],renew:[1,0],secure:[0,1],recap:[1,0],offer:[0,0],webin:[1,1],patch:[2,0],untie:[0,1],paid:[0,0],rings:[.12,1],arch:[0,1],price:[0,1],maint:[0,2],ticket:[0,2],bag:[0,2],early:[0,1],scope:[0,1],kick:[0,2],moved:[0,2],docs:[0,2],award:[0,0],page:[0,2],relay:[0,0]};
const b=await chromium.launch(process.env.GPU==='0'?{channel:'chrome'}:{channel:'chrome',headless:false,ignoreDefaultArgs:['--headless','--disable-gpu'],args:'--headless=new --ignore-gpu-blocklist --disable-gpu-sandbox --use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --ozone-platform=x11 --disable-vulkan-surface'.split(' ')});
const p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});await p.addInitScript(()=>{window.HQ=true});await p.goto(new URL('index.html',root).href);await p.waitForTimeout(1800);await p.evaluate(()=>{document.body.replaceChildren();return document.fonts.ready});
for(const[id,[from,to]]of Object.entries(JOBS)){if(only.length&&!only.includes(id))continue;const dir=await mkdtemp(join(tmpdir(),'let-'));
  const fr=await p.evaluate(async([id,from,to,N])=>{const o=PRO[id],c=document.createElement('canvas');c.width=PW*2;c.height=PH*2;const x=c.getContext('2d');x.scale(2,2);const u={...o.sc.u},T=o.tex?.(o.qs[0][2]);if(T)u.T=T;const s3=solid(document.createElement('div'),{...o.sc,u,x,w:PW,h:PH}),out=[];
    for(let i=0;i<N;i++){const t=(1.9+i/N*4)%4,k=t<.5?0:t<1.7?smooth((t-.5)/1.2):t<3.2?1:1-smooth((t-3.2)/.8);o.move(u,t,lerp(from,to,k),s3);for(let q=0;q<200&&!s3.draw(t,.09);q++)await new Promise(r=>setTimeout(r,40));out.push(c.toDataURL().split(',')[1])}return out},[id,from,to,N]);
  await Promise.all(fr.map((f,i)=>writeFile(join(dir,String(i).padStart(3,'0')+'.png'),Buffer.from(f,'base64'))));
  execFileSync('python3',['-I','-c',`
import sys,glob
from PIL import Image
f=[Image.open(p).convert('RGB') for p in sorted(glob.glob(sys.argv[1]+'/*.png'))]
f[0].save(sys.argv[2]+'.jpg',quality=88,optimize=True,progressive=True)
w,h=f[0].size;k=f[::7];m=Image.new('RGB',(w,h*len(k)))
for i,a in enumerate(k):m.paste(a,(0,h*i))
# small bright parts would lose their colour in a shared palette, so they count extra
import colorsys
hue={}
for a in k:
  for c in a.resize((w//4,h//4)).getdata():
    if max(c)-min(c)>85:hue.setdefault(int(colorsys.rgb_to_hsv(*[v/255 for v in c])[0]*12),[]).append(c)
s=[]
for v in hue.values():
  if len(v)>60:s+=(v*(6000//len(v)+1))[:6000]
if s:
  s=(s*(w*h//len(s)//2+1))[:w*h*2];e=Image.new('RGB',(w,h*len(k)+len(s)//w));e.paste(m,(0,0));t=Image.new('RGB',(w,len(s)//w));t.putdata(s[:w*(len(s)//w)]);e.paste(t,(0,h*len(k)));m=e
pal=m.quantize(160,method=Image.Quantize.MEDIANCUT)
q=[i.quantize(palette=pal,dither=Image.Dither.NONE) for i in f]
q[0].save(sys.argv[2]+'.gif',save_all=True,append_images=q[1:],duration=90,loop=0,optimize=False)`,dir,new URL(`emails/${id}`,root).pathname]);await rm(dir,{recursive:true})}
await b.close();
