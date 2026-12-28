{
const by=id=>GUIS.find(g=>g.id===id);
// The logic: read the kind of question, not the exact words. First match wins, so narrow kinds come first.
const ORDER=['tone','inv','rcpt','clause','sign','deck','xls','zones','meet','who','gantt','bars','say','breathe','timer','pass','lamp','trip','inside','orb','stack','cross','day','cab','globe','tiles','sleep','sky','drum'];
function route(q){for(const id of ORDER){const g=by(id);if(g.cue.test(q))return g}}
function answer(q){
  for(const g of GUIS){const own=g.qs.find(x=>x[0].toLowerCase()===q.toLowerCase());if(own)return{g,c:own}}
  const g=route(q);if(!g)return;const p=g.parse?.(q);return p?{g,c:[q,...p]}:{g,c:[q,...g.qs[0].slice(1)],sample:true}}

// The reel: the last answer on the left, the current one in the middle, the next question on the right.
const reel=$('#reel'),note=$('#note'),box=$('#q'),hero=$('header');
const SHOW=[['inv',0],['globe',0],['bars',0],['rcpt',0],['lamp',0],['deck',0],['sky',0],['clause',0],['trip',0],['zones',0],['xls',0],['cab',0],['who',0],['tone',0]];
let n=0,prev,cur,next,timer,auto=true,visible=true;
const make=(g,c)=>{const el=chat(g,0,c,true);el.g=g;el.inert=true;return el};
const queue=()=>{const[id,i]=SHOW[n++%SHOW.length],g=by(id);next=make(g,g.qs[i]);next.dataset.p=2;reel.append(next);requestAnimationFrame(()=>requestAnimationFrame(()=>next&&next.dataset.p==2&&(next.dataset.p=1)))};
function advance(spec,sample){
  clearTimeout(timer);if(spec&&next){next.remove();next=null}
  if(!next){next=make(spec.g,spec.c);next.dataset.p=1;reel.append(next);next.offsetWidth}
  const gone=prev;if(gone){gone.dataset.p=-2;setTimeout(()=>gone.remove(),700)}
  if(cur){prev=cur;prev.dataset.p=-1;prev.inert=true}else prev=null;
  cur=next;cur.dataset.p=0;cur.inert=false;next=null;
  hero.style.setProperty('--amb',cur.g.amb);
  note.innerHTML=`Kind of question: <b>${esc(cur.g.type)}</b>${sample?'<span>The card fits your question. What’s inside it is sample content.</span>':''}`;
  if(auto)box.placeholder=$('.say',cur).textContent;
  setTimeout(()=>cur.start?.(),spec?250:500);queue();
  if(auto&&!still)timer=setTimeout(function go(){if(!auto)return;if(!visible||document.hidden)return timer=setTimeout(go,1500);advance()},10500)}
const hold=()=>{auto=false;clearTimeout(timer)};
new IntersectionObserver(e=>visible=e[0].isIntersecting,{threshold:.35}).observe(reel);
reel.addEventListener('pointerdown',hold);box.addEventListener('focus',hold);
$('#ask').onsubmit=e=>{e.preventDefault();const q=box.value.trim()||box.placeholder,a=answer(q);hold();
  if(a)advance(a,a.sample);else note.innerHTML='<span>This demo doesn’t recognise that kind of question yet. In the real assistant, the AI model decides. Try “Make an invoice for Nova Foods”</span>'};
$('#skip').onclick=()=>{hold();box.value='';box.placeholder=$('.say',next).textContent;advance()};
{const g=by(SHOW[SHOW.length-1][0]);prev=chat(g,0);prev.g=g;prev.inert=true;prev.dataset.p=-1;reel.append(prev);const p=prev;prev=null;cur=p;queue();advance()}

// The walls, one for work and one for the rest: columns that stay balanced, because every card has its own height.
const WALLS={work:['inv','bars','clause','rcpt','xls','zones','deck','meet','who','tone','gantt','sign'],life:['globe','cross','timer','trip','sleep','inside','sky','tiles','cab','lamp','pass','orb','day','drum','breathe','stack','say']};
for(const key in WALLS){const wall=$(`#${key} .wall`),tiles=WALLS[key].map(id=>{const g=by(id),a=document.createElement('article');a.id=id;
  a.innerHTML=`<h3>${esc(g.type)}</h3><p>${esc(g.when)}</p><div class="slot"></div><p class="hint">${esc(g.hint)}</p><div class="qs">${g.qs.map((q,i)=>`<button aria-pressed="${!i}">${esc(q[0])}</button>`).join('')}</div>`;
  const s=$('.slot',a);s.append(chat(g,0));
  $$('.qs button',a).forEach((b,i)=>b.onclick=()=>{$$('.qs button',a).forEach(x=>x.setAttribute('aria-pressed',x===b));s.style.minHeight=s.offsetHeight+'px';const c=chat(g,i,null,true);s.replaceChildren(c);c.start?.()});
  a.h=g.h+270;return a});
let cols=0;const lay=()=>{const w=wall.clientWidth,c=w>1080?3:w>680?2:1;if(c===cols)return;cols=c;const C=[...Array(c)].map(()=>{const d=document.createElement('div');d.h=0;return d});for(const t of tiles){const d=C.reduce((a,b)=>b.h<a.h-60?b:a);d.append(t);d.h+=t.h}wall.replaceChildren(...C)};
lay();new ResizeObserver(lay).observe(wall)}
}
