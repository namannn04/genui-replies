// Decisions and money: drum, crossover chart, treemap.
{
const FOOD=['Dosa','Pizza','Momos','Biryani','Ramen','Pasta','Chaat','Thali'];
gui({id:'drum',type:'You decide for me',when:'Too many options and no wish to choose',h:400,bg:'#ffd60a',ink:'#14110a',amb:'#ffe980',think:'Loading the options',hint:'Flick the drum, or spin again',
cue:/\b(what should (we|i)|pick (one|a|for)|choose|decide|whose turn|surprise me)\b|,.+\bor\b/i,
parse:q=>{const m=q.replace(/[?.!]/g,'').split(/,|\bor\b/i).map(s=>s.trim().replace(/^(should (we|i)|what should (we|i)|do we)\s+(eat|get|have|watch|order)?\s*/i,'')).filter(s=>s&&s.length<15);return m.length>2&&['I’ll pick, so nobody argues.',{o:m.map(s=>s[0].toUpperCase()+s.slice(1)),end:s=>s+' it is.'}]},
qs:[['What should we eat tonight?','I’ll pick, so nobody argues.',{o:FOOD,end:s=>s+' it is.'}],
['Whose turn is it to do the dishes?','Fair and random. No appeals.',{o:['Aarav','Diya','Kabir','Meera','Papa','Maa'],end:s=>s+', you’re up.'}],
['Pick a film for tonight','Six you saved and never watched.',{o:['Lagaan','Dune','Queen','Coco','Piku','Heat'],end:s=>`Tonight: ${s}.`}]],
draw(root,d){
  const n0=d.o.length,F=n0*Math.ceil(12/n0),st=360/F,R=F*12.6,list=[...Array(F)].map((_,i)=>d.o[i%d.o.length]),fs=Math.min(74,520/Math.max(...d.o.map(s=>s.length)));
  html(root,`<div class="band"></div><div class="drum"><div class="cyl">${list.map((s,i)=>`<b style="font-size:${fs}px;transform:rotateX(${-i*st}deg) translateZ(${R}px)">${esc(s)}</b>`).join('')}</div></div><div class="foot"><div><b class="res" aria-live="polite"></b></div><button class="pill">Spin again</button></div>`);
  const cyl=$('.cyl',root),bs=$$('.cyl b',root),res=$('.res',root),band=$('.band',root);let a=0,v=0,goal=null,py,held=false,go=null;
  const spin=()=>{goal=null;res.textContent='';go={a0:a,to:(Math.round(a/st)+F*3+Math.floor(Math.random()*n0))*st,t:0};root.classList.remove('won')};$('.pill',root).onclick=spin;
  drag(root,(x,y,k)=>{if(k==='down'){held=true;py=y;v=0;goal=go=null;res.textContent='';root.classList.remove('won')}else if(k==='move'){const g=(py-y)*.42;a+=g;v=g*60;py=y}else if(k==='up'){held=false;if(Math.abs(v)<40)v=Math.sign(v||1)*40}});
  let begun=false;
  tick(root,(t,dt)=>{if(!begun){begun=true;if(still){goal=st*3;a=goal}else spin()}
    if(!held&&dt&&go){go.t+=dt/3.6;const b=a;a=lerp(go.a0,go.to,1-Math.pow(1-clamp(go.t),3.4));v=(a-b)/dt;if(go.t>=1){goal=a=go.to;v=0;go=null}}
    else if(!held&&dt){if(goal===null){v*=Math.exp(-dt*1.15);a+=v*dt;if(Math.abs(v)<120)goal=Math.round((a+v*.42)/st)*st}else{v+=((goal-a)*70-v*11)*dt;a+=v*dt}}
    if(goal!==null&&Math.abs(goal-a)<.4&&Math.abs(v)<3&&!root.classList.contains('won')){root.classList.add('won');const s=list[((Math.round(goal/st)%F)+F)%F];res.textContent=d.end(s)}
    cyl.style.transform=`translateZ(${-R}px) rotateX(${a}deg)`;const sk=clamp(Math.abs(v)/900);
    bs.forEach((b,i)=>{let g=((a-i*st)%360+540)%360-180;g=Math.abs(g);b.style.opacity=g>88?0:Math.pow(Math.cos(g*Math.PI/180),1.6)*(g<st/2?1:.42+.2*sk)});band.style.transform=`scaleY(${1+sk*.12})`});
}});

const years=[...Array(21)].map((_,y)=>y),emi=64e5*(.085/12)*Math.pow(1+.085/12,240)/(Math.pow(1+.085/12,240)-1);
const loan=y=>{const r=.085/12,n=y*12;return 64e5*Math.pow(1+r,n)-emi*(Math.pow(1+r,n)-1)/r};
const RENT={a:y=>21000*12*(Math.pow(1.06,y)-1)/.06,b:y=>16e5+5e5+emi*12*y+8e4*y-(80e5*Math.pow(1.042,y)-loan(y))};
gui({id:'cross',type:'Which one is better for me?',when:'Two choices where the answer depends',h:400,bg:'#fff',ink:'#0b0f1c',amb:'#c4d3ff',think:'Running the numbers',hint:'Drag to move the point in time',
cue:/\b(cheaper|rent or|or rent|buy or|or buy|better|worth it|compare|versus|vs)\b/i,
qs:[['Should I rent or buy a flat?','Rent if you may move within six years. Buy if you’re staying.',{n:['Renting','Buying'],a:RENT.a,b:RENT.b,max:14,at:4,f:lakh,x:y=>`${y.toFixed(0)} ${Math.round(y)===1?'year':'years'}`,say:(w,x)=>`saved by ${w?'buying':'renting'}, after ${x}`,note:'80 L flat, 21k rent, 8.5% loan. Sample numbers.'}],
['Is it cheaper to own a car or take cabs?','Cabs win, until you drive a lot.',{n:['Cabs','Own car'],a:k=>k*18,b:k=>14000+k*8,max:2400,at:700,f:inr,x:k=>`${Math.round(k/50)*50} km`,say:(w,x)=>`saved a month by ${w?'owning a car':'taking cabs'}, at ${x}`,note:'₹18 a km by cab. Car: 14k a month plus ₹8 a km.'}]],
draw(root,d){
  const x=stage(root,400),C=['#2456ff','#ff4d2e'],L=22,Rr=358,T=170,B=338,s=spring(0,60,13);s.to=d.at;let cr=0;while(d.a(cr)<d.b(cr)&&cr<d.max)cr+=d.max/2000;
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><small class="note">${d.note}</small>`);const num=$('.num',root),sub=$('.sub',root);
  let lo=0,hi=0;for(let i=0;i<=40;i++){const v=d.max*i/40;lo=Math.min(lo,d.a(v),d.b(v));hi=Math.max(hi,d.a(v),d.b(v))}
  const X=v=>L+v/d.max*(Rr-L),Y=v=>B-(v-lo)/(hi-lo)*(B-T);let used=false,win=-1;
  drag(root,(a,b,k)=>{if(k==='hover')return;used=true;s.k=260;s.c=30;s.to=clamp((a-L)/(Rr-L))*d.max});
  tick(root,(t,dt)=>{const v=s.step(dt),g=ease((t-.1)/1.3)*d.max,w=d.a(v)<=d.b(v)?0:1;x.clearRect(0,0,W,400);
    // the gap between the lines, coloured by whoever is winning
    for(const[f,to,c]of[[0,Math.min(cr,g),0],[cr,g,1]]){if(to<=f)continue;const G=x.createLinearGradient(0,T,0,B);G.addColorStop(0,C[c]+'38');G.addColorStop(1,C[c]+'14');x.fillStyle=G;x.beginPath();for(let i=0;i<=30;i++){const q=lerp(f,to,i/30);x.lineTo(X(q),Y(d.a(q)))}for(let i=30;i>=0;i--){const q=lerp(f,to,i/30);x.lineTo(X(q),Y(d.b(q)))}x.fill()}
    x.strokeStyle='#0b0f1c1f';x.lineWidth=1.5;x.beginPath();x.moveTo(L,B+14);x.lineTo(Rr,B+14);x.stroke();
    [d.a,d.b].forEach((f,k)=>{x.strokeStyle=C[k];x.lineWidth=w===k?5:3;x.beginPath();for(let i=0;i<=60;i++){const q=g*i/60;x.lineTo(X(q),Y(f(q)))}x.stroke()});
    x.font='600 14px "Host Grotesk",sans-serif';const ga=smooth((t-1)/.4);x.globalAlpha=ga;[d.a,d.b].forEach((f,k)=>{x.fillStyle=C[k];const e=d.max*.985;const up=f(e)>[d.a,d.b][1-k](e);x.textAlign='right';x.fillText(d.n[k],Rr,Y(f(e))+(up?-12:24))});
    x.fillStyle='#0b0f1c';x.beginPath();x.arc(X(cr),Y(d.a(cr)),4.5,0,TAU);x.fill();x.globalAlpha=1;
    const a=Y(d.a(v)),b=Y(d.b(v)),h=X(v);x.strokeStyle='#0b0f1c';x.lineWidth=2;x.beginPath();x.moveTo(h,Math.min(a,b));x.lineTo(h,B+14);x.stroke();[a,b].forEach((y,k)=>{x.fillStyle='#fff';x.strokeStyle=C[k];x.lineWidth=4;x.beginPath();x.arc(h,y,7,0,TAU);x.fill();x.stroke()});
    const tx=d.x(v),tw=x.measureText(tx).width+22,tl=clamp(h-tw/2,12,W-12-tw);x.fillStyle='#0b0f1c';rr(x,tl,B+1,tw,27,14);x.fill();x.fillStyle='#fff';x.textAlign='center';x.fillText(tx,tl+tw/2,B+19);
    if(w!==win){win=w;num.style.color=C[w]}roll(num,d.f(Math.abs(d.a(v)-d.b(v))));sub.textContent=d.say(w,tx)});
}});

const SP=[['Food',11460,'#ff5a36',[['Swiggy',5240],['Groceries',3980],['Cafés',2240]]],['Travel',6200,'#2456ff',[['Cabs',3650],['Metro',900],['Fuel',1650]]],['Shopping',4900,'#ffb800',[['Myntra',2900],['Amazon',2000]]],['Bills',3300,'#0fa968',[['Electricity',1750],['Wi-Fi',999],['Phone',551]]],['Fun',2140,'#d63bd0',[['Films',1240],['Spotify',900]]]];
const ST=[['Photos',92,'#8a5bff',[['Videos',58],['Goa trip',21],['Screenshots',13]]],['Apps',61,'#ff5a36',[['Games',34],['Instagram',15],['Others',12]]],['WhatsApp',44,'#0fa968',[['Family group',26],['Office',18]]],['Music',18,'#2456ff',[['Offline songs',18]]],['System',13,'#ffb800',[['Android',13]]]];
gui({id:'tiles',type:'Where did it all go?',when:'Money, storage, time, any total made of parts',h:400,bg:'#fff',ink:'#0b0f1c',amb:'#ffcdbf',think:'Adding it all up',hint:'Tap a block to open it',
cue:/\b(where did|spend(ing)?|spent|storage|taking up|using up|breakdown)\b/i,
qs:[['Where did my money go this month?','Mostly food. It took ₹11,460 of your ₹28,000.',{d:SP,f:inr,all:'spent in December'}],['What’s taking up my phone storage?','Photos. Videos alone are 58 GB.',{d:ST,f:n=>Math.round(n)+' GB',all:'used of 256 GB'}]],
draw(root,d){
  const tot=d.d.reduce((s,c)=>s+c[1],0);html(root,`<div class="top"><b class="num"></b><div><b class="nm"></b></div></div>${d.d.map((c,i)=>`<button class="tl" style="background:${c[2]};color:${['#ffb800'].includes(c[2])?'#0b0f1c':'#fff'};--d:${i*70}ms"><b>${c[0]}</b><span>${d.f(c[1])}</span><ul>${c[3].map(r=>`<li style="--w:${r[1]/c[3][0][1]}"><em>${r[0]}</em><em>${d.f(r[1])}</em><i></i></li>`).join('')}</ul></button>`).join('')}`);
  const num=$('.num',root),nm=$('.nm',root),el=$$('.tl',root);let sel=-1;
  const split=(it,x,y,w,h,out)=>{if(it.length===1){out[it[0].i]=[x,y,w,h];return}const S=it.reduce((s,c)=>s+c.v,0);let a=0,k=0;while(k<it.length-1&&(k===0||a+it[k].v/2<S/2))a+=it[k++].v;const f=a/S;w>h?(split(it.slice(0,k),x,y,w*f,h,out),split(it.slice(k),x+w*f,y,w*(1-f),h,out)):(split(it.slice(0,k),x,y,w,h*f,out),split(it.slice(k),x,y+h*f,w,h*(1-f),out))};
  const lay=()=>{const o=[];if(sel<0)split(d.d.map((c,i)=>({i,v:c[1]})),14,104,352,282,o);else{o[sel]=[14,104,352,222];const r=d.d.map((_,i)=>i).filter(i=>i!==sel),w=352/r.length;r.forEach((i,k)=>o[i]=[14+w*k,326,w,60])}
    el.forEach((e,i)=>{const[x,y,w,h]=o[i];Object.assign(e.style,{left:x+3+'px',top:y+3+'px',width:w-6+'px',height:h-6+'px'});e.classList.toggle('open',i===sel);e.classList.toggle('low',h<70||w<122);e.setAttribute('aria-expanded',i===sel)});
    roll(num,d.f(sel<0?tot:d.d[sel][1]));nm.textContent=sel<0?d.all:`on ${d.d[sel][0].toLowerCase()}, ${Math.round(d.d[sel][1]/tot*100)}% of it`;if(d.f!==inr&&sel>=0)nm.textContent=nm.textContent.replace('on ','for ')};
  el.forEach((e,i)=>e.onclick=()=>{sel=sel===i?-1:i;lay()});lay();tick(root);
}});
}
