{
const by=id=>GUIS.find(g=>g.id===id);
// The logic: read the kind of question, not the exact words. First match wins, so narrow kinds come first.
const ORDER=['popup','parcel','gift','split','stretch','meds','run','room','cook','power','wash','chord','stars','plane','abm','unpaid','onboard','nurture','plg','after','near','save','sched','water','bulk','hold','party','taste','tall','time','tone','inv','rcpt','clause','sign','deck','xls','zones','meet','who','gantt','bars','say','breathe','timer','pass','lamp','trip','inside','orb','stack','cross','day','cab','globe','tiles','sleep','sky','drum'];
function route(q){for(const id of ORDER){const g=by(id);if(g.cue.test(q))return g}}
function answer(q){
  for(const g of GUIS){const own=g.qs.find(x=>x[0].toLowerCase()===q.toLowerCase());if(own)return{g,c:own}}
  const g=route(q);if(!g)return;const p=g.parse?.(q);return p?{g,c:[q,...p]}:{g,c:[q,...g.qs[0].slice(1)],sample:true}}

// Eight groups in two sets: what the assistant does, and where in your day it helps. The dock moves between them.
const WORLDS=[
  {id:'answers',n:'Answers',c:'#8fc7ff',h:'Answers you can play with',p:'The things you’d ask any chatbot. You get something to move, not a paragraph to read.',g:['tall','save','globe','time','cross','sky','inside','tiles','cab','stack'],
   i:'<rect x="6" y="20" width="6" height="14" rx="2"/><rect x="15" y="13" width="6" height="21" rx="2"/><rect x="24" y="7" width="6" height="27" rx="2"/>'},
  {id:'actions',n:'Actions',c:'#ffcf4d',h:'It does the work for you',p:'Reminders, repeating jobs, chains that start by themselves, and one job on hundreds of things.',g:['after','bulk','sched','near','parcel','trip','day','timer','pass'],
   i:'<rect x="6" y="9" width="6" height="25" rx="2"/><rect x="17" y="9" width="6" height="25" rx="2"/><rect x="28" y="9" width="6" height="25" rx="2"/>'},
  {id:'asks',n:'Asks back',c:'#ffab8f',h:'When it needs to ask you something',p:'Half a question is fine. It asks for the rest with something you can touch.',g:['party','hold','gift','taste','drum'],
   i:'<path d="M5 12q0-6 6-6h18q6 0 6 6v10q0 6-6 6H17l-8 7v-7.500q-4-1-4-5.500z"/><circle class="k" cx="13" cy="17" r="2.600"/><circle class="k" cx="20" cy="17" r="2.600"/><circle class="k" cx="27" cy="17" r="2.600"/>'},
  {id:'emails',n:'Emails',c:'#86dcae',h:'Emails that move',p:'Campaigns, payment reminders, welcomes and follow-ups, each with its own illustration.',g:['unpaid','abm','plg','onboard','nurture'],
   i:'<rect x="4" y="10" width="32" height="23" rx="4"/><path class="k fl" d="M6 12l14 11 14-11"/>'},
  {id:'work',n:'Work',c:'#c9b8ff',h:'The office part of the day',p:'Invoices, contracts, sheets, plans and the people you work with.',g:['inv','clause','bars','rcpt','xls','deck','zones','who','tone','meet','gantt','sign'],
   i:'<path d="M9 4h15l8 8v20q0 4-4 4H9q-4 0-4-4V8q0-4 4-4z"/><path class="k" d="M12 17h15M12 23h15M12 29h8"/>'},
  {id:'health',n:'Health',c:'#ff9dbd',h:'Looking after yourself',p:'Water, sleep, tablets, a run, and a stretch for the back that hurts from sitting.',g:['stretch','water','run','meds','sleep','breathe'],
   i:'<path class="ht" d="M20 35Q3 24 4 14 6 5 13 5q5 0 7 5 2-5 7-5 7 0 9 9 1 10-16 21z"/>'},
  {id:'home',n:'Home',c:'#ffc18a',h:'Around the house',p:'Dinner, laundry, the electricity bill, and whether that sofa will ever fit.',g:['wash','cook','power','room','lamp'],
   i:'<path d="M3 20L20 5l17 15h-5v15H8V20z"/><rect class="dr" x="16" y="23" width="8" height="12" rx="1"/>'},
  {id:'free',n:'Free time',c:'#9fe07a',h:'After six in the evening',p:'Music, stars, paper planes, and the people you spend it with.',g:['popup','stars','plane','split','chord','orb','say'],
   i:'<path class="pz" d="M4 21L37 5 26 35l-7-10z"/><path class="k" d="M19 25L35 7"/>'}];
const ALL=WORLDS.flatMap(w=>w.g);

// Hero: every card, on a wall that keeps moving.
const COLS=[['wash','inv','plg','stars','clause','hold','sleep','bars','near','popup','abm','meds','drum','sky','plane'],['rcpt','stretch','after','tiles','unpaid','room','tall','lamp','sign','water','zones','globe','gift','deck','cross'],['timer','onboard','cook','xls','party','trip','bulk','power','meet','run','inside','tone','time','cab','stack'],['parcel','save','split','gantt','taste','orb','nurture','who','sched','chord','day','breathe','say','pass']];
$('#tilt').innerHTML=COLS.map((c,i)=>`<div style="--d:${[158,182,168,150][i]}s;--r:${i%2?'reverse':'normal'}">${[...c,...c].map(id=>`<img src="posters/${id}.webp" data-id="${id}" width="380" height="${by(id).h}" alt="" decoding="async">`).join('')}</div>`).join('');
$('#tilt').onclick=e=>e.target.dataset.id&&open(by(e.target.dataset.id));
const tilt=$('#tilt');new IntersectionObserver(e=>tilt.classList.toggle('off',!e[0].isIntersecting)).observe(tilt);
$('#try').innerHTML=[['cook',0],['unpaid',0],['stretch',0]].map(([id,i])=>`<button data-id="${id}">${esc(by(id).qs[i][0])}</button>`).join('');$('#try').onclick=e=>e.target.dataset.id&&open(by(e.target.dataset.id));

// Gallery: tiles with the live card. A few are double width so every row comes out full.
const tile=id=>{const g=by(id),a=document.createElement('article');a.style.setProperty('--amb',g.amb);a.innerHTML=`<div class="tx"><h3>${esc(g.qs[0][0])}</h3><p>${esc(g.qs[0][1])}</p></div><div class="live" inert></div><button class="tap" aria-label="Open: ${esc(g.qs[0][0])}"></button>`;$('.live',a).append(chat(g,0));$('.tap',a).onclick=()=>open(g);return a};
const grid=$('#grid'),gal=$('#gallery'),dock=$('#dock');let at=-1,tiles=[];
const lay=()=>{const n=tiles.length,w=innerWidth,c=w>1060?3:w>660?2:1;let wide=c===1?0:(c-n%c)%c;if(c===3&&n>=10)wide+=3;const every=wide?Math.floor(n/wide):n;tiles.forEach((t,i)=>t.classList.toggle('wide',wide>0&&i%every===0&&i/every<wide))};
const icon=w=>`<i style="--c:${w.c}"><svg viewBox="0 0 40 40">${w.i}</svg></i>`;
// Tiles are built fresh each time, so every card plays from its start.
function world(k,to){if(k!==at){const w=WORLDS[k],n=WORLDS[(k+1)%WORLDS.length],swap=()=>{tiles=w.g.map(tile);lay();grid.replaceChildren(...tiles);gal.style.setProperty('--w',w.c);gal.dataset.w=w.id;$('#wh').textContent=w.h;$('#wp').textContent=w.p;$('#art').hidden=w.id!=='emails';const x=$('#next');x.style.setProperty('--w',n.c);$('b',x).textContent=n.h;$('i',x)?.remove();x.insertAdjacentHTML('beforeend',icon(n));x.onclick=()=>world((k+1)%WORLDS.length,true);if(to)gal.scrollIntoView({behavior:'instant'})};
    $$('button',dock).forEach((b,i)=>b.setAttribute('aria-pressed',i===k));document.documentElement.dataset.dir=k>at?'f':'b';const first=at<0;at=k;blob();if(!first&&document.startViewTransition&&!still)document.startViewTransition(swap);else swap()}else if(to)gal.scrollIntoView({behavior:still?'auto':'smooth'});
  if(to)try{history.replaceState(history.state,'','#'+WORLDS[k].id)}catch{}}
dock.insertAdjacentHTML('beforeend',WORLDS.map((w,k)=>`${k===4?'<s></s>':''}<button data-w="${w.id}" style="--c:${w.c}">${icon(w)}<span>${w.n}</span></button>`).join(''));
const blob=()=>{const b=$$('button',dock)[at],s=$('u',dock);if(!b)return;if(dock.scrollWidth>dock.clientWidth+2)dock.scrollTo({left:b.offsetLeft-dock.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});s.style.left=b.offsetLeft+'px';s.style.width=b.offsetWidth+'px';s.style.background=WORLDS[at].c};
$$('button',dock).forEach((b,i)=>b.onclick=()=>world(i,true));new ResizeObserver(blob).observe(dock);
// Icons grow as the pointer comes near.
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!still){dock.onpointermove=e=>$$('button>i',dock).forEach(i=>{const r=i.parentElement.getBoundingClientRect(),d=Math.abs(e.clientX-r.x-28);i.style.scale=1+.42*Math.exp(-d*d/4200)});dock.onpointerleave=()=>$$('button>i',dock).forEach(i=>i.style.scale='')}
let lw=0;new ResizeObserver(()=>{if(innerWidth!==lw){lw=innerWidth;lay()}}).observe(document.body);
$('#art .arts').innerHTML=WORLDS[3].g.map(id=>`<figure><img src="emails/${id}.gif" width="704" height="428" loading="lazy" alt="${esc(by(id).type)}"><figcaption><b>${esc(by(id).type)}</b><a href="emails/${id}.gif" download>Download GIF</a></figcaption></figure>`).join('');
{const h=location.hash.slice(1),k=WORLDS.findIndex(w=>w.id===h),j=WORLDS.findIndex(w=>w.g.includes(h));world(k>=0?k:Math.max(0,j),k>=0)}
addEventListener('hashchange',()=>{const k=WORLDS.findIndex(w=>w.id===location.hash.slice(1));if(k>=0)world(k,true)});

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
