// Shared parts for every reply. A reply is registered with add(); mount() turns one into a live node.
const P={send:'M4 12 20 4l-5 16-3-7z',check:'m5 13 4 4L19 7',x:'M6 6l12 12M18 6 6 18',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',mail:'M3 6h18v12H3zM3 7l9 7 9-7',file:'M6 3h8l4 4v14H6zM14 3v5h4',play:'M7 5v14l12-7z',pause:'M8 5v14M16 5v14',plus:'M12 5v14M5 12h14',minus:'M5 12h14',undo:'M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10',bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',car:'M3 16v-4l3-6h12l3 6v4zM3 12h18M7 16v2M17 16v2',plane:'M3 13l18-8-6 15-3-6z',link:'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',stop:'M7 7h10v10H7z',alert:'M12 4 2 20h20zM12 10v4M12 17v.1',bulb:'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0l-1 2H9z',refresh:'M20 11a8 8 0 1 0-2 6M20 5v6h-6',chat:'M4 5h16v11H9l-5 4z',spark:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',arrow:'M5 12h14M13 6l6 6-6 6',rain:'M7 15a4 4 0 1 1 1-8 5 5 0 0 1 9 2 3 3 0 0 1 0 6zM9 18l-1 3M14 18l-1 3',moon:'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z',home:'M4 11l8-7 8 7v9H4z'};
const icon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const av=(n,i=0)=>`<span class="av" style="--c:${['#ff9d7e','#ffd166','#9ad7c5','#a9c4ff','#f5a3cf'][i%5]}">${esc(n[0])}</span>`;
const ic=n=>`<span class="ic">${icon(n)}</span>`;
const top_=(i,t,m='')=>`<div class="top">${i}<div><h4>${t}</h4>${m&&`<p class="m">${m}</p>`}</div></div>`;
const btn=(t,c='',a='')=>`<button type="button" class="b ${c}" ${a}>${t}</button>`;
const picks=(name,arr,on=0,c='')=>`<div class="chips" data-picks="${name}">${arr.map((t,i)=>`<button type="button" class="pick ${c}" aria-pressed="${i===on}">${t}</button>`).join('')}</div>`;
const sw=(label,on)=>`<button type="button" class="sw" role="switch" aria-label="${esc(label)}" aria-checked="${!!on}"></button>`;
const foot=(...b)=>`<div class="foot">${b.join('')}</div>`;
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const on=(r,s,f,ev='click')=>$$(s,r).forEach((e,i)=>e.addEventListener(ev,x=>f(e,i,x)));
// Keep keyboard focus in the card when its buttons are replaced.
const keep=el=>{const b=$('button',el)||el;if(b===el)el.tabIndex=-1;b.focus({preventScroll:true})};
// Swap an element's content for a status line; undo brings the original back.
function status(el,text,{ic:i='check',undo,cls='ok'}={}){
  const old=[...el.childNodes],had=el.contains(document.activeElement);
  el.innerHTML=`<div class="status grow"><b class="${cls}">${icon(i)}</b><span role="status">${text}</span>${undo?btn('Undo','s'):''}</div>`;
  if(undo)$('button',el).onclick=()=>{el.replaceChildren(...old);if(undo.call)undo()};
  if(had)keep(el);
}
// Reversible action: wait a few seconds with Undo on offer, then finish.
function later(el,doing,done,{sec=5,then,undo}={}){
  const old=[...el.childNodes],had=el.contains(document.activeElement);
  el.innerHTML=`<div class="status grow"><span role="status">${doing}</span>${btn('Undo','s')}<i class="count" style="animation-duration:${sec}s"></i></div>`;
  if(had)keep(el);
  const t=setTimeout(()=>{status(el,done);then&&then()},sec*1000);
  $('button',el).onclick=()=>{clearTimeout(t);el.replaceChildren(...old);undo&&undo()};
}
function hold(b,f){
  let t;const go=e=>{if(e.type==='keydown'&&(e.repeat||!/Enter| /.test(e.key)))return;if(e.type==='keydown')e.preventDefault();b.classList.add('on');clearTimeout(t);t=setTimeout(f,1200)};
  const off=()=>{b.classList.remove('on');clearTimeout(t)};
  b.classList.add('hold');for(const e of['pointerdown','keydown'])b.addEventListener(e,go);for(const e of['pointerup','pointerleave','pointercancel','keyup','blur'])b.addEventListener(e,off);
}
const GROUPS=[],REPLIES=[];
const group=(id,name,text)=>GROUPS.push({id,name,text});
const add=r=>REPLIES.push({g:GROUPS.at(-1).id,...r});
function mount(r){
  const el=document.createElement('div');el.className='r';el.innerHTML=r.html;
  el.addEventListener('click',e=>{
    const p=e.target.closest('.pick'),s=e.target.closest('.sw');
    if(p?.parentNode.dataset.picks)for(const x of p.parentNode.children)x.setAttribute('aria-pressed',x===p);
    if(s)s.setAttribute('aria-checked',s.getAttribute('aria-checked')!=='true');
  });
  r.init&&r.init(el);return el;
}
