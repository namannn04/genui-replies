// Time and body: sleep, timer, day, breathing.
{
const CO=['#ffb199','#b48cff','#6d5cff','#4d3ff2'],NM=['Awake','REM','Light','Deep'],font=(s,w=600)=>`${w} ${s}px "Host Grotesk",sans-serif`;
gui({id:'sleep',type:'How have I been doing?',when:'Sleep, steps, habits, anything you track',h:420,bg:'#100b2e',ink:'#fff',amb:'#cdc4ff',think:'Reading your week',hint:'Tap a night to unfold it, tap again to go back',
cue:/\b(sleep|slept|how have i|steps|habits?|heart rate|workouts?)\b/i,
qs:[['How did I sleep this week?','Better than last week. Friday was the short one.',{n:[[23.2,7.4],[22.9,7.9],[23.6,7.1],[23.1,7.6],[25.4,5.1],[24.6,8.2],[23,8.1]]}],['Did I sleep enough last night?','Yes, just over eight hours and plenty of it deep.',{open:6,n:[[24.1,6.4],[23.9,6.9],[23.6,7.1],[24.4,6.2],[24.8,6.1],[24.2,7.7],[23,8.1]]}]],
draw(root,d){
  const x=stage(root,420),N=44,days='Mon Tue Wed Thu Fri Sat Sun'.split(' '),hm=h=>`${Math.floor(h)}h ${String(Math.round(h%1*60)).padStart(2,'0')}m`,ck=h=>{h=(h+24)%24;return`${(Math.floor(h)+11)%12+1}:${String(Math.round(h%1*59)).padStart(2,'0')} ${h<12?'am':'pm'}`};
  const stg=(n,i)=>{const p=i/N,c=Math.sin(p*4.6*TAU*.98-1.1);if(i<1||i>N-2||hash(n,i)>.965)return 0;return c<-.25&&p<.62?3:c>.55&&p>.18?1:2};
  html(root,`<div class="top"><b class="num"></b><div><b class="nm"></b><span class="sub"></span></div></div>`);const num=$('.num',root),nm=$('.nm',root),sub=$('.sub',root);
  let sel=-1,lastSel=0;const m=spring(0,46,12.5),lift=days.map(()=>spring(0,200,20)),avg=d.n.reduce((s,n)=>s+n[1],0)/7;
  const set=k=>{sel=k;if(k>=0)lastSel=k;m.to=k>=0?1:0;roll(num,hm(k<0?avg:d.n[k][1]));nm.textContent=k<0?'a night':days[k];sub.textContent=k<0?'average this week':'asleep'};set(-1);
  drag(root,(a,b,k)=>{if(k==='down'&&b>100)set(sel>=0?-1:clamp(Math.floor((a-20)/49),0,6))});
  const Y=h=>126+(h-22)/11.2*238;let auto=false;
  tick(root,(t,dt)=>{if(!auto&&d.open!=null&&t>1.5){auto=true;set(d.open)}const M=m.step(dt),g=x.createLinearGradient(0,0,0,420);g.addColorStop(0,'#0d0828');g.addColorStop(.62,'#251a63');g.addColorStop(1,'#5b3a92');x.fillStyle=g;x.fillRect(0,0,W,420);
    for(let i=0;i<46;i++){x.fillStyle=`rgba(255,255,255,${.12+.4*hash(i,5)*(.5+.5*Math.sin(t*1.4+i))})`;x.beginPath();x.arc(hash(i)*W,hash(i,2)*250,.5+hash(i,3),0,TAU);x.fill()}
    x.font=font(13,500);x.textAlign='left';x.fillStyle=`rgba(255,255,255,${.55*clamp(M*2-1)})`;NM.forEach((n,i)=>x.fillText(n,22,175+i*54));
    d.n.forEach((n,k)=>{const me=k===lastSel,f=me?1:1-clamp(M*1.6),cx=20+k*49+24,up=ease((t-.1-k*.06)/.8);if(f<.01)return;x.globalAlpha=f;
      const y0=Y(n[0]),H=n[1]/11.2*238*up;
      if(!me||M<.02){const G=x.createLinearGradient(0,y0,0,y0+H);G.addColorStop(0,'#8f7bff');G.addColorStop(.55,'#5b4bf0');G.addColorStop(1,'#ffb199');x.fillStyle=G;rr(x,cx-13,y0,26,H,13);x.fill()}
      else for(let i=0;i<N;i++){const s=stg(k,i),e=smooth(M*1.7-i/N*.7),sx=cx-13,sy=y0+H*i/N,w=278/N,ex=78+i*w,ey=158+s*54,h=lerp(H/N+1.2,24,e);x.fillStyle=CO[s];{const pv=i?stg(k,i-1):-1,nx=i<N-1?stg(k,i+1):-1,L=lerp(i?0:13,pv===s?0:7,e),R=lerp(i===N-1?13:0,nx===s?0:7,e),T0=lerp(i?0:13,pv===s?0:7,e),B0=lerp(i===N-1?13:0,nx===s?0:7,e),lw=lerp(26,w+(nx===s?.8:0),e);x.beginPath();e<.5?x.roundRect(lerp(sx,ex,e),lerp(sy,ey,e),lw,h,[T0,T0,B0,B0]):x.roundRect(lerp(sx,ex,e),lerp(sy,ey,e),lw,h,[Math.min(L,w),Math.min(R,w),Math.min(R,w),Math.min(L,w)])}x.fill();
        if(i<N-1&&e>.7){const s2=stg(k,i+1);if(s2!==s){x.globalAlpha=(e-.7)*1.1;x.fillStyle=CO[Math.min(s,s2)];const a=158+Math.min(s,s2)*54+12,b=158+Math.max(s,s2)*54+12;x.fillRect(ex+w-.8,a,1.6,b-a);x.globalAlpha=f}}}
      x.globalAlpha=f*(1-clamp(M*2));x.textAlign='center';x.fillStyle=k===6?'#fff':'rgba(255,255,255,.62)';x.font=font(14);x.fillText(days[k],cx,398);x.globalAlpha=1});
    if(M>.5){x.globalAlpha=M*2-1;x.textAlign='left';x.font=font(14);x.fillStyle='#fff';const n=d.n[lastSel];x.fillText(ck(n[0]),78,398);x.textAlign='right';x.fillText(ck(n[0]+n[1]),356,398);x.globalAlpha=1}});
}});

gui({id:'timer',type:'Remind me in a bit',when:'Timers, cooking, naps, countdowns',h:440,bg:'#ff5a1f',ink:'#fff',amb:'#ffc4a8',think:'Winding it up',hint:'Drag around the dial to change the time',
cue:/\b(timer|countdown|remind me in|nap|minutes?|mins?|boil)\b/i,parse:q=>{const m=q.match(/(\d+)\s*(min|sec|hour|hr)?/i);if(!m)return;const s=clamp(m[1]*(/^sec/i.test(m[2])?1:/^h/i.test(m[2])?3600:60),5,3600);return[`Done. I’ll tell you when it’s time.`,{s,l:'Timer'}]},
qs:[['Boil eggs, how long?','Nine minutes for firm yolks. I’ve started the timer.',{s:540,l:'Eggs'}],['Wake me from a nap in 20 minutes','Sleep well. I’ll wake you gently.',{s:1200,l:'Nap'}]],
draw(root,d){
  const x=stage(root,440),CX=190,CY=190,m=spring(0,50,12.5);m.to=d.s;let run=!still,last,held=false,done=0,vis=0;
  html(root,`<div class="mid"><span>${d.l}</span><b class="num"></b></div><button class="pill mid2">Pause</button>`);const num=$('.num',root),bt=$('.pill',root);
  bt.onclick=()=>{if(m.to<1)m.to=d.s;run=!run;done=0;bt.textContent=run?'Pause':'Start'};if(still)bt.textContent='Start';
  drag(root,(a,b,k)=>{const g=Math.atan2(a-CX,CY-b);if(k==='down'){held=true;last=g;m.k=300;m.c=32}else if(k==='move'){let e=g-last;e-=Math.round(e/TAU)*TAU;m.to=clamp(m.to+e/TAU*3600,0,3600);last=g}else if(k==='up'){held=false;m.to=Math.round(m.to/15)*15}});
  tick(root,(t,dt)=>{if(run&&!held&&t>1.3){m.to=Math.max(0,m.to-dt);if(m.to<=0&&!done){done=t;run=false;bt.textContent='Again'}}
    const v=clamp(m.step(dt),0,3600),A=v/3600*TAU;x.clearRect(0,0,W,440);
    const g=x.createRadialGradient(CX,CY-60,20,CX,CY,300);g.addColorStop(0,'#ff7a35');g.addColorStop(1,'#f2440c');x.fillStyle=g;x.fillRect(0,0,W,440);
    x.save();x.shadowColor='#8a1c0080';x.shadowBlur=34;x.shadowOffsetY=20*2;x.fillStyle='#fff8f2';x.beginPath();x.arc(CX,CY,164,0,TAU);x.fill();x.restore();
    const f=x.createLinearGradient(0,CY-164,0,CY+164);f.addColorStop(0,'#ffffff');f.addColorStop(1,'#f3e6dc');x.fillStyle=f;x.beginPath();x.arc(CX,CY,164,0,TAU);x.fill();
    // the time left is a solid wedge of colour, like a kitchen timer
    if(A>.001){x.fillStyle='#ff5a1f';x.beginPath();x.moveTo(CX,CY);x.arc(CX,CY,138,-Math.PI/2,-Math.PI/2+A);x.fill()}
    for(let i=0;i<120;i++){const a=i/120*TAU,big=i%10===0;let di=Math.abs(a-A);di=Math.min(di,TAU-di);const n=Math.exp(-di*di*60),l=(big?11:6)+n*9,w=done?Math.sin((t-done)*9-i*.3)*3*Math.exp(-(t-done)*.6):0,s=Math.sin(a),c=-Math.cos(a),r=158+w;x.strokeStyle=a<=A?'#ff5a1f':'#2a120a';x.globalAlpha=a<=A?1:big?.7:.28;x.lineWidth=big?2.6:1.7;x.beginPath();x.moveTo(CX+s*r,CY+c*r);x.lineTo(CX+s*(r-l),CY+c*(r-l));x.stroke()}x.globalAlpha=1;
    x.save();x.translate(CX,CY);x.rotate(A);x.shadowColor='#5a140055';x.shadowBlur=12;x.shadowOffsetY=8;x.fillStyle='#1c0d08';rr(x,-3.5,-150,7,80,4);x.fill();x.restore();
    x.save();x.shadowColor='#5a140060';x.shadowBlur=30;x.shadowOffsetY=20;x.fillStyle='#1c0d08';x.beginPath();x.arc(CX,CY,84,0,TAU);x.fill();x.restore();const k=x.createLinearGradient(0,CY-84,0,CY+84);k.addColorStop(0,'#3a2018');k.addColorStop(1,'#140805');x.fillStyle=k;x.beginPath();x.arc(CX,CY,82,0,TAU);x.fill();
    const S=Math.ceil(v-.02);roll(num,`${Math.floor(S/60)}:${String(S%60).padStart(2,'0')}`)});
}});

gui({id:'day',type:'Make it fit in my day',when:'Schedules, plans, finding a free slot',h:430,bg:'#fff',ink:'#0b0f1c',amb:'#bfeed8',think:'Moving things around',hint:'Drag anything. The rest makes room',
cue:/\b(fit in|find time|my day|schedule|calendar|free time|tomorrow look|meetings?|slot)\b/i,
qs:[['Can I fit in a gym hour today?','Yes. I moved one call, and you’re free at 5.',{add:['Gym',17,1,'#0fa968'],mv:[3,18.5],e:[['Standup',9,.75,'#2456ff'],['Design review',10.5,1.5,'#8a5bff'],['Lunch with Ira',13,1,'#ff8a00'],['Call with Meera',17,1,'#2456ff']]}],
['Find time to finish my deck today','Two quiet hours from 2. I’ve blocked them.',{add:['Finish the deck',14,2,'#ff4d2e'],mv:[2,16.5],e:[['Standup',9,.75,'#2456ff'],['Dentist',11,1.25,'#0fa968'],['1:1 with Kabir',14.5,.75,'#8a5bff'],['Pick up Tara',18.5,.75,'#ff8a00']]}]],
draw(root,d){
  const y=h=>24+(h-8.5)*35.6,ev=d.e.map((e,i)=>({n:e[0],at:e[1],len:e[2],c:e[3],s:spring(y(e[1]),130,15.5)})),clk=h=>`${(Math.floor(h)+11)%12+1}${h%1?':'+String(Math.round(h%1*60)).padStart(2,'0'):''}`;
  html(root,`${[9,11,13,15,17,19].map(h=>`<i class="ln" style="top:${y(h)}px"><span>${(h+11)%12+1} ${h<12?'am':'pm'}</span></i>`).join('')}<div class="evs"></div>`);const box=$('.evs',root);
  const mk=(e,i)=>{const b=document.createElement('div');b.className=e.len<1?'ev sm':'ev';b.style.cssText=`height:${e.len*35.6-4}px;background:${e.c};--d:${i*70}ms`;b.innerHTML=`<b>${e.n}</b><span></span>`;box.append(b);e.el=b;e.z=spring(1,300,18);e.lab=$('span',b)};ev.forEach(mk);
  const time=e=>{const s=`${clk(e.at)} to ${clk(e.at+e.len)}`;if(e.lab.textContent!==s)e.lab.textContent=s};
  const push=k=>{const o=ev.slice().sort((a,b)=>a.at-b.at||(a===k?-1:1)),i=o.indexOf(k);for(let j=i+1;j<o.length;j++)o[j].at=Math.max(o[j].at,o[j-1].at+o[j-1].len);let lim=o.length?19.75:0;for(let j=o.length-1;j>=0;j--){o[j].at=Math.min(o[j].at,lim-o[j].len);lim=o[j].at}lim=8.75;for(const e of o){e.at=Math.max(e.at,lim);lim=e.at+e.len}ev.forEach(e=>{if(e!==k||!hold)e.s.to=y(e.at)})};
  let hold=null,off=0,added=false;
  drag(root,(a,b,k)=>{if(k==='down'){hold=a>70&&ev.find(e=>b>=e.s.v&&b<=e.s.v+e.len*35.6)||null;if(hold){off=b-hold.s.v;hold.z.to=1.04;hold.el.classList.add('up')}}else if(k==='move'&&hold){hold.s.v=hold.s.to=clamp(b-off,10,410-hold.len*35.6);hold.s.s=0;hold.at=Math.round(((hold.s.v-24)/35.6+8.5)*4)/4;push(hold)}else if(k==='up'&&hold){const h=hold;h.z.to=1;h.el.classList.remove('up');hold=null;push(h)}});
  tick(root,(t,dt)=>{if(!added&&t>1.5){added=true;const m=ev[d.mv[0]];m.at=d.mv[1];m.s.to=y(m.at);if(still)m.s.v=m.s.to;const e={n:d.add[0],at:d.add[1],len:d.add[2],c:d.add[3],s:spring(y(d.add[1]),130,15.5)};ev.push(e);mk(e,0);e.el.classList.add('new');e.z.v=still?1:.6}
    for(const e of ev){e.s.step(dt);e.z.step(dt);e.el.style.transform=`translateY(${e.s.v}px) scale(${e.z.v})`;time(e)}});
}});

gui({id:'breathe',type:'I’m not feeling great',when:'Stress, nerves, a bad day, can’t sleep',h:420,bg:'#04231f',ink:'#eafff8',amb:'#b5ece0',think:'I’m here',hint:'Follow it for a minute',
cue:/\b(interview|stress(ed)?|anxious|anxiety|nervous|panic|overwhelm\w*|calm me|breathe|can.?t sleep|feeling (low|sad|bad))\b/i,
qs:[['I’m really stressed','Let’s slow down first. Breathe with this.',{p:[4,2,6]}],['I have an interview in ten minutes','You’re ready. Steady your breath with me.',{p:[4,4,4]}]],
draw(root,d){
  const x=stage(root,420),[a,b,c]=d.p,T=a+b+c;html(root,`<div class="mid"><b class="num sm"></b></div><div class="beats">${[['In',a],['Hold',b],['Out',c]].map(q=>`<div style="flex:${q[1]}"><i></i><span>${q[0]} ${q[1]}</span></div>`).join('')}</div>`);
  const w=$('.num',root),bs=$$('.beats i',root);let lab='';
  tick(root,(t,dt)=>{const k=(t+T-.2)%T,o=k<a?smooth(k/a):k<a+b?1:1-smooth((k-a-b)/c),L=k<a?'Breathe in':k<a+b?'Hold':'Let it out';if(L!==lab){lab=L;w.textContent=L;w.animate?.([{opacity:0},{opacity:1}],{duration:still?0:500})}
    const g=x.createRadialGradient(190,190,10,190,190,300);g.addColorStop(0,`rgb(${lerp(8,20,o)},${lerp(70,132,o)},${lerp(62,112,o)})`);g.addColorStop(1,'#031b18');x.globalCompositeOperation='source-over';x.fillStyle=g;x.fillRect(0,0,W,420);
    x.globalCompositeOperation='lighter';const n=54;x.lineWidth=1.15;for(let i=0;i<n;i++){const an=i/n*TAU+t*.05,r=lerp(24,72,o),R=lerp(42,82,o);const hu=i/n;x.strokeStyle=`hsla(${lerp(150,195,.5+.5*Math.sin(hu*TAU+t*.3))},85%,${lerp(58,68,o)}%,${lerp(.34,.42,o)})`;x.beginPath();x.ellipse(190+Math.cos(an)*r,190+Math.sin(an)*r,R,R*lerp(.55,.82,o),an+lerp(.9,.2,o),0,TAU);x.stroke()}
    x.globalCompositeOperation='source-over';const q=x.createRadialGradient(190,190,0,190,190,78);q.addColorStop(0,'rgba(3,30,26,.95)');q.addColorStop(.55,'rgba(3,30,26,.8)');q.addColorStop(1,'rgba(3,30,26,0)');x.fillStyle=q;x.fillRect(100,100,180,180);
    [[0,a],[a,b],[a+b,c]].forEach(([s,l],i)=>bs[i].style.setProperty('--w',clamp((k-s)/l)))});
}});
}
