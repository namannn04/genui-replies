// The gallery engine. gui() registers one kind of question; chat() draws the whole reply for it.
const GUIS=[],gui=g=>GUIS.push(g);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const lakh=n=>n>=1e7?'₹'+(n/1e7).toFixed(2)+' Cr':n>=1e5?'₹'+(n/1e5).toFixed(1)+' L':inr(n);
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),TAU=Math.PI*2;
const ease=t=>1-Math.pow(1-clamp(t),4),smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const hash=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const html=(root,s)=>root.insertAdjacentHTML('beforeend',s);

// A spring: set .to, call .step(dt), read .v
const spring=(v=0,k=170,c=22)=>({v,to:v,s:0,step(dt){for(let i=0;i<2;i++){this.s+=((this.to-this.v)*k-this.s*c)*dt/2;this.v+=this.s*dt/2}return this.v}});

// One animation loop. Each card only runs while it is on screen, and its clock starts when it is first seen.
const live=new Map(),seen=new IntersectionObserver(es=>es.forEach(e=>{const l=live.get(e.target);if(l){l.on=e.isIntersecting;if(l.on)e.target.classList.add('on')}}),{rootMargin:'-60px 0px'});
// With reduced motion a card settles, then stands still until you touch it. Real countdowns keep counting.
function tick(root,f=()=>{}){const l={f,on:false,t:still?60:0,calm:0,clock:/\b(timer|burn|pond|baby|stretch)\b/.test(root.className)};live.set(root,l);if(still)for(const n of['pointerdown','pointermove','click','input'])root.addEventListener(n,e=>{if(n!=='pointermove'||e.buttons)l.calm=0},true);seen.observe(root);f(still?60:0,0)}
// Shaders drop to a lower resolution on slow machines, so motion stays smooth.
let last=0,Q=1,slow=17;
requestAnimationFrame(function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
  slow=lerp(slow,dt*1000,.05);if(slow>24&&Q>.45&&now>2500){Q*=.8;slow=17}
  for(const[r,l]of live){if(!r.isConnected){live.delete(r);seen.unobserve(r)}else if(l.on){if(!still)l.t+=dt;else if((l.calm+=dt)>2&&!l.clock)continue;try{l.f(l.t,dt)}catch(e){live.delete(r);console.error(e)}}}
  requestAnimationFrame(loop)});

// Every card is laid out on a stage 380 wide and scaled to fit.
const W=380;
function stage(root,h){const c=document.createElement('canvas');c.width=W*2;c.height=h*2;root.prepend(c);const x=c.getContext('2d');x.scale(2,2);x.lineCap=x.lineJoin='round';return x}
function drag(root,f){let d=false;const at=(e,k)=>{const b=root.getBoundingClientRect(),s=b.width/W;f((e.clientX-b.x)/s,(e.clientY-b.y)/s,k,e)};
  root.addEventListener('pointerdown',e=>{if(e.target.closest('button,input'))return;d=true;root.setPointerCapture(e.pointerId);at(e,'down')});
  root.addEventListener('pointermove',e=>at(e,d?'move':'hover'));
  for(const n of['pointerup','pointercancel'])root.addEventListener(n,e=>{if(d){d=false;at(e,'up')}})}
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,Math.max(0,Math.min(r,w/2,h/2)))};

// Text that changes only where it differs: old characters roll out, new ones roll in.
function roll(el,s){s=String(s);if(el._s===s)return;const old=el._s||'',up=parseFloat(s.replace(/[^\d.]/g,''))>=parseFloat(old.replace(/[^\d.]/g,''))?1:-1;el._s=s;el.setAttribute('aria-label',s);el.classList.add('roll');
  el.innerHTML=[...s].map(c=>`<i aria-hidden="true">${c===' '?'&nbsp;':esc(c)}</i>`).join('');const now=performance.now(),quick=now-(el._t||0)<360;el._t=now;if(still||!old||quick)return;
  [...s].forEach((c,i)=>{const o=old[old.length-s.length+i];if(o!==c)el.children[i].animate([{transform:`translateY(${up*55}%)`,opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.9,.3,1)'})})}

// One shared WebGL canvas renders every shader, then copies into the card's own canvas.
const GL=(()=>{const c=document.createElement('canvas');c.width=760;c.height=1040;const g=c.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});if(!g)return()=>false;
  const par=g.getExtension('KHR_parallel_shader_compile'),progs=new Map(),tex=new Map(),sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o};
  const init=()=>{progs.clear();tex.clear();g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0)};init();
  // The browser can take the graphics chip away (sleep, too many tabs). Wait for it and start again.
  c.addEventListener('webglcontextlost',e=>e.preventDefault());c.addEventListener('webglcontextrestored',init);
  const HEAD=`precision highp float;uniform vec2 R;uniform float t;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
`;
  return(x,frag,u,w,h,q=1)=>{if(g.isContextLost())return null;q*=Q;const vw=Math.round(w*q),vh=Math.round(h*q);let p=progs.get(frag);
    if(!p){p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,HEAD+frag));g.bindAttribLocation(p,0,'a');g.linkProgram(p);p.u={};progs.set(frag,p)}
    // Big shaders compile in the background; until one is ready the caller gets null and draws nothing.
    if(!p.ok){if(par&&q>0&&!g.getProgramParameter(p,par.COMPLETION_STATUS_KHR))return null;p.ok=1;if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())console.error(g.getProgramInfoLog(p),...g.getAttachedShaders(p).map(o=>g.getShaderInfoLog(o)))}
    g.useProgram(p);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.viewport(0,0,vw,vh);
    for(const k in u={R:[vw,vh],...u}){const v=u[k],l=p.u[k]??=g.getUniformLocation(p,k);
      if(v instanceof HTMLCanvasElement){if(!tex.has(v)){const T=g.createTexture();tex.set(v,T);g.bindTexture(g.TEXTURE_2D,T);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b)}g.bindTexture(g.TEXTURE_2D,tex.get(v));if(v.fresh){v.fresh=false;g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v)}}
      else if(v.length)g['uniform'+v.length+'fv'](l,v);else g.uniform1f(l,v)}
    g.drawArrays(g.TRIANGLES,0,3);x.drawImage(c,1,c.height-vh+1,vw-2,vh-2,0,0,w,h);return true}})();

// The reply: the question, a moment of thinking, one plain sentence that already answers it, then the card opens.
const fit=new ResizeObserver(es=>es.forEach(e=>e.target.firstElementChild.style.scale=e.contentRect.width/W));
function chat(g,i=0,custom,play=false){
  const [q,line,d]=custom||g.qs[i],el=document.createElement('div');el.className='chat';
  el.innerHTML=`<p class="say">${esc(q)}</p><div class="ans"><p class="think"><i></i><span>${esc(g.think)}</span></p><p class="line">${line.split(' ').map((w,k)=>`<span style="--i:${k}">${esc(w)}</span>`).join(' ')}</p></div><div class="card" style="aspect-ratio:380/${g.h};background:${g.bg};color:${g.ink}"><div class="in ${g.id}" style="height:${g.h}px"></div></div>`;
  const box=$('.card',el),root=$('.in',el);fit.observe(box);
  const build=()=>g.draw(root,d,el);
  if(play&&!still){el.dataset.s='wait';el.start=()=>{el.start=null;el.dataset.s='think';setTimeout(()=>{el.dataset.s='open';build()},1150)}}else build();
  return el}
