{
const by=id=>GUIS.find(g=>g.id===id);
// The logic: read the kind of question, not the exact words. First match wins, so narrow kinds come first.
const ORDER=['tone','inv','rcpt','clause','sign','deck','xls','zones','meet','who','gantt','bars','say','breathe','timer','pass','lamp','trip','inside','orb','stack','cross','day','cab','globe','tiles','sleep','sky','drum'];
function route(q){for(const id of ORDER){const g=by(id);if(g.cue.test(q))return g}}
function answer(q){
  for(const g of GUIS){const own=g.qs.find(x=>x[0].toLowerCase()===q.toLowerCase());if(own)return{g,c:own}}
  const g=route(q);if(!g)return;const p=g.parse?.(q);return p?{g,c:[q,...p]}:{g,c:[q,...g.qs[0].slice(1)],sample:true}}

// The order of the gallery, and the groups you can filter by.
const ALL=['inv','trip','clause','bars','globe','rcpt','lamp','xls','deck','sky','zones','who','inside','tone','pass','meet','sleep','gantt','cab','sign','timer','cross','orb','day','tiles','stack','drum','breathe','say'];
const SETS=[['All',ALL],['At work',ALL.filter(i=>by(i).work)],['Money',['inv','rcpt','xls','bars','tiles','cross']],['Documents',['clause','sign','deck']],['People',['tone','who','meet','stack','say']],['Time',['gantt','zones','day','timer']],['Going places',['globe','trip','cab','pass','sky']],['Home and you',['lamp','sleep','inside','orb','drum','breathe']]];

// Hero: every card, on a wall that keeps moving.
const COLS=[['sky','inv','drum','clause','sleep','bars','stack'],['rcpt','globe','tiles','deck','lamp','sign','cross','zones'],['timer','xls','trip','meet','inside','tone','cab'],['pass','gantt','orb','who','day','breathe','say']];
$('#tilt').innerHTML=COLS.map((c,i)=>`<div style="--d:${[74,92,80,70][i]}s;--r:${i%2?'reverse':'normal'}">${[...c,...c].map(id=>`<img src="posters/${id}.webp" data-id="${id}" width="380" height="${by(id).h}" alt="" decoding="async">`).join('')}</div>`).join('');
$('#tilt').onclick=e=>e.target.dataset.id&&open(by(e.target.dataset.id));
const tilt=$('#tilt');new IntersectionObserver(e=>tilt.classList.toggle('off',!e[0].isIntersecting)).observe(tilt);
$('#try').innerHTML=[['rcpt',0],['clause',0],['globe',0]].map(([id,i])=>`<button data-id="${id}">${esc(by(id).qs[i][0])}</button>`).join('');$('#try').onclick=e=>e.target.dataset.id&&open(by(e.target.dataset.id));

// Gallery: tiles with the live card. A few are double width so every row comes out full.
const tile=id=>{const g=by(id),a=document.createElement('article');a.style.setProperty('--amb',g.amb);a.innerHTML=`<div class="tx"><h3>${esc(g.qs[0][0])}</h3><p>${esc(g.qs[0][1])}</p></div><div class="live" inert></div><button class="tap" aria-label="Open: ${esc(g.qs[0][0])}"></button>`;$('.live',a).append(chat(g,0));$('.tap',a).onclick=()=>open(g);return a};
const T=Object.fromEntries(ALL.map(id=>[id,tile(id)])),grid=$('#grid');let set=0;
const lay=()=>{const ids=SETS[set][1],n=ids.length,w=innerWidth,c=w>1060?3:w>660?2:1;let wide=c===1?0:(c-n%c)%c;if(c===3&&n>12)wide+=3;const every=wide>1?Math.floor(n/wide):n;
  ids.forEach((id,i)=>T[id].classList.toggle('wide',wide>0&&i%every===0&&i/every<wide));grid.replaceChildren(...ids.map(id=>T[id]))};
$('#chips').innerHTML=SETS.map((s,i)=>`<button aria-pressed="${!i}">${s[0]}<i>${s[1].length}</i></button>`).join('');
$$('#chips button').forEach((b,i)=>b.onclick=()=>{set=i;$$('#chips button').forEach(o=>o.setAttribute('aria-pressed',o===b));const go=()=>lay();if(document.startViewTransition&&!still)document.startViewTransition(go);else go()});
let lw=0;const size=new ResizeObserver(()=>{if(innerWidth!==lw){lw=innerWidth;lay()}});size.observe(document.body);lay();

// How a reply arrives: the same chat, held at four moments.
const G=by('lamp');$('#steps').append(...[['wait','You ask','In your own words.'],['think','It says what it’s doing','So the wait never feels empty.'],['line','It answers in one sentence','You could stop reading here.'],['','Then the interface opens','One thing to look at, one thing to touch.']].map(([s,h,p])=>{const d=document.createElement('div'),c=chat(G,0);if(s)c.dataset.s=s;d.innerHTML=`<div class="fr4"></div><h3>${h}</h3><p>${p}</p>`;$('.fr4',d).append(c);if(s)$('.fr4',d).inert=true;return d}));

// The player: a phone you can keep chatting in.
const dlg=$('#player'),thread=$('#thread'),box=$('.phone input',dlg);let cur;
const down=()=>thread.scrollTo({top:thread.scrollHeight,behavior:still?'auto':'smooth'});
const fill=g=>{cur=g;dlg.style.setProperty('--amb',g.amb);$('.kind',dlg).textContent=g.type;$('.hint2',dlg).textContent=g.hint+'.';
  $('.ql',dlg).innerHTML=g.qs.map(q=>`<button>${esc(q[0])}</button>`).join('');$$('.ql button',dlg).forEach((b,i)=>b.onclick=()=>say(g,g.qs[i]));
  const k=ALL.indexOf(g.id),N=ALL.length;[['.pv',-1],['.nx2',1]].forEach(([s,d])=>{const o=by(ALL[(k+d+N)%N]),b=$(s,dlg);$('span',b).textContent=o.type;b.onclick=()=>show(o)});try{history.replaceState(history.state,'','#'+g.id)}catch{}};
const say=(g,c,sample)=>{if(g!==cur)fill(g);$$('.ql button',dlg).forEach(b=>b.setAttribute('aria-pressed',b.textContent===c[0]));const el=chat(g,0,c,true);thread.append(el);while(thread.children.length>4)thread.firstChild.remove();
  if(sample)html(el,'<p class="smp">The interface fits your question. What’s inside it is sample content.</p>');setTimeout(()=>el.start?.(),350);requestAnimationFrame(down);setTimeout(down,1700)};
const show=(g,c,s)=>{thread.replaceChildren();cur=null;say(g,c||g.qs[0],s)};
function open(g,c,s){if(!dlg.open){try{history.pushState({p:1},'','#'+g.id)}catch{}dlg.showModal();document.documentElement.classList.add('lock')}show(g,c,s)}
const shut=()=>{if(!dlg.open)return;dlg.close()};
dlg.addEventListener('close',()=>{if(dlg.open)return;thread.replaceChildren();window.speechSynthesis?.cancel();document.documentElement.classList.remove('lock');try{history.replaceState(null,'',location.pathname+location.search)}catch{}});
$('.x',dlg).onclick=shut;addEventListener('popstate',shut);
dlg.addEventListener('keydown',e=>{if(e.target.matches('input'))return;if(e.key==='ArrowRight')$('.nx2',dlg).click();if(e.key==='ArrowLeft')$('.pv',dlg).click()});
const ask=(q,inside)=>{const a=answer(q);if(a)return inside?say(a.g,a.c,a.sample):open(a.g,a.c,a.sample);if(!inside)open(by('drum'));
  const el=document.createElement('div');el.className='chat';el.innerHTML=`<p class="say">${esc(q)}</p><p class="none">This demo doesn’t know that kind of question yet. In the real assistant, the AI model decides. Try one of these:</p><div class="alt">${['inv','zones','drum'].map(i=>`<button data-id="${i}">${esc(by(i).qs[0][0])}</button>`).join('')}</div>`;$('.alt',el).onclick=e=>{const g=by(e.target.dataset.id);if(g)say(g,g.qs[0])};inside?thread.append(el):thread.replaceChildren(el);requestAnimationFrame(down)};
$('#ask').onsubmit=e=>{e.preventDefault();const i=$('#q');ask(i.value.trim()||i.placeholder);i.value=''};
$('.phone form',dlg).onsubmit=e=>{e.preventDefault();const q=box.value.trim();if(q){ask(q,true);box.value=''}};
$('#any').onclick=()=>open(by(ALL[Math.floor(Math.random()*ALL.length)]));
{const g=by(location.hash.slice(1));if(g)open(g)}
}
