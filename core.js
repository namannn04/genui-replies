// The gallery engine. gui() registers one question type; chat() draws it inside a chat box.
const GUIS=[],gui=g=>GUIS.push(g);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),TAU=Math.PI*2;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((x,i)=>Math.round(lerp(x,b[i],t)))})`};

// One animation loop. Each GUI only runs while it is on screen.
const live=new Map(),seen=new IntersectionObserver(es=>es.forEach(e=>{const l=live.get(e.target);if(l)l.on=e.isIntersecting}),{rootMargin:'80px'});
function tick(root,f){live.set(root,{f,on:true,t:0});seen.observe(root);f(0,0)}
let last=0;
requestAnimationFrame(function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
  for(const[r,l]of live){if(!r.isConnected){live.delete(r);seen.unobserve(r)}else if(l.on){l.t+=dt;l.f(l.t,dt)}}
  requestAnimationFrame(loop)});

// Every GUI draws on a 360 x 520 stage, whatever size it is shown at.
const W=360,H=520;
function stage(root){const c=document.createElement('canvas');c.width=W*2;c.height=H*2;root.prepend(c);const x=c.getContext('2d');x.scale(2,2);x.lineCap=x.lineJoin='round';return x}
const html=(root,s)=>root.insertAdjacentHTML('beforeend',s);
function drag(root,f){const at=(e,k)=>{const b=root.getBoundingClientRect();f((e.clientX-b.x)/b.width*W,(e.clientY-b.y)/b.height*H,k,e)};let d=false;
  root.addEventListener('pointerdown',e=>{if(e.target.closest('button,input,[role=button]'))return;d=true;root.setPointerCapture(e.pointerId);at(e,'down')});
  root.addEventListener('pointermove',e=>d&&at(e,'move'));for(const n of['pointerup','pointercancel'])root.addEventListener(n,e=>{if(d){d=false;at(e,'up')}})}
const range=(label,min,max,step,v)=>`<input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${v}">`;

function chat(g,i=0,custom){
  const [q,d]=custom||g.qs[i],el=document.createElement('div');el.className='chat';
  el.innerHTML=`<div class="bar"><span class="orb"></span><b>Assistant</b></div><p class="say">${esc(q)}</p><div class="gui" style="--g:${g.bg};--k:${g.ink}"></div><div class="type" aria-hidden="true"><span>Ask anything</span><i></i></div>`;
  g.draw($('.gui',el),d);return el;
}
