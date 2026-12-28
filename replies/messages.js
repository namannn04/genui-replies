group('messages','WhatsApp and messages','Anything sent in the person’s name is shown word for word first.');
{
const T={Casual:'Hey Riya, running about 20 min late, stuck in traffic. Order without me!',Short:'20 min late, sorry!',Formal:'Hi Riya, I’m running around 20 minutes late because of traffic. Apologies for the delay.'};
add({id:'wa.draft',job:'Approve',say:'Tell Riya I’m 20 minutes late',kw:'whatsapp message send text late',name:'Message draft',when:'Use for any one-to-one message. The tone can change without retyping, and sending can be undone.',fields:'to, channel, text, tones[], undoSeconds',
html:`${top_(av('Riya',0),'Riya','WhatsApp')}<p class="wa" data-t>${T.Casual}</p><textarea aria-label="Message to Riya" rows="3" hidden></textarea>${picks('tone',Object.keys(T))}${foot(btn('Edit','','data-e'),btn(icon('send')+'Send','p','data-s'))}`,
init(r){const t=$('[data-t]',r),a=$('textarea',r);
on(r,'.pick',b=>{t.textContent=a.value=T[b.textContent]});
$('[data-e]',r).onclick=e=>{const ed=a.hidden;if(ed)a.value=t.textContent;else t.textContent=a.value;a.hidden=!ed;t.hidden=ed;e.currentTarget.textContent=ed?'Done':'Edit';if(ed)a.focus()};
$('[data-s]',r).onclick=()=>{if(!a.hidden)$('[data-e]',r).click();if(!t.textContent.trim())return;const c=$('.chips',r);c.hidden=true;later($('.foot',r),'Sending to Riya','Sent to Riya',{undo(){c.hidden=false}})};}});

add({id:'contact.pick',job:'Choose',say:'Message Arjun that I’ve reached',kw:'whatsapp contact which person',name:'Which person?',when:'Use when a name matches more than one contact. Show what tells them apart, never guess.',fields:'query, matches[{name, hint, lastSeen}]',
html:`<h4>Which Arjun?</h4><div>${[['Arjun Mehta','Work, you spoke today'],['Arjun Nair','Trek group, last week'],['Arjun Plumber','Last message in August']].map((p,i)=>`<div class="li">${av(p[0],i+1)}<div><b>${p[0]}</b><p class="m">${p[1]}</p></div>${btn('Choose','s',`aria-label="Choose ${p[0]}"`)}</div>`).join('')}</div>`,
init(r){on(r,'.b',(b,i)=>{const n=['Arjun Mehta','Arjun Nair','Arjun Plumber'][i],d=b.closest('.li').parentNode;later(d,`Telling ${n} “Reached!”`,`Sent to ${n}`)})}});

const G=[['Dev','Hey Dev, trek on Sunday, 6 am. Bring the big tent?'],['Sana','Sana! Trek on Sunday, 6 am. Your knee okay now?'],['Kabir','Kabir, trek Sunday 6 am. Can you drive?']];
add({id:'wa.broadcast',job:'Approve',say:'Invite the trek friends, but make each one personal',kw:'whatsapp group bulk many invite',name:'Personal messages to several people',when:'Use when one intent goes to many people. Each message can be left out on its own.',fields:'intent, messages[{to, text, include}]',
html:`<h4>Three messages ready</h4><div>${G.map((g,i)=>`<div class="li">${av(g[0],i)}<div><b>${g[0]}</b><p class="m">${g[1]}</p></div>${sw('Send to '+g[0],1)}</div>`).join('')}</div>${foot(btn('Send 3','p'))}`,
init(r){const b=$('.foot .b',r),n=()=>$$('.sw[aria-checked=true]',r).length;r.addEventListener('click',()=>{b.textContent=`Send ${n()}`;b.disabled=!n()});
b.onclick=e=>{e.stopPropagation();later($('.foot',r),`Sending ${n()} messages`,`Sent to ${n()} ${n()===1?'person':'people'}`)}}});

add({id:'chat.digest',job:'Know',say:'What did I miss in the Goa group?',kw:'whatsapp summary unread catch up group',name:'Group catch-up',when:'Use after a long absence. Decisions first, then only the questions that need this person.',fields:'group, unread, decided[], waitingOnYou[{from, question, options}]',
html:`${top_(ic('chat'),'Goa group','84 messages since yesterday')}<div class="box"><b>Decided</b><p>Going 16 to 19 January. Kabir has booked the villa.</p></div><div><b>Sana asks you:</b> are you driving or flying?</div>${picks('r',['Driving','Flying','Not sure yet'],-1)}<div data-f></div>`,
init(r){on(r,'.pick',b=>{const c=b.parentNode;c.hidden=true;later($('[data-f]',r),`Replying “${b.textContent}”`,'Sana has your answer',{undo(){c.hidden=false;b.setAttribute('aria-pressed',false)}})})}});

add({id:'message.schedule',job:'Adjust',say:'Wish Maa happy birthday at midnight',kw:'whatsapp later schedule birthday',name:'Scheduled message',when:'Use when the send time matters. Show the exact moment and keep it easy to cancel.',fields:'to, text, sendAt, quickTimes[]',
html:`${top_(av('Maa',4),'Maa','WhatsApp, scheduled')}<p class="wa">Happy birthday Maa! Calling you first thing in the morning.</p><div class="top">${ic('moon')}<div><p class="big num" data-t>12:00 am</p><p class="m">Tue 29 Dec</p></div></div>${picks('t',['12:00 am','7:00 am','9:30 am'])}${foot(btn('Schedule','p'))}`,
init(r){on(r,'.pick',b=>$('[data-t]',r).textContent=b.textContent);$('.foot .b',r).onclick=()=>status($('.foot',r),`Set for ${$('[data-t]',r).textContent}`,{undo:1,ic:'clock'})}});

const W=[...Array(34)].map((_,i)=>5+Math.abs(Math.sin(i*1.7)*Math.cos(i*.6))*25);
add({id:'voice.transcript',job:'Know',say:'What did Dev say in that voice note?',kw:'audio transcript listen',name:'Voice note, read out',when:'Use for audio the person can’t play now. Text first, with any tasks pulled out.',fields:'from, seconds, transcript, tasks[]',
html:`<div class="top">${btn(icon('play'),'p','aria-label="Play"')}<svg class="grow" viewBox="0 0 204 40" height="40" aria-hidden="true">${W.map((h,i)=>`<rect x="${i*6}" y="${20-h/2}" width="3.5" height="${h}" rx="1.7" fill="var(--line)"/>`).join('')}</svg><span class="num" data-t>0:12</span></div><p>“The client liked it. They want the logo bigger, and the file by Wednesday.”</p><div class="box row n"><span class="grow">Send Dev’s client file by Wed 30 Dec</span>${btn('Add task','s','data-a')}</div>`,
init(r){let k=0,t;const b=$('.b',r),re=$$('rect',r),draw=()=>{re.forEach((x,i)=>x.setAttribute('fill',i<k?'var(--hot)':'var(--line)'));$('[data-t]',r).textContent='0:'+String(Math.ceil(12*(1-k/34))).padStart(2,'0')};
const stop=()=>{clearInterval(t);t=0;b.innerHTML=icon('play');b.ariaLabel='Play'};
b.onclick=()=>{if(t)return stop();if(k>=34)k=0;b.innerHTML=icon('pause');b.ariaLabel='Pause';t=setInterval(()=>{k++;draw();if(k>=34||!r.isConnected)stop()},350)};
$('[data-a]',r).onclick=e=>status(e.target.parentNode,'Task added for Wed 30 Dec',{undo:1})}});
}
