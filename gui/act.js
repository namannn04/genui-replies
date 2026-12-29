// The assistant does it: a chain after a meeting, a repeating job, a place reminder, one job on hundreds of things.
{
const sp=(v,to,k=120,c=20)=>{const s=spring(v,k,c);s.to=to;return s};
const mixc=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))))})`;
const IC={ // drawn on a 60 square
  clock:x=>{x.beginPath();x.arc(30,30,21,0,TAU);x.stroke();x.beginPath();x.moveTo(30,17);x.lineTo(30,31);x.lineTo(39,37);x.stroke()},
  note:x=>{rr(x,13,8,34,44,5);x.stroke();x.beginPath();for(const y of[20,30,40]){x.moveTo(21,y);x.lineTo(y===40?32:39,y)}x.stroke()},
  mail:x=>{rr(x,6,14,48,33,5);x.stroke();x.beginPath();x.moveTo(8,18);x.lineTo(30,34);x.lineTo(52,18);x.stroke()},
  bell:x=>{x.beginPath();x.moveTo(12,42);x.quadraticCurveTo(17,36,17,26);x.bezierCurveTo(17,6,43,6,43,26);x.quadraticCurveTo(43,36,48,42);x.closePath();x.stroke();x.beginPath();x.arc(30,46,5,0,Math.PI);x.stroke()},
  pay:x=>{rr(x,6,13,48,35,6);x.stroke();x.beginPath();x.moveTo(7,24);x.lineTo(53,24);x.moveTo(14,38);x.lineTo(26,38);x.stroke()},
  file:x=>{x.beginPath();x.moveTo(7,46);x.lineTo(7,14);x.lineTo(24,14);x.lineTo(29,21);x.lineTo(53,21);x.lineTo(53,46);x.closePath();x.stroke()}};

gui({id:'after',type:'When this happens, do that',when:'After a meeting, after a payment, after a reply',h:492,bg:'linear-gradient(170deg,#ffe07a,#ffc53d)',ink:'#1d1502',amb:'#ffdc7d',think:'Setting up the chain',hint:'Push the first domino and watch the rest',
cue:/\b(when(ever)? .+ (ends?|finish(es)?|is over|pays?|repl(y|ies))|after (the|my|this|every) (meeting|call|payment)|once .+ (ends?|pays?))\b/i,
qs:[['When the meeting ends, mail everyone the notes','All set. It starts by itself at 11:30.',{c:[['clock','#ff5a36','The meeting ends','11:30'],['note','#7a3cff','I write the notes','in a minute'],['mail','#1f6bff','Mail goes to Meera, Dev and Zoya','11:32'],['bell','#0a9a63','I remind you of the budget','tomorrow']],arm:'Waiting for 11:30'}],
['When Nova Foods pays, send a thank-you','Done. I’m watching for the payment.',{c:[['pay','#ff5a36','₹1,20,000 arrives','any day now'],['mail','#7a3cff','A thank-you mail goes out','right away'],['file','#1f6bff','The invoice is filed as paid','same minute'],['bell','#0a9a63','I tell you the good news','right after']],arm:'Watching your bank'}]],
draw(root,d){
  const x=stage(root,492),N=10,s=21,w=9,H=106,BX=62,BY=214,D=[-46,-34],ang=Array(N).fill(0),vel=Array(N).fill(0),go=Array(N).fill(false),mark=[0,3,6,9],back=sp(0,0);let state=0,own=false,seen1=false;
  html(root,`<ol class="chn">${d.c.map(c=>`<li><i style="background:${c[1]}"><svg viewBox="0 0 20 20"><path d="M5 10.4l3.400 3.400L15 7"/></svg></i><b>${c[2]}</b><span>${c[3]}</span></li>`).join('')}</ol><div class="foot"><div><b>${d.arm}</b></div><button class="pill">Test it</button></div>`);
  const li=$$('.chn li',root),bt=$('.pill',root);
  const push=()=>{if(state)return;state=1;go[0]=true;vel[0]=1.7;bt.textContent='Stand them up'},reset=()=>{state=2};bt.onclick=()=>{own=true;state===1?reset():push()};
  drag(root,(a,b,k)=>{if(k==='down'&&b<240)state===1?0:push()});
  const face=(p,f)=>{x.fillStyle=f;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill();x.strokeStyle=f;x.lineWidth=.8;x.stroke()};
  tick(root,(t,dt)=>{if(!seen1&&t>1.3){seen1=true;push()}if(seen1&&!own&&state===1&&t>6.5&&!still){own=true;reset()}
    if(state===1)for(let n=0,h=(still?.02:dt/3);n<(still?400:3);n++){for(let i=0;i<N;i++)if(go[i]){vel[i]+=8*Math.sin(ang[i]+.04)*h;ang[i]+=vel[i]*h}
      for(let i=N-1;i>=0;i--){const nx=i<N-1?ang[i+1]:null,mx=nx===null?Math.PI/2:nx+Math.asin(clamp((s*Math.cos(nx)-w)/H,-1,1));if(ang[i]>mx){ang[i]=mx;if(nx===null)vel[i]*=-.22;else{if(!go[i+1]){go[i+1]=true;vel[i+1]=Math.max(1.15,vel[i]*.8)}vel[i]=Math.min(vel[i],vel[i+1])}}}}
    if(state===2){let done=true;for(let i=0;i<N;i++){const k=Math.max(0,1-dt*(9-i*.5));ang[i]*=k;if(ang[i]>.004)done=false}if(done||still){ang.fill(0);vel.fill(0);go.fill(false);state=0;bt.textContent='Test it'}}
    mark.forEach((m,i)=>li[i].classList.toggle('ok',ang[m]>.5));
    x.clearRect(0,0,W,250);
    // floor shadow
    for(let i=N-1;i>=0;i--){const px=BX+i*s,L=20+Math.sin(ang[i])*H*.94;x.fillStyle='#8a5a001f';x.beginPath();x.moveTo(px,BY+1);x.lineTo(px+L,BY+1);x.lineTo(px+L+D[0],BY+D[1]);x.lineTo(px+D[0],BY+D[1]);x.fill()}
    for(let i=N-1;i>=0;i--){const e=t<1.2&&!still?ease((t-i*.05)*2):1,a=ang[i],S=Math.sin(a),C=Math.cos(a),px=BX+i*s,py=BY-(1-e)*160;x.globalAlpha=clamp(e*1.6);
      const P=(u,v)=>[px+(u-w)*C+v*S+0,py+(u-w)*S*1-v*C],k=mark.indexOf(i),c=k<0?null:d.c[k][1],A=P(0,0),B=P(w,0),T=P(w,H),U=P(0,H),q=p=>[p[0]+D[0],p[1]+D[1]];
      face([U,T,q(T),q(U)],c||'#fff');if(c){x.fillStyle='#ffffff4d';x.beginPath();[U,T,q(T),q(U)].forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));x.fill()}
      face([A,U,q(U),q(A)],c||'#fffaf0');face([A,B,T,U],c?'#1d1502':'#e4d3ab');if(c){x.save();x.globalAlpha*=.62;face([A,B,T,U],c);x.restore()}
      // the icon is painted on the leaning side
      x.save();const f=q(A);x.transform((A[0]-f[0])/60,(A[1]-f[1])/60,-(U[0]-A[0])/110,-(U[1]-A[1])/110,q(U)[0],q(U)[1]);
      if(c){x.translate(0,22);x.strokeStyle='#fff';x.lineWidth=4.600;IC[d.c[k][0]](x)}else{x.fillStyle='#1d1502';const dot=(a,b)=>{x.beginPath();x.arc(a,b,5,0,TAU);x.fill()};x.fillRect(9,53.500,42,2.500);const pip=[[[30,28]],[[18,16],[42,40]],[[18,16],[30,28],[42,40]],[[18,16],[42,16],[18,40],[42,40]]];pip[i%4].forEach(p=>dot(...p));pip[(i*3+1)%4].forEach(p=>dot(p[0],p[1]+53))}x.restore();x.globalAlpha=1}});
}});

const DAY=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],DL=['Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays','Sundays'];
const hm=h=>`${Math.floor(h)}:${h%1?'30':'00'}`;
gui({id:'sched',type:'Do this again and again',when:'Every Monday, twice a week, every two hours',h:462,bg:'linear-gradient(#5b1230,#2c0717)',ink:'#fff',amb:'#ffb9c9',think:'Pinning it to your week',hint:'Tap a day to add a pin, slide to change the hour',
cue:/\b(every (day|week|month|morning|evening|night|mon|tues|wednes|thurs|fri|satur|sun|two|hour)|weekly|daily|repeat|schedule (a|the|my))/i,
qs:[['Send the sales report every Monday at 9','Done. The first one goes out on 4 January.',{on:[1,0,0,0,0,0,0],h:9,rep:[0]}],['Remind me to drink water every two hours','Five times a day, only while you’re at work.',{on:[1,1,1,1,1,0,0],h:10,rep:[0,2,4,6,8]}]],
draw(root,d){
  const x=stage(root,462),on=[...d.on],R=73,CY=201,L=34,CW=(W-2*L)/7,pin=[...Array(7)].map((_,i)=>sp(0,on[i],160,13)),glow=Array(7).fill(0),tine=Array(7).fill(0),hr=sp(d.h,d.h,120,18);let h=d.h,a0=.4,lastA=a0;
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><div class="dy">${DAY.map((n,i)=>`<button aria-pressed="${!!on[i]}">${n}</button>`).join('')}</div><input type="range" min="6" max="${22-Math.max(...d.rep)}" step=".5" value="${h}" aria-label="Hour">`);
  const num=$('.num',root),sub=$('.sub',root),bt=$$('.dy button',root),inp=$('input',root);
  const say=()=>{const l=on.map((v,i)=>v?i:-1).filter(i=>i>=0),k=l.join('');num.textContent=!l.length?'Paused':k==='0123456'?'Every day':k==='01234'?'Weekdays':k==='56'?'Weekends':l.length===1?DL[l[0]]:l.length<4?l.map(i=>DAY[i]).join(', '):l.length+' days a week';num.style.fontSize=num.textContent.length>11?'37px':'';sub.textContent=!l.length?'Tap a day to start it again':d.rep.length>1?`From ${hm(h)} to ${hm(h+Math.max(...d.rep))}, every two hours`:`At ${hm(h)}, until you stop it`;inp.style.setProperty('--k',(h-6)/(inp.max-6))};say();
  bt.forEach((b,i)=>b.onclick=()=>{on[i]^=1;pin[i].to=on[i];b.setAttribute('aria-pressed',!!on[i]);say()});inp.oninput=()=>{h=+inp.value;hr.to=h;say()};
  const COMB=Math.PI*.36;// angle on the drum where pins meet the comb
  tick(root,(t,dt)=>{hr.step(dt);pin.forEach((p,i)=>{if(t>.3+i*.06)p.step(dt)});const A=still?h/24*Math.PI+1:a0+t*.62;x.clearRect(0,0,W,478);
    // cradle and shadow
    x.fillStyle='#0006';x.beginPath();x.ellipse(190,306,178,16,0,0,TAU);x.fill();
    const wood=x.createLinearGradient(0,284,0,314);wood.addColorStop(0,'#c06a3a');wood.addColorStop(1,'#6e3015');x.fillStyle=wood;rr(x,10,284,360,24,8);x.fill();
    // drum
    const g=x.createLinearGradient(0,CY-R,0,CY+R);[[0,'#6f4410'],[.16,'#d79a35'],[.32,'#fff0b8'],[.45,'#e8b04a'],[.75,'#a5691a'],[1,'#4b2a08']].forEach(c=>g.addColorStop(...c));x.fillStyle=g;rr(x,L-8,CY-R,W-2*L+16,2*R,9);x.fill();
    for(const e of[L-20,W-L+8]){const q=x.createLinearGradient(0,CY-R-7,0,CY+R+7);q.addColorStop(0,'#7a4a12');q.addColorStop(.3,'#ffe9a8');q.addColorStop(.6,'#c0832a');q.addColorStop(1,'#4b2a08');x.fillStyle=q;rr(x,e,CY-R-7,12,2*R+14,5);x.fill()}
    x.fillStyle='#d8c9a0';rr(x,2,CY-7,14,14,4);x.fill();rr(x,W-16,CY-7,14,14,4);x.fill();
    x.strokeStyle='#5a35102e';x.lineWidth=1;for(let i=1;i<7;i++){x.beginPath();x.moveTo(L+i*CW,CY-R+2);x.lineTo(L+i*CW,CY+R-2);x.stroke()}
    // engraved hour lines turn with the drum
    for(let k=0;k<24;k+=2){const a=A-(k/24)*TAU,z=Math.sin(a);if(z<0.05)continue;const y=CY-Math.cos(a)*R;x.globalAlpha=z*.42;x.strokeStyle='#5a3510';x.lineWidth=k%6?1:1.8;x.beginPath();x.moveTo(L-6,y);x.lineTo(W-L+6,y);x.stroke()}x.globalAlpha=1;
    for(let i=0;i<7;i++){const cx=L+(i+.5)*CW,v=pin[i].v;glow[i]=Math.max(0,glow[i]-dt*1.6);if(v<.02)continue;for(const r of d.rep){for(const F of[0,Math.PI]){const a=A-F-((hr.v+r)/24)*Math.PI,z=Math.sin(a),n=((a-COMB)%TAU+TAU)%TAU;if(n<.62*dt*1.6&&on[i]&&dt){tine[i]=1;glow[i]=1}if(z<-.08)continue;const y=CY-Math.cos(a)*R,ly=-Math.cos(a)*13*v,lz=z;x.fillStyle='#3a1d0555';x.beginPath();x.ellipse(cx+4,y+5,11,8*Math.max(.25,lz),0,0,TAU);x.fill();
        x.strokeStyle='#a03a1c';x.lineWidth=17*v;x.beginPath();x.moveTo(cx,y);x.lineTo(cx,y+ly);x.stroke();const c=x.createRadialGradient(cx-3,y+ly-3,1,cx,y+ly,11);c.addColorStop(0,'#ffd9c4');c.addColorStop(.4,'#ff6a4a');c.addColorStop(1,'#c8321a');x.fillStyle=c;x.beginPath();x.arc(cx,y+ly,9.500*v,0,TAU);x.fill()}}}
    // comb
    const ty=CY-Math.cos(COMB)*R;for(let i=0;i<7;i++){const cx=L+(i+.5)*CW;tine[i]*=Math.exp(-dt*5);const b=Math.sin(t*70)*tine[i]*4;const q=x.createLinearGradient(cx-15,0,cx+15,0);q.addColorStop(0,'#9aa3b5');q.addColorStop(.4,'#fff');q.addColorStop(1,'#7d879c');x.fillStyle=q;x.shadowColor='#0006';x.shadowBlur=6;x.shadowOffsetY=4;x.beginPath();x.moveTo(cx-15,300);x.lineTo(cx-9,ty+84+b);x.quadraticCurveTo(cx,ty+76+b,cx+9,ty+84+b);x.lineTo(cx+15,300);x.fill();x.shadowColor='transparent';
      if(glow[i]>0){x.globalAlpha=glow[i];const G=x.createRadialGradient(cx,ty+80,0,cx,ty+80,44);G.addColorStop(0,'#fff2b0');G.addColorStop(1,'#ffb52e00');x.fillStyle=G;x.fillRect(cx-44,ty+36,88,88);x.globalAlpha=1}bt[i].style.setProperty('--g',glow[i])}
    x.fillStyle='#565f73';rr(x,L-6,292,W-2*L+12,16,4);x.fill();for(let i=0;i<4;i++){x.fillStyle='#d5dbe8';x.beginPath();x.arc(70+i*80,300,4,0,TAU);x.fill()}});
}});

/* A small neighbourhood seen from above */
gui({id:'near',type:'Remind me when I’m there',when:'Reach home, pass a shop, leave the office',h:480,bg:'#1b2350',ink:'#fff',amb:'#b7c2ff',think:'Finding the place on the map',hint:'Drag the dot along the road',
cue:/\b(remind|tell|ping) me .*(when|once|as soon as|if) i.*(reach|get|leave|pass|arrive|am near|home|office)/i,
qs:[['Remind me to call Mum when I reach home','I’ll tell you as soon as you’re near the gate.',{k:'home',a:'Call Mum',b:'You’re home',m:900}],['Remind me to buy milk when I pass the shop','I’ll tell you before you walk past it.',{k:'shop',a:'Buy milk',b:'The shop is right here',m:640}]],
draw(root,d){
  const x=stage(root,480),I=(a,b,z=0)=>[222+(a-b)*20,122+(a+b)*11.5-z*.88],PATH=[[10.5,3.2],[10.5,5],[5,5],[5,8.500],[2.500,8.500]],seg=[];let tot=0;PATH.slice(1).forEach((p,i)=>{const q=PATH[i],l=Math.hypot(p[0]-q[0],p[1]-q[1]);seg.push([q,p,tot,l]);tot+=l});
  const at=u=>{const s=u*tot,g=seg.find(g=>s<=g[2]+g[3]+1e-6)||seg[seg.length-1],f=(s-g[2])/g[3];return[lerp(g[0][0],g[1][0],f),lerp(g[0][1],g[1][1],f)]},HOME=[1.500,8.500],u=sp(0,0,40,13),hit=sp(0,0,90,14);let mine=false,held=false,was=false;
  html(root,`<div class="nte"><i><svg viewBox="0 0 24 24"><path d="M5.500 17q1.800-2 1.800-7a4.700 4.700 0 0 1 9.400 0q0 5 1.800 7zM10 20h4"/></svg></i><div><b>${d.a}</b><span>${d.b}</span></div></div><div class="foot"><div><b class="num sm"></b><span></span></div><button class="pill">Start again</button></div>`);
  const nt=$('.nte',root),num=$('.foot .num',root),sb=$('.foot span',root);$('.pill',root).onclick=()=>{mine=false;T0=-1};let T0=-1;
  drag(root,(a,b,k)=>{if(k==='hover')return;if(k==='up'){held=false;return}held=mine=true;let best=0,m=1e9;for(let i=0;i<=120;i++){const p=I(...at(i/120)),e=Math.hypot(p[0]-a,p[1]-b);if(e<m){m=e;best=i/120}}u.to=best;u.k=120;u.c=20});
  const box=(a,b,w,l,h,c,lit)=>{const f=(p,s)=>{x.fillStyle=s;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};f([I(a,b+l),I(a+w,b+l),I(a+w,b+l,h),I(a,b+l,h)],c[1]);f([I(a+w,b),I(a+w,b+l),I(a+w,b+l,h),I(a+w,b,h)],c[2]);f([I(a,b,h),I(a+w,b,h),I(a+w,b+l,h),I(a,b+l,h)],c[0]);
    for(let r=0;r<Math.floor(h/15);r++)for(let k=0;k<2;k++){const z=5+r*15,p=.18+k*.42,on=lit>hash(a*3+r,b*5+k);x.fillStyle=on?'#ffd98a':'#0d1338';f([I(a+w*p,b+l,z),I(a+w*(p+.24),b+l,z),I(a+w*(p+.24),b+l,z+8),I(a+w*p,b+l,z+8)],x.fillStyle);f([I(a+w,b+l*p,z),I(a+w,b+l*(p+.24),z),I(a+w,b+l*(p+.24),z+8),I(a+w,b+l*p,z+8)],x.fillStyle)}};
  const tree=(a,b)=>{const p=I(a,b);x.fillStyle='#0004';x.beginPath();x.ellipse(p[0]+3,p[1]+1,9,4,0,0,TAU);x.fill();x.fillStyle='#1c6b57';x.beginPath();x.arc(p[0],p[1]-13,9,0,TAU);x.fill();x.fillStyle='#2f9576';x.beginPath();x.arc(p[0]-2,p[1]-16,6,0,TAU);x.fill()};
  const B=[];for(const[a,b,w,l,h]of[[.4,.4,2.200,2,52],[3.400,.3,2,2.400,76],[6.400,.5,2.300,2,46],[7.900,2.900,1.500,1.300,30],[.5,3.400,2,2.200,38],[3.300,3.300,1,1,22],[6.300,6.200,2.100,2,60],[9.200,6.400,2,2.200,40],[6.300,9,2,1.800,34],[9.100,9.500,2,1.600,54],[.6,5.900,1.700,1.300,26]])B.push([a,b,w,l,h]);
  tick(root,(t,dt)=>{if(!mine){if(T0<0){T0=t;if(t>1){u.v=u.to=0}}u.k=9;u.c=6;if(still)u.v=1;u.to=t-T0>.9||still?1:0}const v=clamp(u.step(dt)),p=at(v),left=(1-v)*tot,near=left<2.700,m=Math.round(left/tot*d.m/10)*10;hit.to=near?1:0;hit.step(dt);if(still)hit.v=hit.to;const h=clamp(hit.v);
    roll(num,m?m+' m':'Here');sb.textContent=near?'Inside the circle':'You, still on the way';nt.style.transform=`translateY(${(1-hit.v)*-130}px) scale(${lerp(.85,1,h)})`;
    const g=x.createLinearGradient(0,0,0,480);g.addColorStop(0,'#2b2f78');g.addColorStop(1,'#141a45');x.fillStyle=g;x.fillRect(0,0,W,480);
    const tile=(a,b,w,l,c)=>{x.fillStyle=c;x.beginPath();[I(a,b),I(a+w,b),I(a+w,b+l),I(a,b+l)].forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()};tile(-6,-6,26,26,'#28326f');tile(-.2,-.2,12,12,'#2f3c80');
    x.strokeStyle='#46539e';x.lineWidth=17;const road=l=>{x.beginPath();l.forEach((q,i)=>i?x.lineTo(...I(...q)):x.moveTo(...I(...q)));x.stroke()};road([[10.5,-6],[10.5,18]]);road([[-6,5],[18,5]]);road([[5,-6],[5,18]]);road([[2.500,8.500],[5,8.500]]);
    x.strokeStyle='#8f9cff';x.lineWidth=4;x.setLineDash([1,9]);x.lineDashOffset=-t*14;road(PATH);x.setLineDash([]);x.strokeStyle='#ffd257';x.lineWidth=5;x.beginPath();x.moveTo(...I(...PATH[0]));for(let i=1;i<=60*v;i++)x.lineTo(...I(...at(i/60)));x.lineTo(...I(...p));x.stroke();
    // the circle that wakes the reminder
    const c=I(...HOME),puls=(t*.5)%1;for(const[r,o]of[[1,.28],[puls,.35*(1-puls)]]){x.fillStyle=`rgba(${near?'116,240,180':'150,170,255'},${o})`;x.beginPath();x.ellipse(c[0],c[1],80*r,46*r,0,0,TAU);x.fill()}x.strokeStyle=near?'#74f0b4':'#a9b7ff';x.lineWidth=2.500;x.beginPath();x.ellipse(c[0],c[1],80,46,0,0,TAU);x.stroke();
    const C=[['#6272c9','#4654a6','#36428a'],['#7d6ad0','#5d4bae','#483a8e'],['#4f8fc9','#3a6fa6','#2c578a']],all=[...B.map((b,i)=>[b[0]+b[2]+b[1]+b[3]-.8,()=>box(...b,C[i%3],.45)]),...[[3,2.900],[8.900,4.100],[4.300,6.500],[3.800,10.300],[8.900,8.400],[5.900,3.900],[2.700,5.700],[.6,10.800],[11.700,3],[11.700,8]].map(q=>[q[0]+q[1],()=>tree(...q)]),
      [11,()=>{const w=mixc([255,236,214],[255,240,205],h),q=(p,s)=>{x.fillStyle=s;x.beginPath();p.forEach((r,i)=>i?x.lineTo(...r):x.moveTo(...r));x.closePath();x.fill()};const a=.5,b=7.600,W2=1.900,L2=1.800,z=30;q([I(a,b+L2),I(a+W2,b+L2),I(a+W2,b+L2,z),I(a,b+L2,z)],w);q([I(a+W2,b),I(a+W2,b+L2),I(a+W2,b+L2,z),I(a+W2,b+L2/2,z+26),I(a+W2,b,z)],'#e2c3a5');
        if(d.k==='home'){q([I(a-.15,b+L2+.2,z-3),I(a+W2+.15,b+L2+.2,z-3),I(a+W2+.15,b+L2/2,z+28),I(a-.15,b+L2/2,z+28)],'#ff6a4a');q([I(a+W2+.15,b-.2,z-3),I(a+W2+.15,b+L2/2,z+28),I(a+W2,b+L2/2,z+22),I(a+W2,b-.05,z-2)],'#c8432a')}else{q([I(a,b,z+12),I(a+W2,b,z+12),I(a+W2,b+L2,z+12),I(a,b+L2,z+12)],'#fff');q([I(a+W2,b,z-2),I(a+W2,b+L2,z-2),I(a+W2,b+L2,z+12),I(a+W2,b,z+12)],'#0fa968');for(let i=0;i<6;i++)q([I(a+W2*i/6,b+L2,z),I(a+W2*(i+1)/6,b+L2,z),I(a+W2*(i+1)/6,b+L2+.6,z-11),I(a+W2*i/6,b+L2+.6,z-11)],i%2?'#fff':'#0fa968')}
        const win=mixc([70,80,140],[255,200,80],h);q([I(a+.35,b+L2,8),I(a+.85,b+L2,8),I(a+.85,b+L2,21),I(a+.35,b+L2,21)],win);q([I(a+W2,b+.35,8),I(a+W2,b+.8,8),I(a+W2,b+.8,21),I(a+W2,b+.35,21)],win);q([I(a+1.150,b+L2,0),I(a+1.600,b+L2,0),I(a+1.600,b+L2,20),I(a+1.150,b+L2,20)],'#7a3a20');if(h>.05){const o=I(a+1,b+L2,14),G=x.createRadialGradient(...o,2,...o,60);G.addColorStop(0,`rgba(255,205,96,${.55*h})`);G.addColorStop(1,'rgba(255,205,96,0)');x.fillStyle=G;x.fillRect(o[0]-60,o[1]-60,120,120)}}],
      [p[0]+p[1]+.4,()=>{const q=I(...p),bob=Math.abs(Math.sin(t*5))*(Math.abs(u.s)>.02?5:0);x.fillStyle='#0006';x.beginPath();x.ellipse(q[0],q[1]+1,11,5,0,0,TAU);x.fill();x.fillStyle='#ffd25740';x.beginPath();x.ellipse(q[0],q[1],20,10,0,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(q[0],q[1]-14-bob,13,0,TAU);x.fill();x.fillStyle='#ff5a36';x.beginPath();x.arc(q[0],q[1]-14-bob,9,0,TAU);x.fill()}]].sort((a,b)=>a[0]-b[0]);all.forEach(o=>o[1]());
    const f=x.createLinearGradient(0,370,0,480);f.addColorStop(0,'#141a4500');f.addColorStop(.45,'#141a45e6');f.addColorStop(1,'#141a45');x.fillStyle=f;x.fillRect(0,370,W,110)});
}});

gui({id:'bulk',type:'Do it to all of them',when:'Hundreds of mails, photos, files or requests',h:488,bg:'linear-gradient(#e6ecff,#c9d6ff)',ink:'#0b1440',amb:'#c4d2ff',think:'Going through all of them',hint:'Tap a pile to take it back out',
cue:/\b(clean up my|all my (photos|files|mails|emails)|sort (all|my)|inbox|everyone who|bulk|unsubscribe|archive)\b/i,
qs:[['Clean up my inbox','412 mails sorted. Only 33 need you.',{n:[318,61,33],l:['Archived','Unsubscribed','Need you'],c:['#5b7cff','#ff7a5c','#0b1440'],s:'mail',w:'mails'}],['Sort all my photos from this year','320 photos in three albums.',{n:[186,94,40],l:['Goa','Family','Blurry'],c:['#00a88f','#ff9d2e','#8c93ab'],s:'photo',w:'photos'}]],
draw(root,d){
  const x=stage(root,488),T=d.n.reduce((a,b)=>a+b),out=[false,false,false],P=[],CX=[72,190,308],per=6,BY=412;let k=0;
  d.n.forEach((n,g)=>{const m=Math.round(n/T*250);for(let i=0;i<m;i++)P.push({g,i,r:hash(k++,3)})});P.sort((a,b)=>a.r-b.r);P.forEach((p,j)=>{const a=hash(j,1)*TAU,r=Math.sqrt(hash(j,2));p.hx=190+Math.cos(a)*r*158;p.hy=226+Math.sin(a)*r*96;p.x=p.hx;p.y=p.hy-260-hash(j,9)*200;p.vx=p.vy=0;p.a=(hash(j,4)-.5)*2.400;p.ta=p.a;p.d=1.250+j*.011;const c=Math.floor(p.i/per),h=p.i%per;p.tx=CX[p.g]-40+h*16+(c%2)*3;p.ty=BY-9-c*8.500;p.j=j});
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><div class="pls">${d.l.map((l,i)=>`<button aria-pressed="true" style="--c:${d.c[i]}"><b>${d.n[i]}</b><span>${l}</span></button>`).join('')}</div>`);
  const num=$('.num',root),sub=$('.sub',root),bt=$$('.pls button',root),t0=[0,0,0];let now=0;bt.forEach((b,i)=>b.onclick=()=>{out[i]=!out[i];t0[i]=now;b.setAttribute('aria-pressed',!out[i])});let mx=null;drag(root,(a,b,k)=>{mx=k==='up'?null:[a,b]});
  tick(root,(t,dt)=>{now=t;x.clearRect(0,0,W,488);let home=[0,0,0],cnt=[0,0,0];
    for(let i=0;i<3;i++){x.fillStyle='#0b14401a';rr(x,CX[i]-54,BY-2,108,10,5);x.fill()}
    const draw=[...P].sort((a,b)=>(a.s?0:1)-(b.s?0:1)||(a.s?a.i-b.i:0));
    for(const p of draw){cnt[p.g]++;const sorted=!out[p.g]&&t>(t0[p.g]?t0[p.g]+p.i*.006:p.d),tx=sorted?p.tx:p.hx+Math.sin(t*.7+p.j)*5,ty=sorted?p.ty:p.hy+Math.cos(t*.6+p.j*1.300)*5;p.s=sorted;
      if(still){p.x=tx;p.y=ty;p.a=sorted?0:p.ta}else{const K=sorted?52:26,C=sorted?11:7.500;let ax=(tx-p.x)*K-p.vx*C,ay=(ty-p.y)*K-p.vy*C;if(sorted){const q=tx-p.x,w=ty-p.y,D=Math.hypot(q,w);if(D>30){ax+=-w*9;ay+=q*9*(p.g-1||.4)}}else if(mx){const q=p.x-mx[0],w=p.y-mx[1],D=Math.hypot(q,w)+1;if(D<70){ax+=q/D*2600;ay+=w/D*2600}}p.vx+=ax*dt;p.vy+=ay*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a=lerp(p.a,sorted?0:p.ta,1-Math.exp(-dt*7))}
      if(sorted&&Math.abs(p.y-p.ty)<14)home[p.g]++;
      const w=d.s==='mail'?21:20,h=d.s==='mail'?14:16,f=sorted?.86:1;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(f,f);x.fillStyle='#0b144026';rr(x,-w/2+1,-h/2+2.500,w,h,2.500);x.fill();
      if(d.s==='mail'){x.fillStyle='#fff';rr(x,-w/2,-h/2,w,h,2.500);x.fill();x.strokeStyle=d.c[p.g];x.lineWidth=1.700;x.beginPath();x.moveTo(-w/2+1.500,-h/2+2);x.lineTo(0,1.500);x.lineTo(w/2-1.500,-h/2+2);x.stroke();if(p.j%4===0){x.fillStyle=d.c[p.g];rr(x,-w/2,-h/2,w,h,2.500);x.fill();x.strokeStyle='#fff';x.beginPath();x.moveTo(-w/2+1.500,-h/2+2);x.lineTo(0,1.500);x.lineTo(w/2-1.500,-h/2+2);x.stroke()}}
      else{x.fillStyle='#fff';rr(x,-w/2,-h/2,w,h,2.500);x.fill();x.fillStyle=d.c[p.g];x.globalAlpha=.35+hash(p.j,6)*.65;x.fillRect(-w/2+2,-h/2+2,w-4,h-4);x.globalAlpha=1;x.fillStyle='#fff';x.beginPath();x.moveTo(-w/2+2,h/2-2);x.lineTo(-2,-1);x.lineTo(2,3);x.lineTo(5,0);x.lineTo(w/2-2,h/2-2);x.globalAlpha=.6;x.fill();x.beginPath();x.arc(4,-4,1.800,0,TAU);x.fill()}
      x.restore()}
    const left=T-d.n.reduce((s,n,g)=>s+Math.round(n*home[g]/cnt[g]),0);roll(num,left);sub.textContent=left?`${d.w} left to sort`:`left. All ${T} ${d.w} have a place`});
}});
}
