group('system','When things need care','The moments that decide trust: unclear requests, risky ones, failures, and knowing when to say little.');
{
add({id:'text.only',job:'Know',say:'Thanks, that’s all!',kw:'thank bye ok great hello hi',name:'Just text',when:'Use when nothing needs to be seen or done. A card here would only be noise.',fields:'text',html:`<p>Anytime. Have a good evening!</p>`});

add({id:'ask.clarify',job:'Choose',say:'Book a table for Friday',kw:'restaurant question missing detail reserve',name:'One question back',when:'Use when a detail is missing and a guess would be costly. One question, with likely answers.',fields:'known[], question, options[], allowOther',
html:`<p class="m">Friday 1 January, dinner</p><h4>How many people?</h4>${picks('n',['2','4','6','More'],-1)}<div data-f></div>`,
init(r){on(r,'.pick',b=>$('[data-f]',r).innerHTML=b.textContent==='More'?'<label>Number of people<input type="number" min="7" max="40" value="8" style="margin-top:6px"></label>':`<p class="in">Looking for a table for ${b.textContent} on Friday evening.</p>`)}});

add({id:'system.danger',job:'Approve',say:'Delete all my mails from 2019',kw:'remove erase permanent risky confirm',name:'Hold to confirm',when:'Use when it can’t be undone. Say exactly what is lost, and offer the safer way first.',fields:'action, count, warnings[], saferOption',
html:`${top_(`<b class="warn">${icon('alert')}</b>`,'Delete 2,318 mails?','This can’t be undone')}<div class="box"><p><b>41 have attachments</b>, including two tax receipts.</p></div><div class="foot" style="flex-direction:column">${btn('Archive them instead','p')}${btn('Hold to delete for good')}</div>`,
init(r){const f=$('.foot',r),[a,b]=$$('.b',f);a.onclick=()=>status(f,'2,318 mails archived',{undo:1});hold(b,()=>status(f,'2,318 mails deleted',{ic:'x',cls:'warn'}))}});

add({id:'system.failed',job:'Choose',say:'Did my message to Sana go through?',kw:'error fail retry offline problem',name:'It didn’t work',when:'Use when an action fails. Say what happened, that nothing was lost, and what to try.',fields:'what, reason, saved, ways[]',
html:`${top_(`<b class="warn">${icon('alert')}</b>`,'No, it wasn’t sent','WhatsApp lost its connection')}<p class="wa them">Reached home, talk tomorrow?</p><p>Your message is saved.</p><div class="foot">${btn('Send as SMS','grow')}${btn('Try again','p')}</div>`,
init(r){const f=$('.foot',r),[a,b]=$$('.b',f);a.onclick=()=>later(f,'Sending as SMS','Sent as SMS');b.onclick=()=>{f.innerHTML='<div class="status"><i class="spin"></i><span role="status">Trying again</span></div>';setTimeout(()=>status(f,'Sent on WhatsApp'),1500)}}});

add({id:'nudge.leave',job:'Know',say:'Tell me when to leave for the airport',kw:'proactive alert notification traffic time',name:'Unprompted nudge',when:'Use when the assistant speaks first. It needs a reason, a deadline and an easy way to dismiss.',fields:'headline, because, actions[], dismiss',
html:`${top_(ic('bell'),'Leave by 7:15','Traffic is 20 minutes slower than usual')}<div class="foot">${btn('Snooze 10 min','grow')}${btn('Book a cab','p')}</div>`,
init(r){const f=$('.foot',r),[a,b]=$$('.b',f);a.onclick=()=>status(f,'I’ll remind you in 10 minutes',{undo:1,ic:'clock'});b.onclick=()=>later(f,'Booking a cab for 7:15','Cab booked for 7:15')}});

const A=['Sent Riya “20 min late”','Archived 14 newsletters','Moved the budget call to 4 pm'];
add({id:'activity.log',job:'Follow',say:'What have you done for me today?',kw:'history activity receipt undo log',name:'Activity, with undo',when:'Use to keep the assistant accountable. Everything it did, and whether it can be reversed.',fields:'actions[{time, what, undoable}]',
html:`<h4>Three things today</h4><div>${A.map((a,i)=>`<div class="li"><span class="m num" style="width:44px">${['9:10','11:02','13:40'][i]}</span><div>${a}</div>${i?btn('Undo','s',`aria-label="Undo: ${esc(a)}"`):'<span class="m">Final</span>'}</div>`).join('')}</div>`,
init(r){on(r,'.b',b=>{const t=b.previousElementSibling,u=b.textContent==='Undo';t.style.textDecoration=u?'line-through':'';b.textContent=u?'Redo':'Undo'})}});
}
