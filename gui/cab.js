// Live tracking: a small city in perspective, with the camera following the car.
gui({id:'cab',type:'Where is it right now?',when:'Cabs, food orders, parcels, a friend on the way',h:420,bg:'#dfe5ee',ink:'#0c1424',amb:'#cfd9ea',think:'Finding your ride',hint:'Drag to look around',
cue:/\b(where('?s| is)|track|arriv\w*|cab|parcel|order|delivery|on the way|how far is (my|the))\b/i,
qs:[['Where’s my cab?','Almost here. Two turns away, about 4 minutes.',{min:4,who:'Ramesh, white Dzire',sub:'DL 1C AB 4821',car:'#ffffff',line:'#1f5bff'}],
['How far is my biryani?','It has left the kitchen, 7 minutes to go.',{min:7,who:'Biryani for two',sub:'Hot, with extra raita',car:'#ff5a1f',line:'#ff5a1f'}],
['Is Meera on the way?','Yes, she’s sharing her trip. 9 minutes.',{min:9,who:'Meera',sub:'Shared until she arrives',car:'#13a06f',line:'#0f9c6b'}]],
draw(root,d){
  const x=stage(root,420),S=10,path=[[0,0],[0,4],[2,4],[2,7],[-1,7],[-1,11],[1,11],[1,14]].map(p=>p.map(v=>v*S));
  html(root,`<div class="top"><b class="num"></b><div><b>min</b><span>to your door</span></div></div><div class="sheet"><i style="background:${d.line}"></i><div><b>${d.who}</b><span>${d.sub}</span></div></div>`);const num=$('.num',root);
  // rounded path
  const pts=[];path.forEach((p,i)=>{if(!i||i===path.length-1){pts.push(p);return}const a=path[i-1],b=path[i+1],u=(q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[p[0]+(q[0]-p[0])/l*3,p[1]+(q[1]-p[1])/l*3]},s=u(a),e=u(b);for(let k=0;k<=8;k++){const f=k/8;pts.push([lerp(lerp(s[0],p[0],f),lerp(p[0],e[0],f),f),lerp(lerp(s[1],p[1],f),lerp(p[1],e[1],f),f)])}});
  const len=[0];for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const L=len.at(-1);
  const at=s=>{s=clamp(s,0,L);let i=1;while(i<len.length-1&&len[i]<s)i++;const f=(s-len[i-1])/(len[i]-len[i-1]);return[lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f)]};
  const look=spring(0,60,13),yaw=spring(0,9,6);let px,first=true,cam=[0,0];
  drag(root,(a,b,k)=>{if(k==='down')px=a;if(k==='move'){look.to=clamp(look.to-(a-px)/120,-1.4,1.4);px=a}if(k==='up')look.to=0});
  const near=(X,Y)=>{let m=99;for(let i=0;i<pts.length-1;i+=2){m=Math.min(m,Math.hypot(pts[i][0]-X,pts[i][1]-Y))}return m};
  const rgb=(c,f)=>{const F=[223,229,238];return`rgb(${c.map((v,i)=>lerp(v,F[i],f)|0)})`},hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  tick(root,(t,dt)=>{const T=(t*.028+.1)%1,s=T*L*.94,p=at(s),q=at(s+2.4),o=at(s-1.2);let hd=Math.atan2(q[0]-o[0],q[1]-o[1]);
    let dy=hd-yaw.to;dy-=Math.round(dy/TAU)*TAU;yaw.to+=dy;if(first){yaw.v=yaw.to-.9;first=false;cam=p}yaw.step(dt);look.step(dt);cam=cam.map((v,i)=>Math.abs(v-p[i])>20?p[i]:lerp(v,p[i],1-Math.exp(-dt*5)));
    const A=yaw.v*.75+look.v+.42,ca=Math.cos(A),sa=Math.sin(A),pi=.86,cp=Math.cos(pi),sp=Math.sin(pi),D=lerp(70,29,ease(t/2));
    const P=(X,Y,Z=0)=>{const a=X-cam[0],b=Y-cam[1],u=a*ca-b*sa,v=a*sa+b*ca,w=D+v*cp-Z*sp;return[190+u*430/w,238-(v*sp+Z*cp)*430/w,w]};
    const poly=(P4,c)=>{x.fillStyle=c;x.beginPath();P4.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()};
    x.fillStyle='#dfe5ee';x.fillRect(0,0,W,420);
    const gx=Math.round(cam[0]/S),gy=Math.round(cam[1]/S),B=[];
    for(let i=-6;i<6;i++)for(let j=-6;j<8;j++){const X=(gx+i)*S,Y=(gy+j)*S,m=1.35,c=P(X+S/2,Y+S/2);if(c[2]<8)continue;const f=smooth((c[2]-52)/46),park=hash(gx+i,gy+j)>.84;
      poly([P(X+m,Y+m),P(X+S-m,Y+m),P(X+S-m,Y+S-m),P(X+m,Y+S-m)],rgb(park?[183,220,178]:[236,240,246],f));
      if(park){for(let k=0;k<4;k++){const a=X+2.6+hash(i+gx,k+gy*7)*5,b=Y+2.6+hash(k,gx+i+gy*3)*5;B.push({c:P(a,b)[2],tree:[a,b],f})}}
      else{const n=hash(gx+i,(gy+j)*3)>.5?2:1;for(let k=0;k<n;k++){const w=n>1?3.1:6.6,a=X+1.75+k*3.5,b=Y+1.75,far=Math.abs(X+5-cam[0])+Math.abs(Y+5-cam[1]);const H=(1.6+hash(gx+i+k*9,gy+j)*7.5)*(near(X+5,Y+5)<8?.34:1)*ease((t-.15-far/140)/.9);B.push({c:P(a+w/2,b+3.2)[2],b:[a,b,w,6.5,H],f})}}}
    // route
    const seg=(a,b,w,c)=>{x.strokeStyle=c;x.beginPath();let pen=0;for(let i=0;i<=70;i++){const q=at(lerp(a,b,i/70)),v=P(q[0],q[1],.05);if(v[2]<9){pen=0;continue}pen?x.lineTo(v[0],v[1]):x.moveTo(v[0],v[1]);pen=1}x.lineWidth=w;x.stroke()};
    seg(s,L,20,'#ffffff');seg(s,lerp(s,L,ease((t-.5)/1.6)),12,d.line);
    const e=at(L),E=P(e[0],e[1]);
    const box=(a,b,w,l,z0,z1,ang,c,f,ins=0)=>{const C=Math.cos(ang),N=Math.sin(ang),co=(u,v)=>[a+u*C+v*N,b-u*N+v*C],k=[[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]].map(q=>co(...q)),up=[[-w/2+ins,-l/2+ins],[w/2-ins,-l/2+ins],[w/2-ins,l/2-ins],[-w/2+ins,l/2-ins]].map(q=>co(...q)),lo=k.map(q=>P(...q,z0)),hi=up.map(q=>P(...q,z1)),sh=[[.70,.75,.86],[.90,.93,.98],[.80,.84,.92],[.64,.69,.82]];
      for(let i=0;i<4;i++){const j=(i+1)%4;if((lo[j][0]-lo[i][0])*(hi[i][1]-lo[i][1])-(lo[j][1]-lo[i][1])*(hi[i][0]-lo[i][0])<0)poly([lo[i],lo[j],hi[j],hi[i]],rgb(c.map((v,k)=>v*sh[i][k]),f))}poly(hi,rgb(c,f))};
    B.push({c:P(p[0],p[1])[2]-1.5,car:1});B.sort((a,b)=>b.c-a.c);
    const hdg=Math.atan2(q[0]-o[0],q[1]-o[1]);
    for(const o of B){if(o.c<9)continue;
      if(o.car){const v=P(p[0],p[1]),pu=(t*.8)%1;x.strokeStyle=d.line;x.globalAlpha=(1-pu)*.5;x.lineWidth=2;x.beginPath();x.ellipse(v[0],v[1],18+pu*30,(18+pu*30)*.74,0,0,TAU);x.stroke();x.globalAlpha=.22;x.fillStyle='#0c1424';x.beginPath();x.ellipse(v[0]+4,v[1]+4,19,13,0,0,TAU);x.fill();x.globalAlpha=1;
        const c=hx(d.car);box(p[0],p[1],1.95,4.3,.25,1.1,hdg,c,0,.08);const b=hdg;box(p[0]-Math.sin(b)*.18,p[1]-Math.cos(b)*.18,1.7,2.5,1.1,1.8,hdg,[38,50,72],0,.24);box(p[0]-Math.sin(b)*.18,p[1]-Math.cos(b)*.18,1.15,1.7,1.8,1.84,hdg,c,0,0)}
      else if(o.tree){const v=P(...o.tree,1.1),r=430/v[2]*1.05*ease((t-.4)/.8);x.fillStyle=rgb([88,158,104],o.f);x.beginPath();x.arc(v[0],v[1],r,0,TAU);x.fill();x.fillStyle=rgb([128,192,132],o.f);x.beginPath();x.arc(v[0]-r*.25,v[1]-r*.28,r*.62,0,TAU);x.fill()}
      else box(o.b[0]+o.b[2]/2,o.b[1]+o.b[3]/2,o.b[2],o.b[3],0,o.b[4],0,[250,251,253],o.f)}
    if(E[2]>8){const y=E[1]-34-Math.abs(Math.sin(t*2.4))*6;x.fillStyle='#0c1424';x.beginPath();x.arc(E[0],y,15,0,TAU);x.fill();x.beginPath();x.moveTo(E[0]-9,y+11);x.lineTo(E[0],E[1]);x.lineTo(E[0]+9,y+11);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(E[0],y,5.5,0,TAU);x.fill()}
    for(const[y0,y1,a,b]of[[0,190,1,0],[330,420,0,.8]]){const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,`rgba(223,229,238,${a})`);g.addColorStop(1,`rgba(223,229,238,${b})`);x.fillStyle=g;x.fillRect(0,y0,W,y1-y0)}
    roll(num,Math.max(1,Math.ceil(d.min*(1-Math.max(0,T-.1)/.9))))});
}});
