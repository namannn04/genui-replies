{
const byId=id=>REPLIES.find(r=>r.id===id),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#total').textContent=REPLIES.length;
$('#ask .b').innerHTML=icon('send');

// Assistant demo
const thread=$('#thread');
const down=()=>thread.scrollTo({top:thread.scrollHeight,behavior:still?'auto':'smooth'});
const say=t=>{const d=document.createElement('p');d.className='say in';d.textContent=t;thread.append(d)};
const show=r=>{const n=mount(r);n.classList.add('in');thread.append(n)};
const STOP=new Set('a an the to my me i is in on of for and with what how it this that do did can you please from at'.split(' '));
const words=t=>t.toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>!STOP.has(w))||[];
function match(t){
  const w=words(t);let best=null,top=0;
  for(const r of REPLIES){const s=words(r.say),k=words([r.name,r.kw||''].join(' '));
    const n=w.reduce((a,x)=>a+(s.includes(x)?2:0)+(k.includes(x)?2:k.some(y=>x.length>3&&y.startsWith(x.slice(0,4)))?1:0),0);
    if(n>top){top=n;best=r}}
  return best;
}
function answer(t,r){
  say(t);const d=document.createElement('div');d.className='dots in';d.innerHTML='<i></i><i></i><i></i>';thread.append(d);down();
  setTimeout(()=>{if(!d.isConnected)return;d.remove();
    if(r)show(r);else{const n=document.createElement('div');n.className='r in';n.innerHTML='<p>This demo has no reply for that yet. Try one of these:</p><div class="chips"></div>';
      for(const id of['wa.draft','calendar.slots','money.split'].map(byId).filter(Boolean)){const b=document.createElement('button');b.className='pick';b.textContent=id.say;b.onclick=()=>answer(id.say,id);n.lastChild.append(b)}
      thread.append(n)}
    down()},still?0:750);
}
$('#ask').onsubmit=e=>{e.preventDefault();const t=$('#q').value.trim();if(!t)return;$('#q').value='';answer(t,match(t))};
$('#clear').onclick=()=>thread.replaceChildren();
for(const id of['calendar.slots','money.split','claude.handoff','mail.triage','system.danger','travel.flights','home.scene']){
  const r=byId(id);if(!r)continue;const b=document.createElement('button');b.textContent=r.say;b.onclick=()=>answer(r.say,r);$('#prompts').append(b)}
for(const id of['weather.answer','wa.draft']){const r=byId(id);say(r.say);show(r)}
down();

// Catalogue
const JOBS=[['Know','Read it and move on. Lead with the answer.'],['Choose','Pick one of a few. Show what makes them differ.'],['Approve','Check it before it goes out. Show exactly what will be sent.'],['Adjust','Change a value and see the result move.'],['Follow','Watch work in progress, and stop it if needed.']];
const items=new Map(REPLIES.map(r=>{
  const n=document.createElement('article');n.className='item';
  n.innerHTML=`<p class="say">${esc(r.say)}</p><div class="cap"><h3>${esc(r.name)}</h3><p>${esc(r.when)}</p><details><summary>What the assistant fills in</summary><code>${esc(r.id)} { ${esc(r.fields)} }</code></details></div>`;
  n.insertBefore(mount(r),n.lastChild);return[r,n]}));
let job='',cols=0;
const list=$('#list');
list.innerHTML=GROUPS.map(g=>`<section class="group" id="${g.id}"><h2>${g.name}</h2><p>${g.text}</p><div class="cols"></div></section>`).join('');
$('#groups').innerHTML=GROUPS.map(g=>`<a href="#${g.id}">${g.id[0].toUpperCase()+g.id.slice(1)}</a>`).join('');
$('#jobs').innerHTML=JOBS.map(([n,t])=>`<button aria-pressed="false" data-job="${n}"><strong>${n}</strong><span>${t}</span><em>${REPLIES.filter(r=>r.job===n).length} replies</em></button>`).join('');
function layout(){
  const f=words($('#find').value),w=list.clientWidth;cols=w>1000?3:w>620?2:1;let any=0;
  for(const g of GROUPS){
    const s=document.getElementById(g.id),hit=REPLIES.filter(r=>r.g===g.id&&(!job||r.job===job)&&f.every(x=>[r.say,r.name,r.when,r.kw,g.name].join(' ').toLowerCase().includes(x)));
    s.hidden=!hit.length;any+=hit.length;
    const box=$('.cols',s),c=Array.from({length:cols},()=>document.createElement('div'));box.replaceChildren(...c);
    for(const r of hit)c.reduce((a,b)=>b.offsetHeight<a.offsetHeight?b:a).append(items.get(r));
  }
  $('#none').hidden=any>0;
}
on(document,'#jobs button',b=>{job=job===b.dataset.job?'':b.dataset.job;$$('#jobs button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.job===job));layout();$('#catalogue').scrollIntoView({behavior:still?'auto':'smooth'})});
$('#find').oninput=layout;
$('#reset').onclick=()=>{job='';$('#find').value='';$$('#jobs button').forEach(x=>x.setAttribute('aria-pressed',false));layout()};
const ro=new ResizeObserver(()=>{const w=list.clientWidth;if((w>1000?3:w>620?2:1)!==cols)layout()});ro.observe(list);
layout();document.fonts?.ready.then(()=>{if(!list.contains(document.activeElement))layout()});

// Rules
$('#ladder').innerHTML=[['Just do it','Turn on a light, start a timer. Show the result with its control.',0],['Do it, offer undo','Send a message, archive a mail. Hold it for five seconds.',28],['Ask first','Invite people, change a website, share a file. One clear button.',56],['Make it deliberate','Pay money, delete for good. Slide or hold, never a single tap.',84]].map(([a,b,h])=>`<li style="padding-bottom:${20+h}px"><b>${a}</b><p>${b}</p></li>`).join('');
$('#surfaces').innerHTML=[
['Your app',`<div class="r">${top_(ic('cal'),'Tue 29 Dec','30 minutes, all free')}${picks('a',['11:00','15:30','17:00'],1)}${btn('Send invite','p w')}</div>`,'The full reply: live availability, editing and undo.'],
['WhatsApp',`<div class="r"><p class="wa them">All three of you are free on Tuesday 29 Dec. Which time?</p><div class="chips">${['11:00','15:30','17:00'].map(t=>`<span class="b s grow">${t}</span>`).join('')}</div></div>`,'Business messages allow up to three reply buttons, or a list of up to ten rows. No custom layout.'],
['Email',`<div class="r"><h4>Pick a time for Tuesday</h4><p>Riya, Dev and you are free at:</p>${['11:00','15:30','17:00'].map(t=>`<span class="b w">${t}</span>`).join('')}</div>`,'Most mail apps run no scripts. Each option is a link, and motion has to be a GIF.'],
['Voice',`<div class="r"><p>“You’re all free Tuesday at eleven, half past three or five. Shall I book half past three?”</p></div>`,'One sentence, at most three options, and a suggested default.']
].map(([a,b,c])=>`<div><h3>${a}</h3>${b}<p>${c}</p></div>`).join('');
}
