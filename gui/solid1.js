// An egg, a cake, a cube, gold and a safe, all in real 3D.
{
const{sp,st,mix,ci,el,pg,bx,ln,arc,pa,tx,gr,glow,at,conf,hit,top,foot,range,chips}=K;

/* The egg shows you what each minute does */
gui({id:'egg',type:'How long do I cook it?',when:'Eggs, rice, pasta, steak',h:490,bg:'#ffd9b0',ink:'#4a1f0a',amb:'#ffe0bf',think:'Putting water on',hint:'Slide the minutes and watch the yolk',
cue:/^(?!.*how long\?).*\b(boil(ed)? (an? |the )?eggs?|eggs?|how long (do i|should i|to) (boil|cook|bake|fry|steam)|al dente|soft.?boiled|hard.?boiled)\b/i,
qs:[['How long do I boil an egg?','Six and a half minutes. The white sets and the yolk stays soft.',{m:6.5}],['Hard boiled eggs for a salad','Ten minutes, then straight into cold water.',{m:10}]],
draw(root,d){
  const u={k:.4,r:0,bl:0},v=sp(4,d.m,26,9),s3=solid(root,{h:490,b0:'#ffe6c9',b1:'#ffb87a',at:[0,1.62,0],d:8.6,yaw:-.22,pitch:.16,u,src:`
vec2 map(vec3 p){vec3 q=p-vec3(0.,2.2,0.);q.yz*=rt(.12);float w=1.-.15*q.y;vec3 e=vec3(q.x/w,q.y,q.z/w);float g=ep(e,vec3(1.,1.3,1.))*.86;float cut=max(g,q.z);vec2 o=vec2(cut-.015,1.);
 float y=ep(q-vec3(0.,-.16,-.02),vec3(.55,.55,.17+.07*k));if(r>.01){float L1=1.35*r;y=sm(y,cp(q,vec3(.12,-.5,.05),vec3(.17,-.5-L1,.10+.2*smoothstep(.5,1.2,r)),.13+.03*sin(q.y*7.)),.16);y=sm(y,cp(q,vec3(-.22,-.5,.04),vec3(-.25,-.5-L1*.55,.07),.09),.12);}
 o=U(o,vec2(y,2.));for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 a=q-vec3(s*.19,-.08,.17+.07*k);o=U(o,vec2(ep(a,vec3(.062,.082*(1.-bl*.85),.05)),5.));}
 vec3 mm=q-vec3(0.,-.23,.17+.06*k);float sl=length(vec2(length(mm.xy)-.11,mm.z))-.022;o=U(o,vec2(max(sl,mm.y+.02),5.));
 float cu=max(ep(p-vec3(0.,1.42,0.),vec3(1.16,1.05,1.16)),p.y-1.32);cu=max(cu,-ep(p-vec3(0.,1.62,0.),vec3(1.05,1.1,1.05)));cu=sm(cu,cy(p-vec3(0.,.35,0.),.2,.3,.05),.22);cu=sm(cu,cy(p-vec3(0.,.07,0.),.75,.07,.05),.16);o=U(o,vec2(cu*.9,3.));
 for(int i=0;i<2;i++){float f=float(i);vec3 b=p-vec3(1.75+f*.12,.17+f*.34,.75-f*.1);b.xz*=rt(.5-f*.55);o=U(o,vec2(bo(b,vec3(.19,.16,.95),.06),4.));}return o;}
void skin(float m,vec3 p,vec3 n,inout vec3 c,inout vec4 g){vec3 q=p-vec3(0.,2.2,0.);q.yz*=rt(.12);
 if(m<1.5){float w=1.-.15*q.y;float e=ep(vec3(q.x/w,q.y,q.z/w),vec3(1.,1.3,1.));if(q.z>-.03&&e<-.055){float a=length((q-vec3(0.,-.16,0.)).xy);c=mix(vec3(1.,.985,.95),vec3(.93,.93,.86),(1.-k)*smoothstep(.85,.5,a));g=vec4(.55,0.,0.,.8);}else{c=vec3(.86,.56,.38)*(.94+.1*n2(p.xy*22.));g=vec4(.25,0.,0.,.3);}}
 else if(m<2.5){c=mix(vec3(1.,.50,.03),vec3(1.,.83,.36),smoothstep(.25,1.,k));c=mix(c,vec3(.72,.74,.42),smoothstep(.8,1.,k)*smoothstep(.42,.56,length((q-vec3(0.,-.16,0.)).xy)));g=vec4(mix(1.,.08,smoothstep(.1,.8,k)),0.,.06,.7);}
 else if(m<3.5){float a=atan(p.z,p.x)*9./3.14159;c=mix(vec3(.16,.42,.95),vec3(1.),smoothstep(-.12,.12,sin(a*3.14159)));if(p.y<.95||p.y>1.27)c=vec3(.16,.42,.95);g=vec4(.9,0.,0.,.1);}
 else if(m<4.5){float t2=smoothstep(.08,.16,abs(fract(p.y*1.6+.1)-.5));c=mix(vec3(.96,.80,.50),vec3(.76,.44,.17),.35+.5*n2(p.xz*9.));g=vec4(.05,0.,0.,.4);}else{c=vec3(.12,.05,.05);g=vec4(1.,0.,0.,0.);}}`});
  const x=s3.x,[num,sub]=top(root),N=[[4,'The white is still wet','Too soon'],[6,'Runny. Dip your toast in it','Runny yolk'],[7.2,'Soft and jammy in the middle','Jammy yolk'],[9,'Set, still a bit creamy','Creamy yolk'],[11,'Firm. Good for a salad','Hard boiled'],[99,'Dry, with a grey ring','Too long']];
  html(root,'<div class="lbs"><span></span><span>Put it in once the water boils</span></div>');const lb=$('.lbs span',root);const r=range(root,'Minutes',3,12,d.m,.5,m=>{v.to=m;const n=N.find(q=>m<q[0]);roll(num,`${Math.floor(m)}${m%1?':30':':00'}`);sub.textContent=n[1];lb.textContent=n[2]});r.set(d.m);root.style.setProperty('--rc','#e8542e');
  tick(root,(t,dt)=>{const m=st(v,dt);u.k=clamp((m-3)/8.5);u.r=clamp((6.6-m)/3.2)*(1+Math.sin(t*1.5)*.03);u.bl=t%3.4<.13?1:0;s3.draw(t,dt);
    for(let i=0;i<3;i++){const q=(t*.3+i/3)%1;x.globalAlpha=Math.sin(q*Math.PI)*.35;x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();for(let j=0;j<12;j++)x.lineTo(150+i*38+Math.sin(j*.6+t*2+i)*6,168-q*34-j*4);x.stroke();x.globalAlpha=1}})}});

/* A cake that grows with the guest list */
gui({id:'cake',type:'How much do I need to make?',when:'Baking, party food, scaling a recipe',h:492,bg:'#ffc2d6',ink:'#5a1233',amb:'#ffd3e1',think:'Counting the slices',hint:'Slide the number of people',
cue:/\b(cake|bake|baking|recipe for \d+|(food|biryani|rice|snacks?) for \d+|how much .*(make|cook) for)\b/i,
qs:[['How big a cake for 24 people?','Two tiers, about 2 kilos. Everyone gets a proper slice.',{n:24}],['I’m baking for 8 friends','One small round is enough. It takes four eggs.',{n:8}]],
draw(root,d){
  const u={a:1,b:0,c:0,fl2:1},A=sp(.6,1,70,9),B=sp(0,0,90,10),C=sp(0,0,90,10),s3=solid(root,{h:492,b0:'#ffd9e6',b1:'#ff9dbd',at:[0,1.62,0],d:9.2,yaw:.2,pitch:.3,u,q:1.35,src:`
float dr(vec3 p,float r,float y,float N,float sd){float a=atan(p.z,p.x)/6.28318*N,i=floor(a),f=a-i-.5;float l=.14+.34*h1(i+sd);vec3 q=vec3(f*6.28318*r/N,p.y-y,length(p.xz)-r);float d=length(vec3(q.x,q.y+clamp(-q.y,0.,l),q.z))-.105;return sm(d,cy(p-vec3(0.,y+.02,0.),r+.05,.1,.09),.1);}
vec2 tier(vec3 p,float r,float h,float y,float m,float N){vec2 o=vec2(cy(p-vec3(0.,y+h*.5,0.),r,h*.5,.06),m);return U(o,vec2(dr(p,r,y+h,N,m*7.)*.8,m+.5));}
vec2 map(vec3 p){vec2 o=vec2(cy(p-vec3(0.,.42,0.),1.95,.06,.05),9.);o=U(o,vec2(sm(cy(p-vec3(0.,.2,0.),.3,.24,.05),cy(p-vec3(0.,.05,0.),.9,.05,.04),.25),9.));
 o=U(o,tier(p,1.5*a,.95,.48,1.,19.));float y=1.52;if(b>.02){o=U(o,tier(p,1.03*b,.8*b,y,2.,14.));}y+=.86*b;if(c>.02)o=U(o,tier(p,.62*c,.66*c,y,3.,10.));y+=.72*c;
 float R1=mix(mix(1.22*a,.74,b),.40,c),an=atan(p.z,p.x),N=mix(mix(8.,6.,step(.5,b)),4.,step(.5,c)),w=6.28318/N;an=mod(an+w*.5,w)-w*.5;vec3 q=vec3(length(p.xz)*cos(an),p.y-y,length(p.xz)*sin(an))-vec3(R1,0.,0.);
 o=U(o,vec2(cy(q-vec3(0.,.3,0.),.05,.26,.02),6.));o=U(o,vec2(ep(q-vec3(0.,.69+.02*sin(t*13.),0.),vec3(.062,.13,.062)*max(fl2,.01)),7.));
 vec3 s=p-vec3(0.,y+.2,0.);o=U(o,vec2(ep(s,vec3(.24,.26-.05*s.y,.24)),8.));if(b>.3){float M=11.,e=atan(p.z,p.x),z=6.28318/M;e=mod(e,z)-z*.5;vec3 k=vec3(length(p.xz)*cos(e),p.y,length(p.xz)*sin(e))-vec3(1.27,1.66,0.);o=U(o,vec2(ep(k,vec3(.15,.17,.15)*smoothstep(.3,.9,b)),8.));}return o;}
void skin(float m,vec3 p,vec3 n,inout vec3 q,inout vec4 k){float f=fract(m);k=vec4(.35,0.,0.,.45);
 if(m>8.7){q=vec3(1.);k=vec4(1.,0.,0.,.1);}else if(m>7.7){q=vec3(.93,.08,.16);vec2 e=vec2(atan(n.z,n.x)*3.,p.y*17.);q=mix(q,vec3(1.,.85,.4),smoothstep(.2,.1,length(fract(e)-.5)));k=vec4(.95,0.,0.,.3);}
 else if(m>6.7){q=vec3(1.,.72,.2);k=vec4(0.,0.,2.4,1.);}else if(m>5.7){q=mix(vec3(1.),vec3(.2,.55,1.),step(.5,fract(p.y*4.+atan(p.z,p.x)*2.)));}
 else if(f>.3){q=m<2.?vec3(1.,.36,.56):m<3.?vec3(1.,.97,.92):vec3(.36,.16,.11);k=vec4(.95,0.,0.,.4);if(m<2.&&n.y>.6){vec2 g=p.xz*7.,i=floor(g);float h=h2(i);vec2 w=fract(g)-.5;w=rt(h*6.)*w;if(h>.45&&abs(w.x)<.3&&abs(w.y)<.09)q=h>.8?vec3(1.,.85,.2):h>.6?vec3(.25,.7,1.):vec3(1.);}}
 else{q=m<1.5?vec3(1.,.93,.80):m<2.5?vec3(1.,.66,.78):vec3(1.,.90,.74);float l=smoothstep(.05,.02,abs(fract(p.y*2.1)-.5));q=mix(q,q*vec3(1.,.72,.66),l*.6);}}`});
  const x=s3.x,[num,sub]=top(root);html(root,'<div class="lbs"><span></span><span></span></div>');const[la,lb]=$$('.lbs span',root);
  const r=range(root,'People',4,60,d.n,1,n=>{roll(num,n+' people');A.to=clamp(.68+n/16*.32,.68,1);B.to=n>14?clamp(.72+(n-14)/16*.28,.72,1):0;C.to=n>34?clamp(.78+(n-34)/20*.22,.78,1):0;const kg=n*.085;sub.textContent=`${kg<1?Math.round(kg*20)*50+' g':kg.toFixed(1)+' kg'}, ${n>34?'three tiers':n>14?'two tiers':'one round'}`;la.textContent=`${Math.round(n/2)} eggs`;lb.textContent=`${Math.round(n*2.6)*10} g flour`});r.set(d.n);root.style.setProperty('--rc','#d61f5c');if(!still){A.v=.4;A.s=0}let out=0;hit(root,'Blow out the candles',90,120,200,150,()=>{out=out?0:1});
  const F=sp(1,1,60,9);tick(root,(t,dt)=>{F.to=out?0:1;u.a=Math.max(.3,st(A,dt));u.b=Math.max(0,st(B,dt));u.c=Math.max(0,st(C,dt));u.fl2=clamp(st(F,dt));s3.at=[0,1.62+u.b*.2+u.c*.35,0];s3.d=9.2+u.b*.6+u.c*1.7;s3.draw(t,dt)})}});

/* A cube that really solves itself */
gui({id:'cube',type:'Show me the next move',when:'Rubik’s cube, puzzles, sudoku',h:490,bg:'#3a2bd6',ink:'#fff',amb:'#c5c0ff',think:'Looking at all six sides',hint:'Tap next move, or drag to turn the cube',
cue:/\b(rubik\w*|cube|solve (this|my|the) (puzzle|sudoku)|sudoku|next move)\b/i,
qs:[['Solve my Rubik’s cube','Eight moves and it’s done. I’ll go one at a time.',{s:'RUfLDrBu'}],['I’m stuck on the last step of the cube','You’re close. Four moves from here.',{s:'RUru'}]],
draw(root,d){
  const tex=document.createElement('canvas');tex.width=64;tex.height=1;const tc=tex.getContext('2d'),COL=['#ff3b30','#ff9500','#ffffff','#ffd60a','#1fc16b','#1f7bff'],S=[];// a sticker is a place, a direction and a colour
  for(let f=0;f<6;f++)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const n=[0,0,0],p=[0,0,0],ax=f>>1,g=f%2?-1:1;n[ax]=g;p[ax]=g;p[(ax+1)%3]=a;p[(ax+2)%3]=b;S.push({p,n,c:f})}
  const M={R:[0,1,-1],L:[0,-1,1],U:[1,1,-1],D:[1,-1,1],F:[2,1,-1],B:[2,-1,1]},rot=(v,a,g)=>{const b=(a+1)%3,c=(a+2)%3,r=[...v];r[b]=-g*v[c];r[c]=g*v[b];return r},mv=m=>{const q=M[m.toUpperCase()],g=m===m.toUpperCase()?q[2]:-q[2];return[q[0],q[1],g]};
  const turn=m=>{const[a,l,g]=mv(m);for(const s of S)if(s.p[a]===l){s.p=rot(s.p,a,g);s.n=rot(s.n,a,g)}paint()},paint=()=>{for(const s of S){const ax=s.n.findIndex(v=>v),f=ax*2+(s.n[ax]<0?1:0),i=f*9+(s.p[(ax+1)%3]+1)*3+s.p[(ax+2)%3]+1;tc.fillStyle=COL[s.c];tc.fillRect(i,0,1,1)}tex.fresh=true};
  const inv=c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase();[...d.s].forEach(turn);const sol=[...d.s].reverse().map(inv);let i=0,cur=null,an=0,auto=false,wait=0;
  const u={T:tex,ax:[0,1,0],ly:9,th:0,hp:0},s3=solid(root,{h:490,b0:'#5a48f0',b1:'#2a1bb0',at:[0,1.75,0],d:10.4,yaw:.62,pitch:.42,free:true,u,src:`
vec3 rx(vec3 p){float a=-th;if(ax.x>.5)p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.yz;else if(ax.y>.5)p.zx=mat2(cos(a),sin(a),-sin(a),cos(a))*p.zx;else p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;return p;}
float cb(vec3 p,vec3 lo,vec3 hi){return bo(p-clamp(floor(p+.5),lo,hi),vec3(.485),.085);}
vec3 lp(vec3 p){return (p-vec3(0.,1.95+hp,0.))/.98;}
vec2 map(vec3 p){vec3 q=lp(p);if(ly>5.)return vec2(cb(q,vec3(-1.),vec3(1.)),1.)*vec2(.95,1.);vec3 lo=vec3(-1.),hi=vec3(1.);if(ly>0.)hi-=ax;else lo+=ax;float d=cb(q,lo,hi);vec3 k=rx(q);float e=cb(k,mix(vec3(-1.),vec3(ly),ax),mix(vec3(1.),vec3(ly),ax));return d<e?vec2(d*.85,1.):vec2(e*.85,2.);}
void skin(float m,vec3 p,vec3 n,inout vec3 c,inout vec4 k){vec3 q=lp(p),b=n;if(m>1.5){q=rx(q);b=rx(n);}c=vec3(.035,.035,.05);k=vec4(.8,0.,0.,0.);vec3 a=abs(b),r=clamp(floor(q+.5),-1.,1.);float f,g,h;vec2 e;if(a.x>a.y&&a.x>a.z){f=b.x>0.?0.:1.;g=r.y;h=r.z;e=q.yz-r.yz;}else if(a.y>a.z){f=b.y>0.?2.:3.;g=r.z;h=r.x;e=q.zx-r.zx;}else{f=b.z>0.?4.:5.;g=r.x;h=r.y;e=q.xy-r.xy;}
 vec3 z=abs(q);if(max(z.x,max(z.y,z.z))<1.44)return;vec2 w=abs(e)-.27;float s=length(max(w,0.))-.12;if(s<0.){c=texture2D(T,vec2((f*9.+(g+1.)*3.+h+1.+.5)/64.,.5)).rgb;k=vec4(.75,0.,.08,.2);}}`});
  const x=s3.x,[num,sub]=top(root),[fa,fb,bt]=foot(root,'','','Next move'),pop=conf(),NM={R:'Right side',L:'Left side',U:'Top',D:'Bottom',F:'Front',B:'Back'};
  const lab=()=>{const n=sol.length-i;roll(num,n?`${n} move${n>1?'s':''}`:'Solved');sub.textContent=n?'to go':'All six sides';const m=sol[i];fa.textContent=m?NM[m.toUpperCase()]:'Nice work';fb.textContent=m?`Turn it ${m===m.toUpperCase()?'right':'left'}`:'Shuffle it and try again';bt.textContent=m?'Next move':'Shuffle'};paint();lab();
  bt.style.background='#fff';bt.style.color='#1b1070';bt.onclick=()=>{auto=null;if(cur)return;if(i<sol.length)go();else{[...d.s].forEach(turn);i=0;lab()}};const go=()=>{cur=sol[i];an=0};
  tick(root,(t,dt)=>{if(auto===false&&!still&&t>1.1&&!cur&&i<2&&(wait-=dt)<0){go();wait=.5}if(cur){an+=still?1:dt/.5;const[a,l,g]=mv(cur);u.ax=[+(a===0),+(a===1),+(a===2)];u.ly=l;u.th=g*Math.PI/2*smooth(an);if(an>=1){turn(cur);cur=null;i++;u.ly=9;u.th=0;lab();if(i===sol.length)pop.pop(190,250,60,1.1)}}u.hp=Math.sin(t*1.4)*.09;s3.yaw=.62+Math.sin(t*.4)*.12+(i===sol.length?t*.7%TAU:0);s3.draw(t,dt);pop.draw(x,dt)})}});

/* Bars you can count */
gui({id:'gold',type:'What is it worth today?',when:'Gold, silver, fuel, old phones',h:490,bg:'#4a0f1e',ink:'#ffe9b8',amb:'#f3cf8a',think:'Checking today’s rate',hint:'Slide the grams and stack the bars',
cue:/\b(gold|silver|(price|rate) of (gold|silver|petrol)|what('s| is) .* worth)\b/i,
qs:[['What’s the gold price today?','₹14,200 a gram. Ten grams is ₹1,42,000.',{g:10}],['How much is 60 grams of gold worth?','₹8.52 lakh today, a little more than last week.',{g:60}]],
draw(root,d){
  const u={n:1,sp1:0},v=sp(0,1,16,8.5),s3=solid(root,{h:490,b0:'#7a1a30',b1:'#33060f',at:[0,1.05,0],d:8.6,yaw:.45,pitch:.33,u,free:true,src:`
float bar(vec3 p){float y=clamp(p.y,-.35,.35),k=1.-.3*y;p.x/=k;p.z/=1.-.12*y;float d=bo(p,vec3(.45,.27,.92),.07);d=max(d,-bo(p-vec3(0.,.29,0.),vec3(.30,.06,.72),.05));return d*.85;}
vec2 map(vec3 p){vec2 o=vec2(9.,1.);for(int i=0;i<10;i++){float f=float(i);if(f>n+.001)break;float g=clamp(n-f,0.,1.);if(g<=0.)break;float r=f<4.?0.:f<7.?1.:f<9.?2.:3.,k=f<4.?f:f<7.?f-4.:f<9.?f-7.:0.,c=(4.-r-1.)*.5;vec3 q=p-vec3((k-c)*.98,.3+r*.56+pow(1.-g,2.)*1.5,0.);q.xz*=rt((h1(f+2.)-.5)*.1+(1.-g)*2.);o=U(o,vec2(bar(q),1.+f*.01));}
 return o;}
void skin(float m,vec3 p,vec3 n,inout vec3 c,inout vec4 k){c=vec3(1.,.72,.24);c*=.96+.06*n2(p.xz*40.);k=vec4(1.,.93,0.,0.);}`});
  const x=s3.x,[num,sub]=top(root),RT=14200;html(root,'<div class="lbs"><span></span><span>Sample rate</span></div>');const lb=$('.lbs span',root);const r=range(root,'Grams',1,100,d.g,1,g=>{v.to=Math.ceil(g/10);roll(num,g*RT>=1e5?'₹'+(g*RT/1e5).toFixed(2)+' L':inr(g*RT));sub.textContent=`for ${g} gram${g>1?'s':''} of 24 carat`;lb.textContent=g<10?`${g} of 10 g bar`:`${g/10%1?(g/10).toFixed(1):g/10} ${g===10?'bar':'bars'} of 10 g`});r.set(d.g);root.style.setProperty('--rc','#ffc94d');root.style.setProperty('--rb','#ffffff2e');
  tick(root,(t,dt)=>{u.n=Math.max(.35,st(v,dt));s3.yaw=.45+Math.sin(t*.35)*.35;s3.at=[0,.75+clamp(u.n/10)*.65,0];s3.d=lerp(6.6,8.9,clamp(u.n/4));s3.draw(t,dt);for(let i=0;i<5;i++){const q=(t*.5+hash(i))%1,k=Math.floor(t*.5+hash(i)),a=110+hash(i,k)*170,b=200+hash(i,k+9)*140,z=Math.sin(q*Math.PI)*9;x.globalAlpha=Math.sin(q*Math.PI);pg(x,[[a,b-z],[a+z*.16,b-z*.16],[a+z,b],[a+z*.16,b+z*.16],[a,b+z],[a-z*.16,b+z*.16],[a-z,b],[a-z*.16,b-z*.16]],'#fff8dc');x.globalAlpha=1}})}});

/* Weak passwords leave the door open */
gui({id:'vault',type:'Is this safe enough?',when:'Passwords, PINs, app permissions',h:494,bg:'#b9f0d8',ink:'#06382a',amb:'#c6f5e0',think:'Trying to break in',hint:'Type a made-up password and watch the door',
cue:/\b(passwords?|passcode|pin code|hack(ed|er|ers)?|two.?factor|secure my|is my account safe)\b/i,
qs:[['Is my password strong enough?','No. “rohan123” takes less than a second to guess.',{p:'rohan123'}],['Make me a strong password','Four random words. Easy to remember, very hard to guess.',{p:'mango-tractor-violet-piano'}]],
draw(root,d){
  const u={op:1,dl:0,bl:0,md:0},O=sp(.2,1,34,7),D=sp(0,0,30,6),s3=solid(root,{h:494,b0:'#cffbe8',b1:'#7edcb6',at:[0,1.62,0],d:9.6,yaw:-.34,pitch:.2,u,src:`
vec3 dp(vec3 p){vec3 q=p-vec3(-1.32,1.75,1.18);q.xz=rt(op*1.9)*q.xz;return q-vec3(1.32,0.,0.);}
vec2 map(vec3 p){vec3 q=p-vec3(0.,1.75,0.);float b=bo(q,vec3(1.5,1.5,1.2),.16);b=max(b,-bo(q-vec3(0.,0.,.5),vec3(1.2,1.2,1.2),.08));vec2 o=vec2(b,1.);
 for(int i=0;i<4;i++){float s=i<2?-1.:1.,z=mod(float(i),2.)<.5?-1.:1.;o=U(o,vec2(cy(p-vec3(s*1.05,.14,z*.75),.2,.14,.04),4.));}
 if(op>.02){o=U(o,vec2(bo(q-vec3(0.,-.1,-.1),vec3(1.2,.04,.8),.02),4.));for(int i=0;i<3;i++){float f=float(i);vec3 c=q-vec3(-.7+f*.62,-1.16+.06,.1);float n=3.+f*2.;float y=clamp(floor(c.y/.11+.5),0.,n);o=U(o,vec2(cy(c-vec3(.03*sin(y*3.),y*.11,0.),.25,.05,.02),5.));}o=U(o,vec2(bo(q-vec3(.3,.1,.05),vec3(.5,.17,.28),.05),6.));}
 vec3 e=dp(p);float dd=bo(e,vec3(1.32,1.34,.14),.09);o=U(o,vec2(dd,2.));vec3 k=e-vec3(.0,-.32,.2);k.xy*=rt(dl);vec3 c=k.xzy;o=U(o,vec2(cy(c,.46,.09,.04),3.));float a=atan(k.y,k.x),w=2.0944;a=mod(a+w*.5,w)-w*.5;vec3 h=vec3(length(k.xy)*cos(a),length(k.xy)*sin(a),k.z-.17);o=U(o,vec2(cp(h,vec3(0.),vec3(.62,0.,0.),.055),3.));o=U(o,vec2(length(h-vec3(.66,0.,0.))-.12,7.));
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;o=U(o,vec2(ep(e-vec3(s*.42,.62,.15),vec3(.25,.27*(1.-bl*.9),.12)),8.));o=U(o,vec2(length(e-vec3(s*.42+.05*md,.60-.04*md,.255))-.095*(1.-bl),9.));vec3 br=e-vec3(s*.42,1.0,.2);br.xy*=rt(s*mix(.32,-.35,md));o=U(o,vec2(bo(br,vec3(.24,.045,.04),.03),9.));}
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;o=U(o,vec2(cy((e-vec3(1.36,s*.7,-.02)).yxz,.1,.12*op+.02,.02),3.));}return o;}
void skin(float m,vec3 p,vec3 n,inout vec3 c,inout vec4 k){if(m<1.5){vec3 q=p-vec3(0.,1.75,0.);c=vec3(.07,.55,.42);k=vec4(.7,.1,0.,.1);if(max(abs(q.x),abs(q.y))<1.22&&q.z<1.19)c=vec3(.03,.18,.15);}else if(m<2.5){c=vec3(.10,.68,.52);k=vec4(.75,.1,0.,.1);vec3 e=dp(p);float r=bo(vec3(e.xy,0.),vec3(1.16,1.18,1.),.12);c=mix(c,vec3(.05,.42,.32),smoothstep(.03,.0,abs(r)));}
 else if(m<3.5){c=vec3(.86,.9,.92);k=vec4(1.,.9,0.,0.);}else if(m<4.5){c=vec3(.04,.25,.2);}else if(m<5.5){c=vec3(1.,.74,.22);k=vec4(1.,.85,.1,0.);}else if(m<6.5){c=vec3(.45,.8,.45);k=vec4(.1,0.,.1,.3);}else if(m<7.5){c=vec3(1.,.3,.22);k=vec4(1.,0.,0.,.2);}else if(m<8.5){c=vec3(1.);k=vec4(1.,0.,.05,.3);}else{c=vec3(.02,.09,.08);k=vec4(1.,0.,0.,0.);}}`});
  const x=s3.x,[num,sub]=top(root);html(root,`<label class="vlt"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" aria-label="Try a password" value="${esc(d.p)}"></label>`);const inp=$('.vlt input',root),COM=/^(password|qwerty|admin|iloveyou|welcome|india|rohan|zoya|meera|dev|naman|1234)/i;
  const say=()=>{const p=inp.value,sets=[/[a-z]/,/[A-Z]/,/\d/,/[^a-zA-Z\d]/].reduce((a,r,i)=>a+(r.test(p)?[26,26,10,30][i]:0),0),words=(p.match(/[a-z]{4,}/gi)||[]).length;let bits=p.length*Math.log2(sets||1);if(words>2)bits=Math.min(bits,words*14+10);if(COM.test(p))bits=Math.min(bits,16+Math.max(0,p.length-8)*2.5);if(/^(.)\1*$/.test(p))bits=4;const s=Math.pow(2,bits)/1e10,T=[[1,'Under a second'],[60,'Seconds'],[3600,'Minutes'],[86400,'Hours'],[2.6e6,'Days'],[3.2e7,'Months'],[3.2e9,'Years'],[3.2e12,'Centuries'],[1/0,'Practically never']].find(q=>s<q[0]);num.textContent=T[1];sub.textContent=T[1][0]==='P'?'could a computer guess it':'for a computer to guess it';const k=clamp((bits-18)/42);O.to=p?1-smooth(k):1;D.to+=1.1};inp.oninput=say;say();num.style.fontSize='46px';num.style.lineHeight='1.1';
  tick(root,(t,dt)=>{u.op=clamp(st(O,dt),0,1.08);u.dl=st(D,dt);u.bl=t%3.7<.13?1:0;u.md=clamp(1-u.op);s3.draw(t,dt)})}});
}
