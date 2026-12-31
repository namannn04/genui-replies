// Money: a loan, tax, subscriptions, investments, currency.
{
const{sp,st,mix,ci,el,pg,bx,ln,arc,tx,gr,glow,at,cloud,SK,head,hit,top,foot,range,chips,conf}=K;

/* A loan is a ball and chain: more years, a longer chain and a lighter ball */
gui({id:'emi',type:'What will this loan cost me?',when:'Car, home, phone, study loans',h:484,bg:'#ffb98a',ink:'#3a0f22',amb:'#ffc9a3',think:'Working out the interest',hint:'Drag to take more or fewer years',
cue:/\b(emi|loans?|mortgage|instal?ments?)\b/i,
qs:[['What’s the EMI on an 8 lakh car loan?','₹16,801 a month for five years. Fewer years saves you a lot of interest.',{p:8e5,r:9.5,y:5}],['Can I close my laptop loan sooner?','Yes. Two years costs ₹3,673 a month and much less interest.',{p:8e4,r:9.5,y:2}]],
draw(root,d){
  const x=stage(root,484),[num,sub]=top(root),n=sp(1,d.y,60,13),b=sp(20,40,60,10),G=346;let w=0;
  html(root,'<div class="lbs"><span class="y"></span><span class="ii"></span></div>');
  const emi=y=>{const i=d.r/1200,m=y*12;return d.p*i/(1-Math.pow(1+i,-m))},set=y=>{const e=emi(y);roll(num,inr(e));sub.textContent='a month';$('.y',root).textContent=y+(y>1?' years':' year');$('.ii',root).textContent=`${inr(e*y*12-d.p)} interest`;n.to=y;b.to=lerp(17,56,Math.pow((e-emi(7))/(emi(1)-emi(7)),.55))};
  root.style.setProperty('--rc','#3a0f22');root.style.setProperty('--rb','#3a0f2226');range(root,'Years',1,7,d.y,1,set);set(d.y);
  tick(root,(t,dt)=>{st(n,dt);const R=st(b,dt),load=(R-17)/39,v=lerp(62,20,load);w+=dt*v;x.fillStyle=gr(x,0,G,'#ffe0b8','#ffb08a','#f77f7c');x.fillRect(0,0,W,484);ci(x,292,196,46,'#fff1cf');
    [[290,26,120,.12,'#e8707a'],[318,18,80,.3,'#c9506c']].forEach(([y,a,f,s,c])=>{x.fillStyle=c;x.beginPath();x.moveTo(0,G+4);for(let i=0;i<=40;i++){const X=i*9.5;x.lineTo(X,y-Math.sin((X+w*s)/f*2)*a-Math.sin((X+w*s)/f*4.600)*a*.3)}x.lineTo(W,G+4);x.fill()});
    x.fillStyle=gr(x,G,484,'#8f2f52','#ffb98a','#ffb98a');x.fillRect(0,G,W,138);x.fillStyle='#6e2040';x.fillRect(0,G,W,4);for(let i=0;i<9;i++){const X=((i*52-w)%468+468)%468-40;el(x,X,G+14+hash(i)*8,5+hash(i,1)*6,2,'#6e204088')}
    // chain sags between the ball and the ankle
    const bxp=22+R,by=G-R+3,ax=286,ay=G-13,N=Math.max(3,Math.round(n.v*2)+2),pt=q=>{const X=lerp(bxp+R*.7,ax,q);return[X,Math.min(G-3,lerp(by-R*.1,ay,q)+Math.sin(q*Math.PI)*(12+n.v*5))]};
    el(x,bxp,G+5,R*1.05,6,'#3a0f2255');const g=x.createRadialGradient(bxp-R*.35,by-R*.4,R*.1,bxp,by,R);g.addColorStop(0,'#8a8ba6');g.addColorStop(.45,'#43425e');g.addColorStop(1,'#1d1830');ci(x,bxp,by,R,g);at(x,bxp,by,()=>{for(let i=0;i<5;i++){const a=i*TAU/5;ci(x,Math.cos(a)*R*.68,Math.sin(a)*R*.68,R*.07,'#ffffff30')}},w/R);tx(x,'₹',bxp,by+R*.3,R*.86,'#ffd9a8');arc(x,bxp+R*.76,by-R*.12,5,0,TAU,'#2c2640',4);
    for(let i=0;i<N;i++){const p=pt(i/N),q=pt((i+1)/N),a=Math.atan2(q[1]-p[1],q[0]-p[0]),L=Math.hypot(q[0]-p[0],q[1]-p[1]);at(x,(p[0]+q[0])/2,(p[1]+q[1])/2,()=>{x.strokeStyle=i%2?'#5b5878':'#38334f';x.lineWidth=3.600;x.beginPath();x.ellipse(0,0,L*.62,i%2?2:5,0,0,TAU);x.stroke()},a)}
    // the walker leans harder when the ball is heavy
    const ph=w/15,lean=.06+load*.42,hx0=290,hy=G-52;const leg=(o,c)=>{const s=Math.sin(ph+o),f=[hx0+s*17+6,G-3-Math.max(0,Math.cos(ph+o))*9],k=[(hx0+f[0])/2+9,(hy+f[1])/2-2];x.strokeStyle=c;x.lineWidth=11;x.beginPath();x.moveTo(hx0,hy);x.quadraticCurveTo(k[0],k[1],f[0],f[1]-4);x.stroke();bx(x,f[0]-6,f[1]-6,18,9,[5,7,2,2],'#fff')};leg(Math.PI,'#241a52');
    at(x,hx0,hy+2,()=>{x.strokeStyle='#d8452a';x.lineWidth=9;x.beginPath();x.moveTo(2,-44);x.quadraticCurveTo(-16,-26,-6-Math.sin(ph)*8,-14);x.stroke();bx(x,-14,-54,29,60,[14,14,8,8],'#ff5a36');bx(x,-20,-48,12,34,6,'#ffd257');head(x,4,-70,16,{m:lerp(1,-1.100,load),b:load>.6&&t%2<1.4,look:1});x.strokeStyle='#ff7a54';x.lineWidth=9;x.beginPath();x.moveTo(4,-42);x.quadraticCurveTo(20,-26,16+Math.sin(ph)*8,-16);x.stroke();ci(x,16+Math.sin(ph)*8,-15,5,SK[0])},lean);leg(0,'#3a2c78');
    if(load>.35)for(let i=0;i<3;i++){const q=(t*1.100+i/3)%1;at(x,hx0+34+q*20,G-128+lean*40+i*7-Math.sin(q*3)*14,()=>{x.globalAlpha=1-q;pg(x,[[0,-6],[4,2],[-4,2]],'#5fc4ff');ci(x,0,2.500,4,'#5fc4ff')})}});
}});

/* Income pours from tank to tank, and each tank keeps a bigger share for tax */
gui({id:'tax',type:'How much tax will I pay?',when:'Income tax, GST, take-home pay',h:492,bg:'linear-gradient(#efe9ff,#c9bcff)',ink:'#21124d',amb:'#d3c8ff',think:'Going through the tax slabs',hint:'Drag to change your salary',
cue:/\b(tax(es)?|itr|take.?home|in.?hand salary)\b/i,
qs:[['How much tax on an 18 lakh salary?','About ₹1.51 lakh for the year. Most of your income sits in the low slabs.',{s:18}],['Do I pay tax if I earn 12 lakh?','No. After the standard deduction, your tax is zero.',{s:12}]],
draw(root,d){
  const x=stage(root,492),[num,sub]=top(root),inc=sp(0,d.s,14,7.500),RT=[0,5,10,15,20,25,30];html(root,'<div class="lbs"><span class="y"></span><span>New regime, sample</span></div>');
  const tax=s=>{const v=Math.max(0,s-.75);if(v<=12)return 0;let a=0;RT.forEach((r,i)=>a+=clamp(v-i*4,0,i===6?1e3:4)*r/100);return Math.min(a,v-12)*1.04};
  const set=s=>{const a=tax(s);roll(num,a?`₹${a.toFixed(2)} L`:'₹0');sub.textContent=a?`tax, ${(a/s*100).toFixed(1)}% of your salary`:'tax. You keep all of it';$('.y',root).textContent=`₹${s} lakh a year`;inc.to=s};root.style.setProperty('--rc','#5a35e8');root.style.setProperty('--rb','#21124d1f');range(root,'Salary in lakh',4,40,d.s,1,set);set(d.s);const rebate=sp(0,0,60,12);
  tick(root,(t,dt)=>{const v=Math.max(0,st(inc,dt)-.75);rebate.to=inc.to-.75<=12?0:1;const rb=clamp(st(rebate,dt));x.clearRect(0,0,W,492);const TW=44,TH=92,px=i=>16+i*50.500,py=i=>146+i*21;
    ln(x,[[38,py(0)+TH+20],[341,py(6)+TH+20]],'#a48fe8',5);for(let i=0;i<7;i++){const X=px(i),Y=py(i),f=clamp((v-i*4)/(i===6?16:4)),nx=clamp((v-(i+1)*4)/.4);ln(x,[[X+TW/2,Y+TH],[X+TW/2,Y+TH+22]],'#a48fe8',5);
      bx(x,X,Y,TW,TH,[4,4,12,12],'#ffffff70');x.save();x.beginPath();x.roundRect(X+3,Y,TW-6,TH-3,[2,2,10,10]);x.clip();const top=Y+TH-3-f*(TH-15),r=RT[i]/100*rb,hT=f*(TH-15)*r;x.fillStyle=gr(x,Y,Y+TH,'#ffd45c','#ffab2e');x.beginPath();x.moveTo(X,Y+TH);for(let k=0;k<=8;k++)x.lineTo(X+k*TW/8,f>.01?top+Math.sin(t*3+k*.9+i)*1.600:Y+TH);x.lineTo(X+TW,Y+TH);x.fill();if(hT>.5){x.fillStyle='#ff3d6e';x.beginPath();x.moveTo(X,Y+TH);for(let k=0;k<=8;k++)x.lineTo(X+k*TW/8,Y+TH-3-hT+Math.sin(t*2+k)*.9);x.lineTo(X+TW,Y+TH);x.fill()}
      if(f>.05)for(let k=0;k<4;k++){const q=(t*.35+hash(k,i))%1;ci(x,X+8+hash(k,i+9)*28,Y+TH-6-q*f*(TH-18),1.600,'#ffffffb0')}x.restore();x.strokeStyle='#ffffff';x.lineWidth=2;x.beginPath();x.roundRect(X,Y,TW,TH,[4,4,12,12]);x.stroke();bx(x,X+6,Y+8,4,TH-26,2,'#ffffffa0');
      if(i<6){bx(x,X+TW-2,Y+10,11,6,3,'#ffffff');if(nx>0){x.strokeStyle='#ffc043';x.lineWidth=3+1.500*nx;x.beginPath();x.moveTo(X+TW-2,Y+13);x.quadraticCurveTo(X+TW+13,Y+12,X+TW+14,Y+34);x.lineTo(X+TW+14,py(i+1)+TH-6-clamp((v-(i+1)*4)/4)*(TH-15));x.stroke()}}
      tx(x,RT[i]+'%',X+TW/2+(i?4:0),Y-8,14,'#21124d')}
    if(inc.to-inc.v>.15)ln(x,[[36,122],[36,py(0)+TH-8]],'#ffc043',6);
    const T=tax(inc.to);[['#ff3d6e','Tax',T],['#ffab2e','You keep',inc.to-T]].forEach(([c,n,v],i)=>{const y=344+i*40;bx(x,24,y-13,16,16,5,c);tx(x,n,48,y-5,14,'#21124dcc','left',500);tx(x,`₹${v.toFixed(2)} L`,48,y+13,17,'#21124d','left')})});
}});

/* Taps that drip money */
gui({id:'subs',type:'What am I still paying for?',when:'Subscriptions, auto-pay, memberships',h:486,bg:'#0d6e78',ink:'#fff',amb:'#9fe3e0',think:'Finding repeat payments',hint:'Tap a tap to close it',
cue:/^(?!.*cancel (all|every)).*\b(subscriptions?|subscribed|auto.?pay|memberships?)\b/i,
qs:[['What subscriptions am I paying for?','Five, ₹2,896 a month. You haven’t used two of them since October.',{o:[1,1,1,1,1]}],['Cancel the subscriptions I don’t use','The gym app and the news site are ready to stop. That saves ₹1,248 a month.',{o:[1,1,1,0,0]}]],
draw(root,d){
  const x=stage(root,486),[num,sub]=top(root),N=[['Films',649,'#ff4d5e'],['Music',119,'#46d17c'],['Cloud',880,'#4d9dff'],['Gym app',899,'#ffb02e'],['News',349,'#c58bff']],on=d.o.map(Boolean),h=on.map(o=>sp(1,+o,150,11)),drops=[],fl=[];let acc=on.map((_,i)=>i*.17);const[fa,fb]=foot(root,'','');
  const set=()=>{const s=N.reduce((a,n,i)=>a+(on[i]?n[1]:0),0);roll(num,inr(s));sub.textContent=`a month, ${inr(s*12)} a year`;const c=on.filter(o=>!o).length;fa.textContent=c?`${inr((2896-s)*12)} saved in a year`:'Gym app and News';fb.textContent=c?`${c} closed. Tap again to reopen`:'not opened since October'};
  N.forEach((n,i)=>hit(root,n[0],8+i*73,122,72,160,e=>{on[i]=!on[i];h[i].to=+on[i];e.ariaPressed=on[i];set()}).setAttribute('aria-pressed',on[i]));set();
  tick(root,(t,dt)=>{x.fillStyle=gr(x,0,486,'#11808a','#0b5a66');x.fillRect(0,0,W,486);for(let j=0;j<11;j++)for(let i=0;i<9;i++){x.strokeStyle='#ffffff14';x.lineWidth=1.500;x.strokeRect(i*48-(j%2)*24,j*34,48,34)}
    x.save();x.translate(0,30);bx(x,-10,150,400,24,0,gr(x,150,174,'#ffe2ad','#d99a4a','#8f5a24'));for(let i=0;i<6;i++)bx(x,i*73-2,145,13,34,4,gr(x,145,179,'#fff0c9','#c98a3c'));
    N.forEach((n,i)=>{const X=44+i*73,v=clamp(st(h[i],dt),-.2,1.2);bx(x,X-9,170,18,30,3,gr(x,170,200,'#c98a3c','#ffdf9f'));x.strokeStyle='#e8b264';x.lineWidth=17;x.lineCap='butt';x.beginPath();x.moveTo(X,196);x.lineTo(X,222);x.stroke();x.lineCap='round';bx(x,X-12,218,24,9,3,'#ffe2ad');
      at(x,X,192,()=>{bx(x,-24,-6,48,12,6,n[2]);ci(x,0,0,9,n[2]);ci(x,0,0,4,'#ffffffb0')},(1-v)*Math.PI/2);if(i>2&&on[i]){x.strokeStyle='#ffffff80';x.lineWidth=1;for(let k=0;k<4;k++){const a=.1+k*.42;ln(x,[[X+9,175],[X+9+Math.cos(a)*24,175+Math.sin(a)*24]],'#ffffff90',1)}for(let r=8;r<24;r+=7)arc(x,X+9,175,r,.1,1.36,'#ffffff90',1);ci(x,X+20,203+Math.sin(t*1.500+i)*5,3,'#14252c');ln(x,[[X+20,186],[X+20,201+Math.sin(t*1.500+i)*5]],'#ffffff90',.8)}
      tx(x,n[0],X,110,14,'#fff','center',600);tx(x,inr(n[1]),X,128,14,on[i]?'#ffffffcc':'#ffffff66','center',500);
      if(on[i]){acc[i]+=dt*(.5+n[1]/560);if(acc[i]>1){acc[i]=0;drops.push({X,y:228,v:20,i})}const g=acc[i];if(!still)el(x,X,229+g*3,3+g*4,2+g*5,'#ffd257')}});
    if(still)on.forEach((o,i)=>o&&drops.push({X:44+i*73,y:262,v:0,i}));for(let k=drops.length;k--;){const c=drops[k];c.v+=520*dt;c.y+=c.v*dt;at(x,c.X,Math.min(c.y,366),()=>{ci(x,0,0,9,'#e89a1c');ci(x,0,-1.500,8.500,'#ffd257');tx(x,'₹',0,2.500,11,'#a8640c')},0,Math.max(.2,Math.abs(Math.cos(c.y/40))),1);if(c.y>350){drops.splice(k,1);if(!still)fl.push([c.X,0])}}
    x.restore();
    bx(x,0,382,W,104,0,'#084650');bx(x,22,376,336,16,8,'#04303a');for(let i=0;i<16;i++)bx(x,32+i*20.500,380,11,8,4,'#0b5a66');for(let k=fl.length;k--;){const f=fl[k];f[1]+=dt*3;if(f[1]>1){fl.splice(k,1);continue}x.globalAlpha=1-f[1];for(const s of[-1,1])ci(x,f[0]+s*f[1]*16,376-Math.sin(f[1]*3)*12,2.500,'#ffe9a8');x.globalAlpha=1}});
}});

/* The chart is a rollercoaster */
gui({id:'port',type:'How are my investments doing?',when:'Funds, shares, gold, savings plans',h:480,bg:'#7fd0ff',ink:'#082a4d',amb:'#a9dcff',think:'Reading your funds',hint:'Drag the cart along the year',
cue:/\b(invest(ments?|ing)|portfolio|mutual funds?|stocks?|my shares|sip)\b/i,
qs:[['How are my investments doing?','Up 14.3% this year. March was a scary drop, and it came back.',{v:[420,436,398,352,388,431,452,440,461,447,470,480],b:420}],['Did my mutual funds lose money?','A little this year, 3.2%. Most of it happened in one bad month.',{v:[310,322,335,341,328,336,318,276,282,290,297,300],b:310}]],
draw(root,d){
  const x=stage(root,480),[num,sub]=top(root),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],p=sp(0,0,40,12),lo=Math.min(...d.v),hi=Math.max(...d.v),G=420;let mine=false,L=-1;
  const val=q=>{q=clamp(q,0,11);const i=Math.min(10,Math.floor(q)),f=q-i,a=d.v[Math.max(0,i-1)],b=d.v[i],c=d.v[i+1],e=d.v[Math.min(11,i+2)];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-e)*f*f+(3*b-a-3*c+e)*f*f*f)},Y=q=>lerp(352,178,(val(q)-lo)/(hi-lo)),XX=q=>26+q*29.800;
  drag(root,(X,_,k)=>{if(k==='down')mine=true;if(k!=='hover'&&mine)p.to=clamp((X-26)/29.8,0,11)});root.style.cursor='ew-resize';
  tick(root,(t,dt)=>{if(!mine){p.to=clamp((t-.6)*2.200,0,11);p.v=still?11:p.to}else st(p,dt);const m=Math.round(p.v);if(m!==L){L=m;roll(num,lakh(d.v[m]*1000));const g=(d.v[m]/d.b-1)*100;sub.textContent=`${M[m]}, ${g>=0?'up':'down'} ${Math.abs(g).toFixed(1)}%`}
    x.fillStyle=gr(x,0,G,'#6cc6ff','#cfeeff');x.fillRect(0,0,W,480);cloud(x,300-(t*4%60),120,.9,'#ffffffd0');cloud(x,90+(t*3%50),158,.6,'#ffffffa0');
    // fairground
    at(x,316,G-52,()=>{for(let i=0;i<8;i++){const a=t*.3+i*TAU/8;ln(x,[[0,0],[Math.cos(a)*44,Math.sin(a)*44]],'#9fb6e8',2)}arc(x,0,0,44,0,TAU,'#9fb6e8',3);ln(x,[[-22,54],[0,0],[22,54]],'#9fb6e8',4);for(let i=0;i<8;i++){const a=t*.3+i*TAU/8;bx(x,Math.cos(a)*44-6,Math.sin(a)*44,12,10,[2,2,6,6],['#ff8fa8','#ffd98a','#a9c6ff','#a8e6c4'][i%4])}});
    pg(x,[[20,G],[20,G-34],[48,G-60],[76,G-34],[76,G]],'#ffc7d2');for(let i=0;i<3;i++)pg(x,[[20+i*19,G-34],[29+i*19,G-34],[48,G-60]],'#ff8fa8');
    x.fillStyle='#3fb96f';x.fillRect(0,G,W,60);x.fillStyle='#35a562';for(let i=0;i<20;i++)el(x,i*20+6,G+1,12,5,i%2?'#4bc97c':'#3fb96f');
    for(let i=0;i<=22;i++){const q=i/2,X=XX(q),y=Y(q);ln(x,[[X,y+6],[X,G]],'#ffffff',i%2?2:3.500);if(i<22){const y2=Y(q+.5);for(let h=Math.max(y,y2)+22;h<G-12;h+=34){ln(x,[[X,h],[X+14.900,Math.min(G,h+28)]],'#ffffffb0',1.500);ln(x,[[X,h],[X+14.900,h]],'#ffffffc0',1.500)}}}
    const path=(o,c,w)=>{const a=[];for(let i=0;i<=132;i++)a.push([XX(i/12),Y(i/12)+o]);ln(x,a,c,w)};path(7,'#9c1f3d',4);for(let i=0;i<=66;i++)ln(x,[[XX(i/6),Y(i/6)],[XX(i/6),Y(i/6)+7]],'#c9304f',2.500);path(0,'#ff3d5e',6);path(-1.500,'#ff91a4',1.800);
    const sl=q=>Math.atan2(Y(q+.06)-Y(q-.06),XX(q+.06)-XX(q-.06));for(let k=1;k>=0;k--){const q=clamp(p.v-k*1.050,.05,10.95),a=sl(q);at(x,XX(q),Y(q)-3,()=>{const down=clamp(a*1.3),sc=a>.25;const arm=(X,c)=>{for(const s of[-1,1]){const u=down>.15?-30-Math.sin(t*14+s)*3:-13;ln(x,[[X+s*5,-15],[X+s*(down>.15?9:7),u]],c,3)}};arm(0,SK[k+1]);head(x,0,-23,9,{s:SK[k+1],l:k,m:sc?.2:1,look:.6});if(sc)el(x,1,-17.500,2.500,3.200,'#5a1020');bx(x,-15,-16,30,15,[4,9,4,4],k?'#ffc53d':'#1f6bff');bx(x,-15,-9,30,4,0,'#ffffff80');ci(x,-8,0,4,'#0b2342');ci(x,8,0,4,'#0b2342')},a)}
    for(let i=0;i<12;i+=1)tx(x,M[i][0],XX(i),G+26,14,i===m?'#fff':'#ffffffa8');});
}});

/* A machine that eats one currency and prints the other */
gui({id:'cash',type:'How much is that in rupees?',when:'Currency, units, sizes',h:474,bg:'linear-gradient(#ffd7e6,#ff9fc4)',ink:'#4a0a2c',amb:'#ffc0d8',think:'Checking today’s rate',hint:'Feed it more or less money',
cue:/\b(dollars?|euros?|dirhams?|pounds?|yen|exchange rate|currency|usd|convert)\b/i,
qs:[['How much is 50 dollars in rupees?','₹4,500, at 90 rupees to a dollar.',{a:50,r:90,s:'$',n:'dollar',c:'#3fae78',k:10}],['Convert 200 dirhams to rupees','₹4,900, at 24.5 rupees to a dirham.',{a:200,r:24.5,s:'AED ',n:'dirham',c:'#c98a3c',k:50}]],
draw(root,d){
  const x=stage(root,474),[num,sub]=top(root),out=sp(0,1,40,11);let a=d.a,job=still?9:-.4,eat=0,q=[];html(root,`<div class="foot"><div><b class="fa"></b><span>1 ${d.n} is ₹${d.r}</span></div><div class="pm"><button aria-label="Less">−</button><button aria-label="More">+</button></div></div>`);const fa=$('.fa',root),[mi,pl]=$$('.pm button',root);
  const set=()=>{fa.textContent=d.s+a.toLocaleString('en-IN');job=still?9:0;sub.textContent=`for ${d.s}${a}`;roll(num,inr(a*d.r))};mi.onclick=()=>{a=Math.max(d.k,a-d.k);set()};pl.onclick=()=>{a+=d.k;set()};set();
  const note=(w,h,c,s)=>{bx(x,-w/2,-h/2,w,h,4,c);x.strokeStyle='#ffffff90';x.lineWidth=1.500;x.strokeRect(-w/2+5,-h/2+5,w-10,h-10);ci(x,0,0,h*.27,'#ffffff50');tx(x,s,0,h*.13,h*.34,'#fff')};
  tick(root,(t,dt)=>{job+=dt;x.clearRect(0,0,W,474);const wk=job>.55&&job<1.9,sh=wk?Math.sin(t*55)*1.500:0;el(x,190,386,160,13,'#4a0a2c30');
    // note going in
    const i=clamp((job-0)/.8);if(i<1){x.save();x.beginPath();x.rect(0,0,102,474);x.clip();at(x,lerp(-20,140,smooth(i)),250+Math.sin(t*9)*2,()=>note(92,46,d.c,d.s.trim().slice(0,3)),-.03);x.restore()}
    at(x,190+sh,0,()=>{
      // body
      bx(x,-88,170,184,204,34,'#b3204f');bx(x,-94,166,184,204,34,gr(x,166,370,'#ff6d93','#e8386c'));bx(x,-78,182,152,92,22,'#4a0a2c');bx(x,-104,230,20,42,8,'#8f153c');bx(x,-100,236,8,30,4,'#2a0418');bx(x,86,284,22,60,8,'#8f153c');
      // face on the screen
      const bl=t%3.4<.12,ha=job>1.7;for(const s of[-1,1]){if(bl)ln(x,[[s*30-8,220],[s*30+8,220]],'#ffe08a',4);else if(wk){const u=t*16;arc(x,s*30,220,9,u,u+4.200,'#ffe08a',4)}else if(ha&&job<3.2)arc(x,s*30,224,9,Math.PI,TAU,'#ffe08a',4);else{ci(x,s*30,220,9,'#ffe08a');ci(x,s*30+3,217,3,'#4a0a2c')}}x.strokeStyle='#ffe08a';x.lineWidth=4;x.beginPath();if(wk){for(let k=0;k<=8;k++)x.lineTo(-20+k*5,247+Math.sin(k*1.900+t*20)*4)}else x.arc(0,238,15,.35,Math.PI-.35);x.stroke();
      // dials and cogs
      for(const[X,r,s]of[[-50,18,1],[-20,12,-1.5]])at(x,X,318,()=>{for(let k=0;k<8;k++)at(x,0,0,()=>bx(x,-3.500,-r-4,7,8,2,'#ffd257'),k*TAU/8);ci(x,0,0,r,'#ffd257');ci(x,0,0,r*.42,'#c98a1c')},(wk?t*8:job*.2)*s);for(let k=0;k<3;k++)ci(x,20+k*20,304,6,wk&&Math.floor(t*9)%3===k?'#fff6c9':['#7ff0c0','#ffd257','#8fc7ff'][k]);bx(x,12,322,56,14,7,'#b3204f');bx(x,12,322,56*clamp((job-.5)/1.300),14,7,'#fff');
      // antenna, feet
      ln(x,[[0,168],[Math.sin(t*3)*4+(wk?Math.sin(t*40)*4:0),144]],'#b3204f',6);ci(x,Math.sin(t*3)*4,140,9,wk?'#ffd257':'#fff');bx(x,-70,366,34,16,6,'#8f153c');bx(x,36,366,34,16,6,'#8f153c')});
    // rupee notes come out and pile up
    const n=clamp(Math.round(a*d.r/900),1,9);for(let k=0;k<n;k++){const f=smooth((job-1.300-k*.11)/.45);if(f<=0)continue;x.save();x.beginPath();x.rect(288,0,200,474);x.clip();at(x,lerp(270,330+hash(k)*6,f),lerp(314,372-k*6.500,f*f),()=>note(74,38,k%2?'#8a5cff':'#7443f0','₹'),lerp(0,(hash(k,4)-.5)*.3,f));x.restore()}});
}});

/* The pig gets rounder as you save */
gui({id:'pig',type:'How close am I to my goal?',when:'Savings goals, funds, pocket money',h:484,bg:'#c7f0d2',ink:'#0c3a2a',amb:'#bfeccb',think:'Shaking the piggy bank',hint:'Drop in a coin, or tap the pig',
cue:/\b(goal|piggy|saving (for|up for)|closer? (am i )?to|put aside|pocket money)\b/i,
qs:[['How close am I to the new camera?','Seventy percent there. Nine more weeks at this speed.',{v:38500,g:55000,n:'the camera',w:1850,k:500}],['Is my Goa goal on track?','Yes. You need ₹4,000 more, and you have three weeks.',{v:16000,g:20000,n:'Goa',w:1350,k:500}]],
draw(root,d){
  const x=stage(root,484),[num,sub]=top(root),[fa,fb,bt]=foot(root,'','','+ ₹'+d.k),f=sp(.3,d.v/d.g,40,10),sq=sp(0,0,260,11),cf=conf();let v=d.v,coins=[],hop=0,won=false;
  const set=()=>{roll(num,inr(v));sub.textContent=`of ${inr(d.g)} for ${d.n}`;const l=Math.max(0,d.g-v),w=Math.ceil(l/d.w);fa.textContent=l?`${inr(l)} to go`:'You made it';fb.textContent=l?`about ${w} week${w>1?'s':''}`:'Time to go and get it';f.to=Math.min(1,v/d.g);if(!l&&!won){won=true;cf.pop(190,240,70)}};set();
  bt.onclick=()=>{v=Math.min(d.g,v+d.k);coins.push([still?206:206,still?200:128,0]);set()};hit(root,'Tap the pig',90,170,220,200,()=>{sq.s=6;hop=1});
  tick(root,(t,dt)=>{const p=st(f,dt),S=.84+p*.22,q=st(sq,dt);hop=Math.max(0,hop-dt*2);x.fillStyle=gr(x,0,484,'#d9f7df','#a5e3bb');x.fillRect(0,0,W,484);ci(x,190,262,150,'#ffffff40');x.fillStyle='#5fbf86';x.fillRect(0,376,W,108);x.fillStyle='#4aad74';x.fillRect(0,376,W,5);el(x,192,388,112*S,12,'#0c3a2a33');
    const br=Math.sin(t*2.200)*.012;at(x,190,382-Math.sin(hop*Math.PI)*22,()=>{
      for(const[X,c]of[[-46,'#e8688c'],[58,'#e8688c'],[-62,'#ff8fae'],[42,'#ff8fae']])bx(x,X-13,-38,27,40,[4,4,9,9],c),bx(x,X-13,-6,27,8,[2,2,8,8],'#b43c62');
      const tw=Math.sin(t*5)*3;x.strokeStyle='#e8688c';x.lineWidth=6;x.beginPath();x.moveTo(98,-98);x.bezierCurveTo(118,-112+tw,126,-86,112,-86);x.bezierCurveTo(100,-88,112,-112+tw,130,-104+tw);x.stroke();
      const g=x.createRadialGradient(-20,-140,10,0,-90,120);g.addColorStop(0,'#ffc2d2');g.addColorStop(.6,'#ff8fae');g.addColorStop(1,'#ee6f94');el(x,2,-92,104,72,g);
      // a window in the belly shows the coins
      x.save();x.beginPath();x.ellipse(24,-84,54,46,0,0,TAU);x.fillStyle='#8f2549';x.fill();x.clip();const lv=-38-p*84;for(let r=0;r<9;r++)for(let c=0;c<8;c++){const Y=-42-r*10.500,X=-30+c*15+(r%2)*7;if(Y<lv)continue;el(x,X+hash(r,c)*4,Y,10,6.500,'#d98a12');el(x,X+hash(r,c)*4,Y-2.500,10,6.500,(r+c)%3?'#ffcb45':'#ffdf7e')}const sh=(t*.4%2.500)*90-90;x.globalAlpha=.35;pg(x,[[sh,-140],[sh+16,-140],[sh-20,-30],[sh-36,-30]],'#fff');x.restore();x.strokeStyle='#ffd3de';x.lineWidth=5;x.beginPath();x.ellipse(24,-84,54,46,0,0,TAU);x.stroke();
      bx(x,-2,-163,36,6,3,'#7d1f40');
      // head
      at(x,-78,-104,()=>{pg(x,[[-20,-34],[-40,-64],[0,-48]],'#ee6f94');pg(x,[[14,-40],[24,-68],[38,-34]],'#ff8fae');const h=x.createRadialGradient(-10,-16,4,0,0,50);h.addColorStop(0,'#ffc9d7');h.addColorStop(1,'#ff8fae');ci(x,0,0,46,h);const b=t%3.600<.13||hop>.2;for(const X of[-24,14]){if(b)arc(x,X,-6,5,Math.PI,TAU,'#4a0f26',3);else{ci(x,X,-8,5,'#4a0f26');ci(x,X+1.500,-10,1.800,'#fff')}}el(x,-10,12,20,15,'#f7739a');el(x,-17,12,3.500,5.500,'#a8325a');el(x,-3,12,3.500,5.500,'#a8325a');x.strokeStyle='#a8325a';x.lineWidth=3;x.beginPath();x.arc(-6,26,9,.3,Math.PI-.5);x.stroke();el(x,25,10,8,5,'#ff5f8a66')},Math.sin(t*1.300)*.04)},Math.sin(hop*18)*.05*hop,S*(1+q*.1+br),S*(1-q*.1-br));
    if(!coins.length&&!still&&t%7<dt&&t>1)sq.s=1.500;coins=coins.filter(c=>{c[2]+=900*dt;c[1]+=c[2]*dt;const E=382-163*S;x.save();x.beginPath();x.rect(0,0,W,E+3);x.clip();at(x,c[0],c[1],()=>{ci(x,0,0,17,'#d98a12');ci(x,-1.500,-1,15.500,'#ffcb45');tx(x,'₹',-1,6,17,'#a8640c')},0,.35+.65*Math.abs(Math.cos(c[1]/22)),1);x.restore();if(c[1]>E+16){sq.s=7;return false}return true});cf.draw(x,dt)});
}});

/* Price limbo: can it get under your bar? */
gui({id:'drop',type:'Is this a good time to buy?',when:'Price drops, sales, deals',h:490,bg:'#2a1052',ink:'#fff',amb:'#e0b0ff',think:'Looking at a year of prices',hint:'Drag the bar to the price you want',
cue:/\b(price (drop\w*|fall\w*|history)|good time to buy|on sale|discounts? on|(good|best|any) deals?|drops? below|gets? cheaper)\b/i,
qs:[['Is it a good time to buy these headphones?','Not yet. They drop to about ₹6,000 in every big sale.',{p:7990,lo:5990,hi:8990,b:6500,s:[6490,5990,6790],w:1}],['Tell me when the shoes drop below ₹4,000','I’m watching. Last year they went that low twice.',{p:4990,lo:3790,hi:5490,b:4000,s:[3990,3790,4490]}]],
draw(root,d){
  const x=stage(root,490),[num,sub]=top(root),[fa,fb,bt]=foot(root,'','','Watch it'),G=398,mn=d.lo-(d.hi-d.lo)*.25,H=p=>lerp(64,204,(p-mn)/(d.hi-mn)),bar=sp(d.hi,d.b,120,14),shp=sp(d.p,d.p,60,11);let b=d.b,c=still?0:0,ok=false,hitT=-9,watch=false;
  const set=()=>{const n=d.s.filter(p=>p<=b).length;roll(num,inr(b));sub.textContent=b>=d.p?'It’s already under your bar':n?`Reached ${n===1?'once':n===2?'twice':n+' times'} last year`:'It has never gone this low';fa.textContent=inr(d.p)+' today';fb.textContent=watch?'I’ll tell you when it fits':'Lowest ever '+inr(d.lo)};set();bt.onclick=()=>{watch=!watch;bt.textContent=watch?'Watching':'Watch it';set()};
  drag(root,(X,Y,k)=>{if(k==='hover'||k==='up'||Y>420&&k==='down')return;b=Math.round(clamp(lerp(mn,d.hi,(G-Y-64)/140),mn,d.hi)/10)*10;bar.to=b;watch=false;bt.textContent='Watch it';set()});root.style.cursor='ns-resize';
  tick(root,(t,dt)=>{st(bar,dt);const by=G-H(bar.v);x.fillStyle=gr(x,0,490,'#2a1052','#6a1f7a','#ff7a6a');x.fillRect(0,0,W,490);for(let i=0;i<30;i++)ci(x,hash(i)*380,hash(i,3)*170,1+hash(i,5)*.8,`rgba(255,255,255,${.4+.4*Math.sin(t*2+i)})`);ci(x,306,190,34,'#ffe6b0');x.fillStyle='#4a1a6e';x.fillRect(0,300,W,60);for(let i=0;i<6;i++)ln(x,[[262+hash(i)*40,306+i*8],[300+hash(i,2)*40,306+i*8]],'#ffe6b070',2);x.fillStyle=gr(x,350,490,'#e88a5a','#a63d5e');x.beginPath();x.moveTo(0,362);x.quadraticCurveTo(190,340,380,360);x.lineTo(380,490);x.lineTo(0,490);x.fill();
    // string of lamps
    x.strokeStyle='#1a0836';x.lineWidth=2;x.beginPath();x.moveTo(0,130);x.quadraticCurveTo(190,186,380,126);x.stroke();for(let i=0;i<9;i++){const q=(i+.5)/9,X=q*380,Y=(1-q)**2*130+2*q*(1-q)*186+q*q*126+7,C=['#ffd257','#ff7a9c','#7ff0e0'][i%3];glow(x,X,Y,18,C+(Math.sin(t*3+i*2)>0?'90':'40'));ci(x,X,Y,5,C)}
    // tag walks up, shrinks to its sale price and tries to pass
    if(!still)c+=dt;const T=5.4,ph=(c%T)/T,low=d.s[Math.floor(c/T)%3];const go=ph>.3&&ph<.78;shp.to=go?low:d.p;st(shp,dt);const hgt=H(shp.v),pass=hgt<=H(bar.v)+1;let X=still?92:lerp(-50,120,smooth(ph/.3));if(go){const q=smooth((ph-.36)/.34),lim=pass||X>200?1:0;X=lerp(120,280,Math.min(q,pass?1:.27));if(!pass&&q>.27&&hitT<c-1.5)hitT=c}if(ph>=.78)X=pass||ok?lerp(280,440,smooth((ph-.78)/.2)):lerp(163,-60,smooth((ph-.78)/.2));if(go)ok=pass;const bonk=c-hitT<1.300;
    const pole=(X,f)=>{bx(x,X-5,150,10,G-150+(f?18:2),5,f?'#ffd257':'#e0a92e');for(let k=0;k<7;k++)bx(x,X-5,162+k*34,10,12,0,f?'#ff4d7a':'#c93262');d.s.forEach(p=>{const Y=G-H(p);ln(x,[[X+(f?8:-8),Y],[X+(f?15:-15),Y]],'#fff',2.500)})};pole(212,0);
    const barD=()=>at(x,0,by+(bonk?Math.sin(c*40)*3*(1-(c-hitT)/1.3):0),()=>{ln(x,[[188,8],[262,-8]],'#fff',9);for(let k=0;k<4;k++)ln(x,[[193+k*19,7-k*4],[200+k*19,5.500-k*4]],'#ff4d7a',9);bx(x,274,-20,86,32,16,'#fff');tx(x,inr(b),317,1.500,15,'#2a1052')});
    const lean=go&&pass?-Math.sin(clamp((X-140)/120)*Math.PI)*.75:0;const w=78;const tag=()=>{el(x,X,G+4,38,6,'#2a105255');for(const s of[-1,1])ln(x,[[X+s*12,G-16],[X+s*13+Math.sin(c*9+s)*5,G+1]],'#2a1052',6),d.w||bx(x,X+s*13+Math.sin(c*9+s)*5-8,G-6,21,10,[6,8,3,3],'#7ff0e0');at(x,X,G-14,()=>{const h=hgt-14;const br=Math.sin(t*6)*2;ln(x,[[-34,-h*.45],[-52,-h*.45-14+br]],'#ffd257',6);ln(x,[[34,-h*.45],[52,-h*.45-14-br]],'#ffd257',6);pg(x,[[-w/2,0],[w/2,0],[w/2,-h+18],[w/2-18,-h],[-w/2+18,-h],[-w/2,-h+18]],'#ffd257');pg(x,[[-w/2,0],[w/2,0],[w/2,-8],[-w/2,-8]],'#f0b52e');ci(x,0,-h+13,5,'#6a1f7a');if(d.w){x.strokeStyle='#ff4d7a';x.lineWidth=7;x.beginPath();x.moveTo(-41,-h*.6);x.bezierCurveTo(-44,-h-26,44,-h-26,41,-h*.6);x.stroke();bx(x,-50,-h*.6-13,17,28,8,'#ff4d7a');bx(x,33,-h*.6-13,17,28,8,'#ff4d7a')}for(const s of[-1,1]){if(bonk)for(const q of[-1,1])ln(x,[[s*13-4,-h*.62-4*q],[s*13+4,-h*.62+4*q]],'#2a1052',2.500);else{ci(x,s*13,-h*.62,4,'#2a1052');ci(x,s*13+1.500,-h*.62-1.500,1.400,'#fff')}}x.strokeStyle='#2a1052';x.lineWidth=2.800;x.beginPath();bonk?x.arc(0,-h*.62+16,6,Math.PI+.3,-.3):x.arc(0,-h*.62+7,6,.2,Math.PI-.2);x.stroke();tx(x,inr(shp.v),0,-12,17,'#2a1052')},lean)};
    if(X>230){tag();barD()}else{barD();tag()}pole(238,1);if(go&&pass&&ph>.6)for(let i=0;i<5;i++){const q=(t*.8+i/5)%1;x.globalAlpha=1-q;tx(x,'♪',X-40+i*24,G-hgt-30-q*40,20,['#ffd257','#7ff0e0','#ff9cc0'][i%3]);x.globalAlpha=1}});
}});

/* Tug of war between two phones */
gui({id:'tug',type:'Which one should I buy?',when:'Phones, laptops, bikes, plans',h:480,bg:'#9fdc7c',ink:'#12310c',amb:'#c4ec9c',think:'Reading reviews of both',hint:'Tap what matters to you',
cue:/\b(which (phone|laptop|bike|car|tv|one|camera|plan) (should|is|do)|.+ or .+ (phone|laptop|bike)\b)/i,
qs:[['Which phone should I buy?','The Nova, if photos matter most. The Orbit lasts longer.',{n:['Nova 9','Orbit X'],c:['#7a3cff','#ff5a36'],k:['Camera','Battery','Price','Size'],s:[[9,5],[5,9],[6,8],[8,6]],on:[1,0,0,0]}],['Which laptop is better for editing?','The Slate. It’s faster, and the screen is brighter.',{n:['Slate 14','Feather'],c:['#1f6bff','#ff9f1a'],k:['Speed','Screen','Weight','Price'],s:[[9,6],[9,6],[5,9],[5,8]],on:[1,1,0,0]}]],
draw(root,d){
  const x=stage(root,480),[num,sub]=top(root),o=sp(0,0,22,6),on=d.on.map(Boolean);let L=0;num.style.fontSize='52px';root.style.setProperty('--ca','#12310c');root.style.setProperty('--cb','#ffffff66');
  const set=()=>{const s=[0,1].map(i=>d.s.reduce((a,q,k)=>a+(on[k]?q[i]:0),0));L=s[0]-s[1];o.to=clamp(-L*8,-32,32);num.textContent=!on.some(Boolean)?'Pick one':L?d.n[L>0?0:1]:'A draw';sub.textContent=on.some(Boolean)?(L?`Wins on ${d.k.filter((_,k)=>on[k]&&(d.s[k][0]-d.s[k][1])*L>0).join(' and ').toLowerCase()}`:'Add one more thing you care about'):'What do you care about?'};chips(root,d.k,on,(i,v)=>{on[i]=v;set()},true);set();
  tick(root,(t,dt)=>{const v=st(o,dt),mv=Math.abs(o.s),G=354;x.fillStyle=gr(x,0,300,'#a5e4ff','#e6f9d8');x.fillRect(0,0,W,480);ci(x,314,82,24,'#fff3b8');cloud(x,250+Math.sin(t*.2)*12,136,.8,'#ffffffc0');
    // a small crowd behind a rope
    for(let i=0;i<9;i++){const j=Math.max(0,Math.sin(t*(3+hash(i)*3)+i*2))*(5+mv*.2),X=20+i*43,Y=246-j+hash(i,3)*8;bx(x,X-14,Y+12,28,50,[14,14,0,0],['#ffb52e','#7a3cff','#ff7a9c','#1f6bff','#0fa968'][i%5]);head(x,X,Y,12,{s:SK[i%4],h:['#24140f','#3a1d10','#17131f'][i%3],l:i%2,m:1.200,look:v/62})}x.fillStyle='#6cc04e';x.beginPath();x.moveTo(0,290);x.quadraticCurveTo(190,276,380,290);x.lineTo(380,480);x.lineTo(0,480);x.fill();x.save();x.clip();x.fillStyle='#5bb040';for(let i=0;i<5;i++)x.fillRect(i*80,270,40,210);x.restore();
    el(x,190,G+6,44,12,'#7a4a24');el(x,190,G+4,38,9,'#94602f');for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;arc(x,172+i*18,G+4,q*6,0,TAU,`rgba(255,230,190,${.6*(1-q)})`,1.500)}ln(x,[[190,G-8],[190,G+12]],'#fff',3);
    const sh=Math.sin(t*9)*1.600,RY=292;const ph=(k,X,dir)=>{const win=k?L<0:L>0,le=dir*(-.2-(win?.1:-.04))+Math.sin(t*9+k)*.015;el(x,X-dir*8,G+3,40,7,'#12310c33');const c=d.c[k],lap=d.k[0]==='Speed';
      for(const s of[0,1]){const fx=X+dir*(s?22:2)+dir*4;ln(x,[[X-dir*4+s*8*dir,G-34],[fx-dir*2,G-16],[fx,G-1]],'#12310c',7);bx(x,fx-8,G-5,17,8,4,'#fff')}
      at(x,X,G-26,()=>{if(lap){bx(x,-46,-74,92,66,8,'#1a1f2b');bx(x,-40,-68,80,54,4,c);bx(x,-52,-10,104,9,[2,2,6,6],'#c9d2de')}else{bx(x,-29,-106,58,108,13,'#1a1f2b');bx(x,-24,-100,48,96,9,c)}const ey=lap?-46:-66,b=t%2.900<.12+k*.02;for(const s of[-1,1]){if(L&&!win){ln(x,[[s*11-5,ey-3*s],[s*11+5,ey+3*s]],'#fff',3)}else if(b)ln(x,[[s*11-4,ey],[s*11+4,ey]],'#fff',3);else ci(x,s*11,ey,4,'#fff')}x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();if(win)x.arc(0,ey+9,9,.1,Math.PI-.1);else{x.moveTo(-8,ey+15);for(let q=1;q<=4;q++)x.lineTo(-8+q*4,ey+15+(q%2?-3:3))}x.stroke();if(!lap)for(let q=0;q<2;q++)ci(x,-14+q*11,-92,3.500,'#ffffff80')},le);
      tx(x,d.n[k],X-dir*6,G+30,16,'#12310c')};
    ln(x,[[96+v+sh,RY+4],[190+v+sh,RY+7],[284+v+sh,RY+4]],'#8a5a2c',9);ln(x,[[60+v+sh,RY+4],[320+v+sh,RY+4]],'#8a5a2c',9);for(let i=0;i<20;i++)ln(x,[[64+i*13.300+v+sh,RY+1],[69+i*13.300+v+sh,RY+7]],'#d9a566',3);
    ph(0,84+v+sh,1);ph(1,296+v+sh,-1);for(const[k,X,D]of[[0,84,1],[1,296,-1]])for(const s of[0,1]){const hx0=X+v+sh+D*(42+s*18);ln(x,[[X+v+sh+D*22,RY-2],[hx0,RY+4]],'#12310c',6);ci(x,hx0,RY+4,6.500,'#fff')}
    at(x,190+v+sh,RY+6,()=>{pg(x,[[-9,0],[9,0],[7,34],[0,27],[-7,34]],'#ff2d55')},Math.sin(t*3)*.08-o.s*.004)});
}});

/* The trolley that packs itself */
const GR={milk:x=>{pg(x,[[-15,-20],[0,-34],[15,-20]],'#dfeaff');bx(x,-15,-20,30,46,2,'#fff');bx(x,-15,-6,30,17,0,'#3f7bff');bx(x,-6,-39,12,7,2,'#ff5a36')},atta:x=>{bx(x,-23,-30,46,58,7,'#e9c48a');bx(x,-23,-30,46,9,[7,7,0,0],'#c99a55');ci(x,0,3,13,'#fff3d6');for(let i=-1;i<2;i++)el(x,i*5,3-Math.abs(i)*2,2.500,7,'#d08a2c',i*.4)},egg:x=>{for(let i=0;i<3;i++)el(x,-15+i*15,-6,7.500,10,i%2?'#ffe3c6':'#fff3e4');bx(x,-26,-4,52,20,[3,3,8,8],'#8a93b8')},ban:x=>{for(let i=0;i<3;i++){x.strokeStyle=['#e8b01e','#ffcf33','#ffdf6b'][i];x.lineWidth=10;x.beginPath();x.arc(4,-16-i*2,24-i*3,.5+i*.12,2.300+i*.14);x.stroke()}ci(x,-15,4,3.500,'#6b4a12')},tom:x=>{for(const[a,b]of[[-10,6],[11,5],[0,-9]]){ci(x,a,b,11.500,'#f0402e');ci(x,a-4,b-4,3,'#ff9a86');for(let i=0;i<5;i++)el(x,a+Math.cos(i*1.257)*4,b-9+Math.sin(i*1.257)*2,4,1.800,'#2f9e4f',i*1.257)}},soap:x=>{bx(x,-13,-20,26,46,8,'#3fc9b8');bx(x,-6,-32,12,13,2,'#fff');bx(x,-12,-37,20,7,3,'#fff');bx(x,-13,-4,26,16,0,'#fff')},choc:x=>{at(x,0,0,()=>{bx(x,-13,-26,26,50,3,'#7a3cff');bx(x,-13,-26,26,14,[3,3,0,0],'#5c2c16');bx(x,-9,-22,8,7,1,'#7a4024');bx(x,1,-22,8,7,1,'#7a4024')},.2)},rice:x=>{bx(x,-20,-26,40,52,6,'#ff8a5c');bx(x,-12,-12,24,24,4,'#fff');for(let i=0;i<6;i++)el(x,-6+(i%3)*6,-4+Math.floor(i/3)*8,2,3.500,'#e0a55c',.4)}};
gui({id:'cart',type:'Make my shopping list',when:'Groceries, stationery, party supplies',h:490,bg:'#ffe58a',ink:'#3d2600',amb:'#ffedb0',think:'Checking what ran out',hint:'Tap anything to take it out',
cue:/^(?!.*remind me).*\b(grocer(y|ies)|shopping list|(buy|order) (milk|bread|vegetables|the usual)|supermarket|ran out|run out of)\b/i,
qs:[['Make my grocery list','Eight things, ₹1,214. I added atta, it runs out on Friday.',{i:[['milk','Milk',68],['atta','Atta, 5 kg',285],['egg','Eggs, 12',96],['ban','Bananas',60],['tom','Tomatoes',45],['soap','Hand wash',110],['choc','Chocolate',150],['rice','Rice, 5 kg',400]]}],['Order the usual vegetables and milk','In the trolley. It can be here by 7 pm.',{i:[['milk','Milk',68],['tom','Tomatoes',45],['ban','Bananas',60],['egg','Eggs, 12',96]]}]],
draw(root,d){
  const x=stage(root,490),[num,sub]=top(root),[fa,fb,bt]=foot(root,'','','Order it'),on=d.i.map(()=>true),n=d.i.length,big=n<5,pos=d.i.map((_,i)=>big?[122+i*56,306]:[128+(i%4)*52+(i>3?6:0),i>3?258:318]),P=pos.map((p,i)=>({x:sp(p[0],p[0],70,11),y:sp(-60,p[1],58,11),r:sp(1,0,40,8)}));let away=0,done=false;
  const set=()=>{const c=on.filter(Boolean).length,s=d.i.reduce((a,g,i)=>a+(on[i]?g[2]:0),0);roll(num,inr(s));sub.textContent=`${c} thing${c===1?'':'s'}`};fa.textContent='Here by 7 pm';fb.textContent='Tap something to remove it';set();
  const B=d.i.map((g,i)=>hit(root,g[1],0,0,50,56,()=>{on[i]=!on[i];P[i].y.to=on[i]?pos[i][1]:150;P[i].y.s=on[i]?0:-500;const o=on.slice(0,i).filter(q=>!q).length;P[i].x.to=on[i]?pos[i][0]:34+(i*47)%340;P[i].r.to=on[i]?0:.3;fa.textContent=g[1];fb.textContent=on[i]?inr(g[2]):'taken out. Tap to put it back';set()}));bt.onclick=()=>{done=!done;bt.textContent=done?'Ordered':'Order it';fa.textContent='Here by 7 pm';fb.textContent=done?'Paid when it arrives':'Tap something to remove it'};
  tick(root,(t,dt)=>{away=lerp(away,done?1:0,still?1:1-Math.exp(-dt*3));P.forEach((p,i)=>{if(t>.25+i*.13||still){st(p.x,dt);st(p.y,dt);st(p.r,dt)}B[i].style.transform=`translate(${p.x.v-25}px,${p.y.v-30}px)`});
    x.fillStyle=gr(x,0,490,'#fff0b3','#ffd95c');x.fillRect(0,0,W,490);for(let r=0;r<2;r++){const Y=176+r*76;for(let i=0;i<13;i++){const h=26+hash(i,r)*26;bx(x,6+i*30-(away*200%30),Y-h,22,h,3,['#ffc94a','#ffbf3d','#ffd36b'][(i+r)%3])}bx(x,0,Y,W,7,0,'#f2b52c')}x.fillStyle='#f0a93a';x.fillRect(0,408,W,82);x.fillStyle='#e39a28';for(let i=-1;i<6;i++)pg(x,[[i*84-(away*300%84),408],[i*84+42-(away*300%84),408],[i*84+20-(away*300%84),490],[i*84-34-(away*300%84),490]],'#eaa232');
    const sx=Math.sin(away*Math.PI)*14;x.save();x.translate(sx+(away>0&&away<.98?Math.sin(t*30):0),0);el(x,204,412,126,9,'#3d260033');
    // back of the trolley, then the things, then the front wires
    pg(x,[[82,226],[332,226],[312,356],[106,356]],'#ffffff66');ln(x,[[82,226],[332,226]],'#a8b2c4',4);
    d.i.map((g,i)=>i).sort((a,b)=>pos[a][1]-pos[b][1]).forEach(i=>on[i]&&at(x,P[i].x.v,P[i].y.v,()=>GR[d.i[i][0]](x),P[i].r.v+(hash(i)-.5)*.16,big?1.200:1));
    x.strokeStyle='#8893ab';x.lineWidth=2.500;for(let i=0;i<=9;i++){const a=i/9;ln(x,[[lerp(82,332,a),232],[lerp(106,312,a),356]],'#8893abc0',2.500)}for(let i=1;i<4;i++){const q=i/4;ln(x,[[lerp(82,106,q),lerp(232,356,q)],[lerp(332,312,q),lerp(232,356,q)]],'#8893abc0',2.500)}
    x.strokeStyle='#5a6580';x.lineWidth=7;x.beginPath();x.moveTo(34,206);x.lineTo(64,206);x.quadraticCurveTo(76,206,80,224);x.lineTo(106,356);x.lineTo(312,356);x.lineTo(332,230);x.lineTo(80,230);x.stroke();ln(x,[[106,356],[96,384],[306,384]],'#5a6580',7);ln(x,[[26,206],[52,206]],'#ff5a36',12);for(const X of[118,290]){ci(x,X,398,12,'#2a2f3e');ci(x,X,398,5,'#c9d2de');const a=away*20;ln(x,[[X-Math.cos(a)*4,398-Math.sin(a)*4],[X+Math.cos(a)*4,398+Math.sin(a)*4]],'#2a2f3e',2)}x.restore();
    d.i.forEach((g,i)=>!on[i]&&at(x,P[i].x.v,P[i].y.v,()=>{x.globalAlpha=.9;GR[g[0]](x);x.globalAlpha=1},P[i].r.v,.7))});
}});
}
