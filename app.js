{
const by=id=>GUIS.find(g=>g.id===id);
// The logic: read the kind of question, not the exact words. First match wins, so narrow kinds come first.
const ORDER=['price','maint','ticket','bag','early','scope','kick','moved','docs','award','page','relay','quarter','desk','renew','secure','recap','offer','webin','patch','untie','paid','rings','arch','hole','tide','air','pond','volt','eyes','xray','deep','wifi','loud','quake','full','sands','hair','kite','funnel','poll','carrom','bday','cover','inbox','wear','tie','scam','worth','race','metro','charge','sorry','digest','refer','egg','cake','ripe','mug','cube','chess','odds','beat','gold','vault','tooth','heart','dna','flat','paint','runway','stock','snow','seat','film','cric','photo','launch','invite','survey','winback','dome','cans','wait','wake','hire','server','bug','posts','thali','blood','burn','streak','lift','chore','leak','bins','diya','baby','tale','dog','leaf','quiz','exam','choc','moon','gram','cafe','algebra','train','pack','fuel','park','fare','papers','pig','drop','tug','cart','emi','tax','subs','port','cash','popup','parcel','gift','split','stretch','meds','run','room','cook','power','wash','chord','stars','plane','abm','unpaid','onboard','nurture','plg','after','near','save','sched','water','bulk','hold','party','taste','tall','time','tone','inv','rcpt','clause','sign','deck','xls','zones','meet','who','gantt','bars','say','breathe','timer','pass','lamp','trip','inside','orb','stack','cross','day','cab','globe','tiles','sleep','sky','drum'];
function route(q){for(const id of ORDER){const g=by(id);if(g.cue.test(q))return g}}
function answer(q){
  for(const g of GUIS){const own=g.qs.find(x=>x[0].toLowerCase()===q.toLowerCase());if(own)return{g,c:own}}
  const g=route(q);if(!g)return;const p=g.parse?.(q);return p?{g,c:[q,...p]}:{g,c:[q,...g.qs[0].slice(1)],sample:true}}

// Nine groups in two sets: what the assistant does, and where in your day it helps. Each group has smaller parts to filter by.
const WORLDS=[
  {id:'answers',n:'Answers',c:'#8fc7ff',h:'Answers you can play with',p:'The things you’d ask any chatbot. You get something to move, not a paragraph to read.',s:[['Big questions',['hole','deep','quake','race','dna','loud']],['The world',['tall','time','sky','inside','stars','globe','stack']],['Learning',['quiz','moon','choc','algebra','exam','gram','cafe','say','chord']]],
   i:'<rect x="6" y="20" width="6" height="14" rx="2"/><rect x="15" y="13" width="6" height="21" rx="2"/><rect x="24" y="7" width="6" height="27" rx="2"/>'},
  {id:'actions',n:'Actions',c:'#ffcf4d',h:'It does the work for you',p:'Reminders, repeating jobs, chains that start by themselves, and a question back when it needs one.',s:[['By itself',['after','sched','dome','near','bulk','wait']],['Right now',['inbox','cans','timer','wake','sands','day','lamp']],['Asks you first',['party','poll','hold','gift','taste','drum']]],
   i:'<rect x="6" y="9" width="6" height="25" rx="2"/><rect x="17" y="9" width="6" height="25" rx="2"/><rect x="28" y="9" width="6" height="25" rx="2"/>'},
  {id:'emails',n:'Emails',c:'#86dcae',h:'Emails that move',p:'Investor results, proposals, renewals and welcomes. Each has its own company, and a picture that carries the message.',s:[['Clients',['untie','desk','scope','price','renew','kick','docs','paid','arch','rings']],['Company',['quarter','relay','award','recap','offer','page','moved']],['Product',['patch','early','ticket','maint','secure','webin','bag']],['Keeping customers',['unpaid','plg','winback','sorry']],['Welcome and follow up',['onboard','nurture','survey','refer']],['Big news',['launch','digest','invite','abm']]],
   i:'<rect x="4" y="10" width="32" height="23" rx="4"/><path class="k fl" d="M6 12l14 11 14-11"/>'},
  {id:'work',n:'Work',c:'#c9b8ff',h:'The office part of the day',p:'Invoices, contracts, sheets, plans and the people you work with.',cut:true,s:[['Paperwork',['inv','clause','rcpt','sign','xls']],['People',['who','hire','tone','meet','zones']],['Projects',['posts','gantt','server','deck','bug']],['The business',['runway','charge','funnel','bars','stock']]],
   i:'<path d="M9 4h15l8 8v20q0 4-4 4H9q-4 0-4-4V8q0-4 4-4z"/><path class="k" d="M12 17h15M12 23h15M12 29h8"/>'},
  {id:'money',n:'Money',c:'#ffb38a',h:'Where the money goes',p:'Loans, tax, savings and shopping, before you spend it and after.',s:[['Your money',['port','gold','pig','subs','tax','tiles','save']],['Big decisions',['worth','emi','cross','cash','split']],['Shopping',['tug','drop','cart','parcel']]],
   i:'<ellipse cx="20" cy="30" rx="14" ry="5.500"/><path d="M6 22.500v7.500M34 22.500v7.500"/><ellipse cx="20" cy="22" rx="14" ry="5.500"/><path class="k" d="M6 23.500q0 5.500 14 5.500t14-5.500"/><g class="cn"><ellipse cx="20" cy="12" rx="14" ry="5.500"/><path class="k" d="M13 12h14"/></g>'},
  {id:'health',n:'Health',c:'#ff9dbd',h:'Looking after yourself',p:'Water, sleep, tablets, a run, and a stretch for the back that hurts from sitting.',s:[['Moving',['stretch','heart','run','lift','streak']],['Every day',['tooth','water','thali','meds','sleep']],['When you’re worried',['xray','pond','eyes','blood','breathe','burn']]],
   i:'<path class="ht" d="M20 35Q3 24 4 14 6 5 13 5q5 0 7 5 2-5 7-5 7 0 9 9 1 10-16 21z"/>'},
  {id:'home',n:'Home',c:'#ffd76a',h:'Around the house',p:'Dinner, laundry, the electricity bill, and whether that sofa will ever fit.',s:[['The kitchen',['cake','cook','egg','ripe','mug']],['The house',['paint','flat','chore','wash','leak','room']],['Bills and safety',['power','vault','scam','cover','bins']],['Gadgets',['wifi','volt','full']],['Family',['baby','tale','dog','leaf','diya']]],
   i:'<path d="M3 20L20 5l17 15h-5v15H8V20z"/><rect class="dr" x="16" y="23" width="8" height="12" rx="1"/>'},
  {id:'travel',n:'Travel',c:'#7fdcd6',h:'On the way there',p:'Bags, tickets, trains, and whether you’ll make it on time.',s:[['Getting there',['train','metro','fuel','cab','park']],['Outside',['tide','air','kite','snow']],['Before you go',['pack','seat','fare','papers','trip','pass']]],
   i:'<path d="M9 13h22q5 0 5 5v12q0 5-5 5H9q-5 0-5-5V18q0-5 5-5z"/><path class="hd" d="M14 13V9q0-3 3-3h6q3 0 3 3v4" style="fill:none;stroke:currentColor;stroke-width:3.500"/><path class="k" d="M12 14v20M28 14v20"/>'},
  {id:'free',n:'Free time',c:'#9fe07a',h:'After six in the evening',p:'Music, games, paper planes, and the people you spend it with.',s:[['Tonight',['film','cric','orb']],['Games',['carrom','chess','cube','odds']],['Getting ready',['wear','hair','tie','bday']],['Make something',['beat','photo','popup','plane']]],
   i:'<path class="pz" d="M4 21L37 5 26 35l-7-10z"/><path class="k" d="M19 25L35 7"/>'}];
WORLDS.forEach(w=>w.g=w.s.flatMap(p=>p[1]));const ALL=WORLDS.flatMap(w=>w.g);

// Hero: sixty cards from every group, on a wall that keeps moving.
const PICK=[...Array(ALL.length)].map((_,i)=>ALL[i*23%ALL.length]).filter((id,i,a)=>a.indexOf(id)===i).slice(0,60),COLS=[0,1,2,3].map(c=>PICK.filter((_,i)=>i%4===c));
$('#tilt').innerHTML=COLS.map((c,i)=>`<div style="--d:${[158,182,168,150][i]}s;--r:${i%2?'reverse':'normal'}">${[...c,...c].map(id=>`<img src="posters/${id}.webp" data-id="${id}" width="380" height="${by(id).h}" alt="" decoding="async">`).join('')}</div>`).join('');
$('#tilt').onclick=e=>e.target.dataset.id&&open(by(e.target.dataset.id));
const tilt=$('#tilt');new IntersectionObserver(e=>tilt.classList.toggle('off',!e[0].isIntersecting)).observe(tilt);
$('#try').innerHTML=[['cook',0],['unpaid',0],['stretch',0]].map(([id,i])=>`<button data-id="${id}">${esc(by(id).qs[i][0])}</button>`).join('');$('#try').onclick=e=>e.target.dataset.id&&open(by(e.target.dataset.id));

// Gallery: tiles with the live card. A few are double width so every row comes out full.
const tile=id=>{const g=by(id),a=document.createElement('article');a.style.setProperty('--amb',g.amb);a.innerHTML=`<div class="tx"><h3>${esc(g.qs[0][0])}</h3><p>${esc(g.qs[0][1])}</p></div><div class="live" inert></div><button class="tap" aria-label="Open: ${esc(g.qs[0][0])}"></button>`;$('.live',a).append(chat(g,0));$('.tap',a).onclick=()=>open(g);return a};
const grid=$('#grid'),gal=$('#gallery'),dock=$('#dock');let at=-1,tiles=[];const parts=$('#parts');
const lay=()=>{const n=tiles.length,w=innerWidth,c=w>1060?3:w>660?2:1;let wide=c===1?0:(c-n%c)%c;if(c===3&&n>=10)wide+=3;const every=wide?Math.floor(n/wide):n;tiles.forEach((t,i)=>t.classList.toggle('wide',wide>0&&i%every===0&&i/every<wide))};
const icon=w=>`<i style="--c:${w.c}"><svg viewBox="0 0 40 40">${w.i}</svg></i>`;
// Tiles are built fresh each time, so every card plays from its start.
function world(k,to){if(k!==at){const w=WORLDS[k],n=WORLDS[(k+1)%WORLDS.length],fillGrid=g=>{tiles=g.map(tile);lay();grid.replaceChildren(...tiles)},swap=()=>{fillGrid(w.g);parts.innerHTML=[['Everything',w.g],...w.s].map(([n,g],i)=>`<button aria-pressed="${!i}">${n} <span>${g.length}</span></button>`).join('');$$('button',parts).forEach((b,i,a)=>b.onclick=()=>{if(b.ariaPressed==='true')return;a.forEach(o=>o.setAttribute('aria-pressed',o===b));const go=()=>fillGrid(i?w.s[i-1][1]:w.g);document.documentElement.dataset.dir='f';document.startViewTransition&&!still?document.startViewTransition(go):go()});gal.style.setProperty('--w',w.c);gal.dataset.w=w.id;$('#wh').textContent=w.h;$('#wp').textContent=w.p;$('#art').hidden=w.id!=='emails';const x=$('#next');x.style.setProperty('--w',n.c);$('b',x).textContent=n.h;$('i',x)?.remove();x.insertAdjacentHTML('beforeend',icon(n));x.onclick=()=>world((k+1)%WORLDS.length,true);if(to)gal.scrollIntoView({behavior:'instant'})};
    $$('button',dock).forEach((b,i)=>b.setAttribute('aria-pressed',i===k));document.documentElement.dataset.dir=k>at?'f':'b';const first=at<0;at=k;blob();if(!first&&document.startViewTransition&&!still)document.startViewTransition(swap);else swap()}else if(to)gal.scrollIntoView({behavior:still?'auto':'smooth'});
  if(to)try{history.replaceState(history.state,'','#'+WORLDS[k].id)}catch{}}
dock.insertAdjacentHTML('beforeend',WORLDS.map((w,k)=>`${w.cut?'<s></s>':''}<button data-w="${w.id}" style="--c:${w.c}">${icon(w)}<span>${w.n}</span></button>`).join(''));
const blob=()=>{const b=$$('button',dock)[at],s=$('u',dock);if(!b)return;if(dock.scrollWidth>dock.clientWidth+2)dock.scrollTo({left:b.offsetLeft-dock.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});s.style.left=b.offsetLeft+'px';s.style.width=b.offsetWidth+'px';s.style.background=WORLDS[at].c};
$$('button',dock).forEach((b,i)=>b.onclick=()=>world(i,true));new ResizeObserver(blob).observe(dock);
// Icons grow as the pointer comes near.
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!still){dock.onpointermove=e=>$$('button>i',dock).forEach(i=>{const r=i.parentElement.getBoundingClientRect(),d=Math.abs(e.clientX-r.x-28);i.style.scale=1+.42*Math.exp(-d*d/4200)});dock.onpointerleave=()=>$$('button>i',dock).forEach(i=>i.style.scale='')}
let lw=0;new ResizeObserver(()=>{if(innerWidth!==lw){lw=innerWidth;lay()}}).observe(document.body);
$('#art .arts').innerHTML=['untie','quarter','renew','patch','desk','offer','secure','rings','recap','arch','paid','webin','price','relay','scope','early','kick','award','moved','docs','page','maint','ticket','bag','unpaid','launch','winback','abm','plg','invite','onboard','survey','sorry','digest','refer','nurture'].map(id=>{const w=!!PRO[id],n=esc(by(id).type);return`<figure><img src="emails/${id}.gif" width="704" height="${w?464:428}" loading="lazy" alt="${n}"><figcaption><b>${n}</b><span>${w?`<a href="emails/${id}.jpg" download aria-label="Still picture: ${n}">Still</a>`:''}<a href="emails/${id}.gif" download aria-label="GIF: ${n}">GIF</a></span></figcaption></figure>`}).join('');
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
