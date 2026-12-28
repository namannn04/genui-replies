{
const by=id=>GUIS.find(g=>g.id===id);
// The logic: read the kind of question, not the exact words. First match wins, so narrow kinds come first.
const ORDER=['mood','timer','day','maker','breathe','climb','track','room','sky','wheel','scale','deck','bubbles','grow','globe','city','explode','mission'];
function route(q){for(const id of ORDER){const g=by(id),m=q.match(g.cue);if(m)return{g,m:m[0].trim(),d:g.parse?.(q)}}}

const hero=$('#hero'),how=$('#how');
function ask(q){
  const r=route(q);let el;
  if(r){const d=r.d||(r.g.qs.find(x=>x[0]===q)||r.g.qs[0])[1],own=!!r.d||r.g.qs.some(x=>x[0]===q);
    how.innerHTML=`<li><span>It noticed</span><b>${r.m.length>22?'How it’s asked':'“'+esc(r.m)+'”'}</b></li><li><span>Kind of question</span><b>${esc(r.g.type)}</b></li><li><span>So it builds</span><b>${esc(r.g.shape)}</b></li>${own?'':'<li class="n">The GUI fits your question. What’s inside it is sample content.</li>'}`;
    el=[r.g,0,[q,d]]}
  else{how.innerHTML='<li class="n">This demo can’t tell what kind of question that is. In the real assistant, the AI model decides. Try one of the questions above.</li>';return}
  put(hero,el);
}
function put(slot,[g,i,custom]){const old=$('.chat',slot);old?.dispatchEvent(new Event('gone'));slot.replaceChildren(chat(g,i,custom))}
$('#ask').onsubmit=e=>{e.preventDefault();const q=$('#q').value.trim();if(q)ask(q)};
for(const q of['Pizza, dosa or momos?','How far is Bali?','Dog or cat?','Timer for 3 minutes','I’m stressed','Make a card for Maa']){const b=document.createElement('button');b.textContent=q;b.onclick=()=>{$('#q').value=q;ask(q)};$('#try').append(b)}

const WALL=['globe','wheel','bubbles','sky','scale','city','mood','grow','explode','mission','room','day','climb','deck','track','maker','breathe','timer'];
for(const id of WALL){const g=by(id),a=document.createElement('article');a.id=id;
  a.innerHTML=`<h3>${esc(g.type)}</h3><p>${esc(g.about)}</p><div class="slot"></div><div class="qs">${g.qs.map((q,i)=>`<button aria-pressed="${!i}">${esc(q[0])}</button>`).join('')}</div>`;
  $('#wall').append(a);const s=$('.slot',a);put(s,[g,0]);
  $$('.qs button',a).forEach((b,i)=>b.onclick=()=>{$$('.qs button',a).forEach(x=>x.setAttribute('aria-pressed',x===b));put(s,[g,i])})}
ask('How far is Tokyo from here?');
}
