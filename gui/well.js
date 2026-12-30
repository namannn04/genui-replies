// Looking after yourself: water, a run, tablets, a stretch.
{
const sp=(v,to,k=120,c=20)=>{const s=spring(v,k,c);s.to=to;return s};
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))))})`;
const ci=(x,a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,Math.max(0,r),0,TAU);x.fill()},el=(x,a,b,r,s,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,Math.max(0,r),Math.max(0,s),0,0,TAU);x.fill()},pg=(x,p,f)=>{x.fillStyle=f;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};

/* The card is the tank */
gui({id:'water',type:'Am I drinking enough?',when:'Water, coffee, steps, any daily goal',h:480,bg:'linear-gradient(#fff7e0,#d6f3ff)',ink:'#08304a',amb:'#a9e4ff',think:'Adding up today’s glasses',hint:'Add a glass, or stir the water with your finger',
cue:/\b(water|glass(es)?|hydrat|drink(ing)? enough|coffees?)\b/i,
qs:[['How much water have I had today?','1.5 litres. Four more glasses to go.',{ml:1500,add:0}],['Add a glass of water','Added. You’re more than halfway now.',{ml:1250,add:250}]],
draw(root,d){
  const x=stage(root,480),N=49,y=Array(N).fill(0),v=Array(N).fill(0),lev=sp(0,d.ml,14,7);let ml=d.ml,pour=0,px=null,did=!d.add,splash=[];
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><div class="wbt"><button class="pill">+ Glass</button><button class="pill">+ Bottle</button><button class="undo" aria-label="Remove the last one">Undo</button></div>`);
  const num=$('.num',root),sub=$('.sub',root),bt=$$('.wbt button',root),hist=[];const set=()=>{lev.to=ml;const l=2500-ml;sub.textContent=l>0?`${Math.ceil(l/250)} glass${l>250?'es':''} to go`:'That’s your goal for today'};set();
  const add=n=>{hist.push(n);ml=Math.min(3000,ml+n);pour=n>300?1.3:.8;set()};bt[0].onclick=()=>add(250);bt[1].onclick=()=>add(500);bt[2].onclick=()=>{const n=hist.pop()||250;ml=Math.max(0,ml-n);set()};
  drag(root,(a,b,k)=>{if(k==='up'){px=null;return}const s=480-lev.v/2500*330,i=Math.round(a/380*(N-1));if(px!==null&&Math.abs(b-s)<90)for(let j=-3;j<4;j++)if(v[i+j]!==undefined)v[i+j]+=(a-px)*(j<0?-1:1)*2.200*(1-Math.abs(j)/4);px=a});
  tick(root,(t,dt)=>{if(!did&&t>1.6){did=true;add(d.add)}lev.step(dt);if(still)lev.v=lev.to;const S=480-lev.v/2500*330;pour=Math.max(0,pour-dt);roll(num,(Math.round(lev.v/50)*50/1000).toFixed(lev.to%100?2:1)+' L');
    for(let n=0;n<4;n++){for(let i=0;i<N;i++){const l=y[i-1]??y[i],r=y[i+1]??y[i];v[i]+=((l+r-2*y[i])*380-y[i]*9-v[i]*1.100)*dt/4}for(let i=0;i<N;i++)y[i]+=v[i]*dt/4}
    if(pour>.1){for(let j=36;j<41;j++)v[j]+=90*dt*(8+Math.sin(t*30)*4);if(Math.random()<.6)splash.push([292+Math.random()*22-11,S,(Math.random()-.5)*130,-90-Math.random()*130,2+Math.random()*3])}
    const Y=i=>S+y[i]+Math.sin(i*.24+t*1.500)*3;x.clearRect(0,0,W,480);
    // measuring lines
    x.textAlign='right';x.font='600 13px "Host Grotesk"';for(let l=1;l<=5;l++){const q=480-l*500/2500*330;x.fillStyle=q>S?'#ffffffb0':'#08304a80';x.fillRect(346,q,20,2);if(l<5||true)x.fillText((l*.5)+' L',340,q+5)}
    if(pour>.05){const g=x.createLinearGradient(284,0,302,0);g.addColorStop(0,'#49b9f5');g.addColorStop(.4,'#d5f2ff');g.addColorStop(1,'#2f9fe8');x.fillStyle=g;x.beginPath();x.moveTo(284,-4);x.lineTo(301,-4);x.quadraticCurveTo(297+Math.sin(t*20),S/2,300,S+8);x.lineTo(285,S+8);x.quadraticCurveTo(288+Math.sin(t*22),S/2,284,-4);x.fill()}
    // back wave, duck, front wave
    x.fillStyle='#8fd8ff';x.beginPath();x.moveTo(0,480);for(let i=0;i<N;i++)x.lineTo(i/(N-1)*380,Y(N-1-i)-7+Math.sin(i*.3-t*1.200)*3);x.lineTo(380,480);x.fill();
    const D=15,dx=116+Math.sin(t*.4)*12,i0=Math.round(dx/380*(N-1)),dy=Y(i0),sl=clamp((Y(i0+3)-Y(i0-3))/46,-.6,.6);x.save();x.translate(dx,dy-13);x.rotate(sl+Math.sin(t*1.600)*.05);x.scale(1.150,1.150);pg(x,[[-34,-8],[-46,-20],[-24,-14]],'#ffc53d');el(x,-4,3,32,18,'#ffc53d');ci(x,17,-19,15,'#ffc53d');pg(x,[[30,-23],[46,-17],[30,-12]],'#ff7a36');ci(x,21,-23,2.600,'#1c1210');ci(x,22,-24,.900,'#fff');x.fillStyle='#f0a51e';x.beginPath();x.ellipse(-8,1,15,9,-.25,0,TAU);x.fill();x.fillStyle='#fff6';x.beginPath();x.ellipse(12,-26,5,3,-.6,0,TAU);x.fill();x.restore();
    const g=x.createLinearGradient(0,S,0,480);g.addColorStop(0,'#3fb2f2e6');g.addColorStop(1,'#0f62c4');x.fillStyle=g;x.beginPath();x.moveTo(0,480);for(let i=0;i<N;i++)x.lineTo(i/(N-1)*380,Y(i));x.lineTo(380,480);x.fill();x.strokeStyle='#e4f7ffcc';x.lineWidth=3;x.beginPath();for(let i=0;i<N;i++)x.lineTo(i/(N-1)*380,Y(i)+1);x.stroke();
    for(let i=0;i<16;i++){const q=(hash(i)+t*(.05+hash(i,2)*.07))%1,by=480-q*(480-S);if(by<S+12)continue;x.strokeStyle='#ffffff8c';x.lineWidth=1.500;x.beginPath();x.arc(30+hash(i,5)*320+Math.sin(t*2+i)*5,by,2+hash(i,3)*5,0,TAU);x.stroke()}
    splash=splash.filter(p=>{p[3]+=620*dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;ci(x,p[0],p[1],p[4],'#4fbcf6');return p[1]<S+6&&dt})});
}});

/* A run over a small landscape */
gui({id:'run',type:'How was my run?',when:'Runs, rides, hikes, any route you took',h:492,bg:'linear-gradient(#ffe9d0,#ffc6a3)',ink:'#2a1240',amb:'#ffcfae',think:'Drawing your route',hint:'Drag to turn the land, slide to replay it',
cue:/\b(my (run|ride|walk|hike)|i (run|ran|cycle|cycled|walk|walked)|jog|steps today)\b/i,
qs:[['How was my run this morning?','6.2 km in 34 minutes. Here’s the whole route.',{km:6.2,min:34,s:1}],['How far did I cycle on Sunday?','24 km, with one very big climb.',{km:24,min:71,s:4}]],
draw(root,d){
  const x=stage(root,492),G=20,s=d.s,H=(a,b)=>{let h=0;for(let i=0;i<5;i++){const p=hash(i,s)*1.700-.85,q=hash(i,s+7)*1.700-.85,r=.22+hash(i,s+3)*.25;h+=(.3+hash(i,s+5)*.55)*Math.exp(-((a-p)**2+(b-q)**2)/(r*r))}return h*.62},R=u=>{const a=u*TAU+.6;return[.64*Math.cos(a)+.13*Math.cos(3*a+s),.6*Math.sin(a)+.12*Math.sin(2*a+s)]},rt=[...Array(121)].map((_,i)=>{const p=R(i/120);return[p[0],p[1],H(...p)]}),yaw=sp(-1.300,-.45,24,8),rise=sp(0,1,40,10);let u=0,mine=false,held=false,px;
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><div class="rn3"><div><b class="n1"></b><span>time</span></div><div><b class="n2"></b><span>per km</span></div><div><b class="n3"></b><span>height</span></div></div><input type="range" min="0" max="1" step=".002" value="0" aria-label="Replay">`);const num=$('.num',root),sub=$('.sub',root),n=[1,2,3].map(i=>$('.n'+i,root)),inp=$('input',root);sub.textContent=d.km>10?'Sunday, 7:10 in the morning':'Today, 6:20 in the morning';inp.oninput=()=>{mine=true;u=+inp.value};
  drag(root,(a,b,k)=>{if(k==='down'){held=true;px=a}if(k==='move'){yaw.to+=(a-px)*.009;px=a}if(k==='up')held=false});
  const pace=u=>d.min/d.km*(1+.16*Math.sin(u*9+s)-.1*Math.sin(u*TAU)),mm=v=>`${Math.floor(v)}:${String(Math.floor(v%1*60)).padStart(2,'0')}`;
  tick(root,(t,dt)=>{if(!mine){u=still?1:clamp((t-.9)/6);inp.value=u}inp.style.setProperty('--k',u);const w=yaw.step(dt)+(held?0:Math.sin(t*.35)*.06),rs=clamp(rise.step(dt),0,1.200),C=Math.cos(w),S=Math.sin(w),P=(a,b,h)=>{const X=a*C-b*S,Z=a*S+b*C;return[190+X*131,264+Z*66-h*100*rs,Z]};
    roll(num,(d.km*u).toFixed(1)+' km');roll(n[0],mm(d.min*u));roll(n[1],mm(pace(u)));const c=Math.min(119,Math.floor(u*120));roll(n[2],Math.round(rt[c][2]*(d.km>10?620:140)+18)+' m');
    x.clearRect(0,0,W,492);ci(x,310,74,30,'#fff1c9');x.save();x.globalAlpha=.24;el(x,190,352,150,24,'#8a3a2a');x.restore();
    const Q=[];for(let i=0;i<G;i++)for(let j=0;j<G;j++){const a=i/G*2-1,b=j/G*2-1,e=2/G,h=[H(a,b),H(a+e,b),H(a+e,b+e),H(a,b+e)],p=[P(a,b,h[0]),P(a+e,b,h[1]),P(a+e,b+e,h[2]),P(a,b+e,h[3])];Q.push([(p[0][2]+p[2][2])/2,p,h])}Q.sort((a,b)=>a[0]-b[0]);
    // earth sides
    const side=(f,c)=>{const p=[];for(let i=0;i<=G;i++){const[a,b]=f(i/G*2-1);p.push(P(a,b,H(a,b)))}const[a1,b1]=f(1),[a0,b0]=f(-1),A=P(a1,b1,0),B=P(a0,b0,0);pg(x,[...p,[A[0],A[1]+26],[B[0],B[1]+26]],c)};
    for(const[,p,h]of Q){const m=(h[0]+h[1]+h[2]+h[3])/4,l=.5+((h[0]-h[2])*C*1.900+(h[1]-h[3])*S*1.900)*1.500;const base=m<.05?[92,190,204]:m<.24?[118,200,128]:m<.44?[232,196,110]:[250,240,232],f=`rgb(${base.map(v=>Math.round(clamp(v*(.72+l*.5),0,255)))})`;pg(x,p,f);x.strokeStyle=f;x.lineWidth=.8;x.stroke()}
    if(Math.cos(w)>0)side(q=>[q,1],'#a8603f');else side(q=>[q,-1],'#a8603f');if(Math.sin(w)>0)side(q=>[1,q],'#8a4a32');else side(q=>[-1,q],'#8a4a32');
    const line=(a,b,c,l)=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();for(let i=a;i<=b;i++){const q=P(rt[i][0],rt[i][1],rt[i][2]+.018);x.lineTo(q[0],q[1])}x.stroke()};line(0,120,'#ffffffa6',3);if(c){line(0,c,'#7a1030',9);line(0,c,'#ff3d5e',5.500)}
    const q=P(...rt[c]),b=Math.abs(Math.sin(t*9))*(u>0&&u<1?6:0);el(x,q[0],q[1],8,4,'#0005');x.strokeStyle='#2a1240';x.lineWidth=3;x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[0],q[1]-22-b);x.stroke();ci(x,q[0],q[1]-30-b,14,'#fff');ci(x,q[0],q[1]-30-b,10,'#ff3d5e')});
}});

/* A week of tablets */
gui({id:'meds',type:'Did I take my tablets?',when:'Medicine, vitamins, pets, plants',h:470,bg:'linear-gradient(#dff5ea,#b6e6d0)',ink:'#0c3b2e',amb:'#bde9d4',think:'Checking your week',hint:'Tap a box to open it and take what’s inside',
cue:/\b(tablets?|pills?|medicines?|vitamins?|dose)\b/i,
qs:[['Did I take my tablets today?','Morning, yes. Tonight’s are still in the box.',{day:2,miss:-1}],['Did I miss any vitamins this week?','Just one, on Tuesday night.',{day:4,miss:3}]],
draw(root,d){
  const D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],n=d.day*2+1,C=['#ff6f61','#ffc53d','#5b9bff'],pill=(i,k)=>{const h=hash(i,k);return`<i style="left:${[4,17,11][k]+h*3}px;top:${[12,17,33][k]+h*4}px;rotate:${h*180}deg;background:${k<2?`linear-gradient(90deg,${C[(i+k)%3]} 50%,#fff 50%)`:'#fff'};${k===2?'width:15px;height:15px;border-radius:50%':''}"></i>`};
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><div class="mbx">${D.map((x,j)=>`<span style="grid-column:${j+1};grid-row:1" class="${j===d.day?'td':''}">${x}</span>`).join('')}${[...Array(14)].map((_,i)=>{const c=i>>1,r=i%2,tk=i<n&&i!==d.miss;return`<button style="grid-column:${c+1};grid-row:${r+2};--i:${i}" class="${tk?'op':''} ${i===n?'due':''} ${i===d.miss?'ms':''}" aria-label="${D[c]} ${r?'night':'morning'}"><u>${[0,1,2].map(k=>pill(i,k)).join('')}</u><s></s></button>`}).join('')}</div><div class="mlg"><span>☀ Morning on top</span><span>☾ Night below</span></div><div class="foot"><div><b class="a"></b><span class="b"></span></div><button class="pill"></button></div>`);
  $('.mlg',root).innerHTML='<span>Top row, morning</span><span>Bottom row, night</span>';
  const bx=$$('.mbx button',root),num=$('.num',root),sub=$('.sub',root),go=$('.pill',root),set=()=>{const k=bx.filter(b=>b.classList.contains('op')).length;roll(num,`${k} of 14`);sub.textContent='taken this week';const o=bx[d.miss>=0?d.miss:n].classList.contains('op');$('.a',root).textContent=o?'All good':d.miss>=0?'Tuesday night':'Tonight, 9:00';$('.b',root).textContent=o?'I’ll remind you tomorrow':d.miss>=0?'Shall I remind you earlier?':'3 tablets, after dinner';go.textContent=o?'Undo':d.miss>=0?'Got it':'I took them'};
  const tog=b=>{b.classList.toggle('op');if(!still&&b.classList.contains('op'))$$('i',b).forEach((e,k)=>e.animate([{transform:'none',opacity:1},{transform:`translate(${(k-1)*16}px,-70px) rotate(${k*120}deg) scale(1.3)`,opacity:1,offset:.6},{transform:`translate(${(k-1)*26}px,-96px) rotate(${k*180}deg) scale(.4)`,opacity:0}],{duration:760,delay:140+k*70,fill:'backwards',easing:'cubic-bezier(.2,.8,.4,1)'}));set()};bx.forEach(b=>b.onclick=()=>tog(b));go.onclick=()=>tog(bx[d.miss>=0?d.miss:n]);set();tick(root)}});

/* Stretch with a friend */
const L0=[Math.PI+.13,Math.PI+.05],R0=[Math.PI-.13,Math.PI-.05],POSE={
  rest:{y:0,to:0,he:0,aL:[-2.850,-2.950],aR:[2.850,2.950],lL:L0,lR:R0},
  neck:{y:0,to:0,he:.5,aL:[-2.250,2.300],aR:[2.250,-2.300],lL:L0,lR:R0},
  side:{y:0,to:.4,he:.5,aL:[.12,.75],aR:[.55,.95],lL:[Math.PI+.2,Math.PI+.1],lR:R0},
  toes:{y:0,to:2.350,he:2.750,aL:[Math.PI+.15,Math.PI+1.250],aR:[Math.PI,Math.PI+1.350],lL:[Math.PI+.06,Math.PI],lR:[Math.PI-.06,Math.PI]},
  lunge:{y:26,to:0,he:.25,aL:[-1.500,-1.520],aR:[1.500,1.520],lL:[Math.PI+.98,Math.PI+.9],lR:[1.980,Math.PI]},
  twist:{y:0,to:-.12,he:-.3,aL:[-1.250,-.1],aR:[1.250,.1],lL:[Math.PI+.25,Math.PI+.1],lR:[Math.PI-.25,Math.PI-.1]}};
gui({id:'stretch',type:'My body feels stiff',when:'Back pain, stiff neck, too much sitting',h:492,bg:'#ffc9de',ink:'#3b0d2e',amb:'#ffcfe0',think:'Picking a few easy moves',hint:'Copy the moves, or tap one to go to it',
cue:/\b(back|neck|shoulders?|legs?) (hurts?|pain|is|are|feels?)|stretch(es)?|stiff|exercise|sitting all day/i,
qs:[['My back hurts from sitting','Four slow stretches. Two minutes in all.',{m:[['side','Reach over'],['toes','Hang down'],['twist','Open up'],['lunge','Long step']]}],['Give me a stretch for a stiff neck','Start with your neck, then your shoulders.',{m:[['neck','Tilt your head'],['twist','Arms up'],['side','Reach over'],['toes','Let it hang']]}]],
draw(root,d){
  const x=stage(root,492),K=o=>[o.y,o.to,o.he,...o.aL,...o.aR,...o.lL,...o.lR],J=K(POSE.rest).map(v=>sp(v,v,46,10));let i=-1,t0=0,mine=false,now=0;
  html(root,`<div class="top col"><b class="nm num"></b><span class="sub"></span></div><div class="mvs">${d.m.map((m,k)=>`<button aria-label="${m[1]}">${k+1}<i></i></button>`).join('')}</div>`);const nm=$('.nm',root),sub=$('.sub',root),bt=$$('.mvs button',root);
  const go=k=>{i=k;t0=now;const p=d.m[k];K(POSE[p[0]]).forEach((v,n)=>J[n].to=v);nm.textContent=p[1];if(!still)nm.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)'});bt.forEach((b,n)=>b.setAttribute('aria-pressed',n===k))};bt.forEach((b,k)=>b.onclick=()=>{mine=true;go(k)});go(0);
  const dir=(p,a,l)=>[p[0]+Math.sin(a)*l,p[1]-Math.cos(a)*l],lim=(p,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(...p[0]);for(let i=1;i<p.length;i++)x.lineTo(...p[i]);x.stroke()};
  tick(root,(t,dt)=>{now=t;const len=mine?20:3.400,q=clamp((t-t0)/len);if(q>=1&&!still)go((i+1)%4);bt.forEach((b,n)=>$('i',b).style.transform=`scaleX(${n<i?1:n===i?q:0})`);sub.textContent=mine?`Hold for ${Math.max(1,Math.ceil(20*(1-q)))} more seconds`:'Hold for 20 seconds';
    J.forEach(s=>{s.step(dt);if(still)s.v=s.to});const[y,to,he,u1,f1,u2,f2,t1,s1,t2,s2]=J.map(s=>s.v),br=Math.sin(t*1.900);x.clearRect(0,0,W,492);
    // window, floor, mat, cat
    x.fillStyle='#ffe3ee';rr(x,232,96,120,136,60);x.fill();x.save();rr(x,240,104,104,120,52);x.clip();x.fillStyle='#8fdcff';x.fillRect(230,90,130,150);ci(x,304,146+Math.sin(t*.3)*3,18,'#fff3b8');el(x,262+Math.sin(t*.25)*10,170,26,8,'#fff');el(x,250,228,60,30,'#5cc48a');x.restore();x.fillStyle='#ffe3ee';x.fillRect(289,100,6,130);
    x.fillStyle='#f59abd';x.fillRect(0,372,W,120);el(x,190,398,150,22,'#7a3cff');el(x,190,395,150,21,'#9a6bff');x.strokeStyle='#ffffff50';x.lineWidth=2;x.beginPath();x.ellipse(190,395,134,16,0,0,TAU);x.stroke();
    const hip=[178,286+y],A=Math.sin(t*1.900)*.03,hL=[hip[0]-11,hip[1]],hR=[hip[0]+11,hip[1]],sh=dir(hip,to+A,78),nx=[Math.cos(to+A)*21,Math.sin(to+A)*21],sL=[sh[0]-nx[0],sh[1]-nx[1]],sR=[sh[0]+nx[0],sh[1]+nx[1]],SK='#c98455',TOP='#ff5a36',PT='#2b2f7a';
    const leg=(h,a,b,c)=>{const k=dir(h,a,54),f=dir(k,b,52);lim([h,k,f],23,c);lim([dir(k,b,40),f],16,SK);x.fillStyle='#fff';x.beginPath();x.ellipse(f[0]+(h===hL?-6:6),f[1]+5,14,7,0,0,TAU);x.fill()};leg(hL,t1,s1,'#23266a');leg(hR,t2,s2,PT);
    const arm=(s,a,b)=>{const e=dir(s,a+A,42),h=dir(e,b+A,40);lim([s,e,h],14,SK);lim([s,dir(s,a+A,22)],18,TOP);ci(x,...h,8.500,SK)};const front=i>=0&&d.m[i][0]==='neck';arm(sL,u1,f1);if(!front)arm(sR,u2,f2);
    x.strokeStyle=TOP;x.lineWidth=40+br;x.beginPath();x.moveTo(...dir(hip,to+A,6));x.lineTo(...dir(hip,to+A,64));x.stroke();lim([sL,sR],20,TOP);lim([hL,hR],27,PT);
    const nk=dir(sh,he,14),hd=dir(sh,he,37);lim([sh,nk],14,SK);x.save();x.translate(...hd);x.rotate(he);ci(x,0,-24,11,'#2a1420');ci(x,0,-3,25,'#2a1420');el(x,0,3,20,20.500,SK);x.fillStyle='#2a1420';x.beginPath();x.arc(0,-4,21,Math.PI*1.020,Math.PI*1.980);x.quadraticCurveTo(4,-8,-21,-3);x.fill();x.strokeStyle='#2a1420';x.lineWidth=2.400;x.beginPath();x.arc(-8,5,3.500,Math.PI*.1,Math.PI*.9);x.stroke();x.beginPath();x.arc(8,5,3.500,Math.PI*.1,Math.PI*.9);x.stroke();x.beginPath();x.arc(0,10,5,.3,Math.PI-.3);x.stroke();ci(x,-13,11,3.500,'#ff8a7a80');ci(x,13,11,3.500,'#ff8a7a80');x.restore();if(front)arm(sR,u2,f2);
    // the cat copies you
    const c=to>1.500?.5:to*.6+he*.5;x.save();x.translate(316,404);el(x,0,2,28,6,'#0002');x.strokeStyle='#f2a04a';x.lineWidth=7;x.beginPath();x.moveTo(18,-6);x.quadraticCurveTo(38,-8,34+Math.sin(t*2)*4,-30);x.stroke();x.rotate(c*.35);el(x,0,-17,19,20,'#ffb85c');x.rotate(c*.6);ci(x,0,-43,15,'#ffb85c');pg(x,[[-14,-48],[-12,-65],[-2,-56]],'#ffb85c');pg(x,[[14,-48],[12,-65],[2,-56]],'#ffb85c');ci(x,-5,-44,2,'#2a1420');ci(x,5,-44,2,'#2a1420');pg(x,[[-2,-40],[2,-40],[0,-37.500]],'#d8536a');x.restore()});
}});
}
