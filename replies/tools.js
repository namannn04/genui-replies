group('tools','Claude, APIs and automations','When other tools do the work, show what they were given, what they’re doing and what came back.');
{
add({id:'claude.handoff',job:'Approve',say:'Ask Claude to check this contract',kw:'claude ai review handoff send file',name:'Hand-off to Claude',when:'Use before passing private material to another AI. Each piece of context has its own switch.',fields:'task, context[{label, share}], result{summary, points[]}',
html:`${top_(ic('spark'),'Hand off to Claude','Find risky clauses in the contract')}<div>${[['freelance-contract.pdf','The file itself',1],['Mails with the client','6 mails, for background',1],['Your bank details','Not needed for this',0]].map(p=>`<div class="li"><div><b>${p[0]}</b><p class="m">${p[1]}</p></div>${sw('Share '+p[0],p[2])}</div>`).join('')}</div><div data-f>${btn('Hand off','p w')}</div>`,
init(r){const f=$('[data-f]',r),b=$('.b',f),file=$('.sw',r);file.addEventListener('click',()=>setTimeout(()=>{b.disabled=file.getAttribute('aria-checked')!=='true'}));
b.onclick=()=>{$$('.sw',r).forEach(s=>s.disabled=true);f.innerHTML='<div class="status"><i class="spin"></i><span role="status">Claude is reading 11 pages</span></div>';setTimeout(()=>{f.innerHTML=`<div class="box in"><b>Claude found two things to fix</b><p style="margin-top:6px">Clause 4: unlimited revisions. Ask for a cap of three.</p><p style="margin-top:6px">Clause 9: payment after 90 days. 30 is common.</p></div><div style="margin-top:10px">${btn('Mail these to the client','w')}</div>`;$('.b',f).onclick=e=>status(e.target.parentNode,'Draft saved in mail')},2400)}}});

const S=['Read last month’s sales sheet','Compare with November','Make the chart','Write the summary'];
add({id:'agent.run',job:'Follow',say:'Prepare the monthly sales report',kw:'steps progress agent task running',name:'Work in progress',when:'Use for work longer than a few seconds. Real steps, and a stop button that keeps finished work.',fields:'steps[{label, state}], canStop',
html:`<h4 data-h>Making your report</h4><div>${S.map(s=>`<div class="li"><span style="width:22px" data-i></span><div>${s}</div></div>`).join('')}</div><div class="foot">${btn(icon('stop')+'Stop','w')}</div>`,
init(r){let i=1,t;const b=$('.foot .b',r),draw=x=>{$$('[data-i]',r).forEach((e,k)=>{e.innerHTML=k<i?`<b class="ok">${icon('check')}</b>`:k===i&&x!=='stop'?'<i class="spin" style="display:block"></i>':'';e.nextElementSibling.style.opacity=k>i?.55:1})};
const run=()=>{$('[data-h]',r).textContent='Making your report';b.innerHTML=icon('stop')+'Stop';draw();clearInterval(t);t=setInterval(()=>{i++;draw();if(i>3){clearInterval(t);t=0;$('[data-h]',r).textContent='Your report is ready';b.innerHTML=icon('refresh')+'Run again'}},2200)};
b.onclick=()=>{if(t){clearInterval(t);t=0;draw('stop');$('[data-h]',r).textContent=`Stopped after ${i} of 4 steps`;b.innerHTML=icon('play')+'Continue'}else{if(i>3)i=0;run()}};run()}});

add({id:'api.result',job:'Know',say:'Is the payment API working?',kw:'api call request status json server',name:'API result',when:'Use for any API call. Plain answer on top, with the raw response one tap away.',fields:'method, url, status, ms, answer, raw',
html:`${top_(`<b class="ok">${icon('check')}</b>`,'Yes, it’s working','Answered in 212 ms')}<div class="row"><code class="grow" style="overflow-wrap:anywhere">GET api.example.com/health</code><b class="ok">200</b></div><pre hidden>{
  "status": "ok",
  "queue": 3,
  "last_error": null
}</pre>${foot(btn('Show response','grow','aria-expanded="false"'),btn(icon('refresh')+'Call again','grow'))}`,
init(r){const [a,b]=$$('.foot .b',r),p=$('pre',r);a.onclick=()=>{p.hidden=!p.hidden;a.setAttribute('aria-expanded',!p.hidden);a.textContent=p.hidden?'Show response':'Hide response'};
b.onclick=()=>{b.disabled=true;$('.m',r).textContent='Calling';setTimeout(()=>{b.disabled=false;$('.m',r).textContent=`Answered in ${180+Math.floor(Math.random()*90)} ms`},800)}}});

add({id:'app.connect',job:'Approve',say:'Connect my Google Calendar',kw:'permission access link account integrate',name:'Connect an app',when:'Use the first time an app is needed. Name each permission in terms of what it lets the assistant do.',fields:'app, scopes[{label, why, required}]',
html:`${top_(ic('link'),'Connect Google Calendar','You can disconnect at any time')}<div>${[['See your events','To find free time',1],['Add and move events','To book what you approve',1],['See guests’ mail addresses','To send invites',0]].map(p=>`<div class="li"><div><b>${p[0]}</b><p class="m">${p[1]}</p></div>${sw(p[0],p[2])}</div>`).join('')}</div><div class="foot">${btn('Not now')}${btn('Connect','p')}</div>`,
init(r){const [a,b]=$$('.foot .b',r),f=$('.foot',r);a.onclick=()=>status(f,'Not connected. Ask me any time.',{ic:'x',cls:'m',undo:1});b.onclick=()=>status(f,`Connected with ${$$('.sw[aria-checked=true]',r).length} of 3 permissions`,{undo:1})}});

add({id:'automation.rule',job:'Adjust',say:'Whenever an invoice arrives, save it and tell me',kw:'automate workflow trigger every rule',name:'Automation',when:'Use for “whenever” and “every time”. Read it back as when and then, and test it before it’s live.',fields:'when, then[], enabled, lastRun',
html:`<div class="row n"><h4 class="grow">Save invoices</h4>${sw('Automation on',0)}</div><div>${[['mail','When','a mail has an invoice attached'],['file','Then','save it to Drive, in Invoices'],['chat','And','tell me on WhatsApp']].map(p=>`<div class="li" data-n style="transition:background .3s;border-radius:10px">${ic(p[0])}<div><b>${p[1]}</b> ${p[2]}</div></div>`).join('')}</div><p class="m" data-s role="status">Off. Test it once first.</p>${btn('Test with the last invoice','w')}`,
init(r){const s=$('[data-s]',r),b=$('.b',r),n=$$('[data-n] .ic',r);b.onclick=()=>{b.disabled=true;s.textContent='Testing';n.forEach((x,i)=>setTimeout(()=>{x.style.background='var(--hot)';x.style.color='var(--plum)';if(i===2){s.textContent='Test passed. Turn it on when you’re ready.';b.disabled=false;setTimeout(()=>n.forEach(y=>y.style=''),1200)}},500*(i+1)))};
$('.sw',r).addEventListener('click',()=>setTimeout(()=>s.textContent=$('.sw',r).getAttribute('aria-checked')==='true'?'On. Watching for new invoices.':'Off.'))}});

add({id:'change.diff',job:'Approve',say:'Fix the opening hours on my website',kw:'code edit website change publish diff',name:'Before and after',when:'Use for edits to something public. Show only what changes, old beside new.',fields:'where, before, after, preview',
html:`${top_(ic('refresh'),'One change','Contact page')}<div class="box"><span class="m">Now</span><p><s>Open Monday to Friday, 10 to 6</s></p></div><div class="box" style="outline:2px solid var(--hott)"><span class="m">After</span><p><b>Open Monday to Saturday, 10 to 7</b></p></div>${foot(btn('Publish change','p'))}`,
init(r){$('.foot .b',r).onclick=()=>status($('.foot',r),'Published',{undo:1})}});
}
