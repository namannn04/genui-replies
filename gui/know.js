// Answers you can play with: how tall is it, what will my savings become, what happened when.
{
const sp=(v,to,k=120,c=20)=>{const s=spring(v,k,c);s.to=to;return s};
const mixc=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))))})`;

/* Silhouettes, drawn standing on 0,0 and h tall */
const poly=(x,h,p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a*h,-b*h):x.moveTo(a*h,-b*h));x.closePath();x.fill()};
const BUILD=[
  {n:'You',m:1.7,c:'#ff5a36',f(x,h){x.beginPath();x.arc(0,-h*.915,h*.08,0,TAU);x.fill();rr(x,-h*.13,-h*.81,h*.26,h*.42,h*.09);x.fill();rr(x,-h*.105,-h*.5,h*.095,h*.5,h*.04);x.fill();rr(x,h*.01,-h*.5,h*.095,h*.5,h*.04);x.fill()}},
  {n:'Qutub Minar',m:73,c:'#c8553d',f(x,h){const s=[[0,.1],[.4,.066],[.55,.05],[.69,.04],[.88,.028],[1,.016]];for(let i=0;i<5;i++){const[a,w]=s[i],[b,v]=s[i+1];poly(x,h,[[-w,a],[w,a],[v,b],[-v,b]]);if(h>50){x.save();x.globalAlpha*=.22;x.fillStyle='#fff';for(let k=-1;k<2;k+=2)poly(x,h,[[k*w*.55-.004,a],[k*w*.55+.004,a],[k*v*.55+.003,b],[k*v*.55-.003,b]]);x.restore()}if(i<4)poly(x,h,[[-v*1.45,b-.012],[v*1.45,b-.012],[v*1.45,b+.006],[-v*1.45,b+.006]])}}},
  {n:'Statue of Unity',m:182,c:'#8a6a4f',f(x,h){poly(x,h,[[-.15,0],[.15,0],[.13,.03],[-.13,.03]]);poly(x,h,[[-.085,.03],[-.012,.03],[-.008,.3],[-.075,.3]]);poly(x,h,[[.012,.03],[.085,.03],[.075,.3],[.008,.3]]);x.beginPath();x.moveTo(-h*.1,-h*.2);x.quadraticCurveTo(-h*.13,-h*.6,-h*.115,-h*.8);x.quadraticCurveTo(-h*.09,-h*.865,-h*.03,-h*.875);x.lineTo(h*.03,-h*.875);x.quadraticCurveTo(h*.09,-h*.865,h*.115,-h*.8);x.quadraticCurveTo(h*.13,-h*.6,h*.1,-h*.2);x.closePath();x.fill();x.beginPath();x.ellipse(0,-h*.94,h*.042,h*.06,0,0,TAU);x.fill();if(h>70){x.save();x.globalAlpha*=.2;x.strokeStyle='#fff';x.lineWidth=h*.012;x.beginPath();x.moveTo(-h*.07,-h*.85);x.quadraticCurveTo(h*.03,-h*.55,h*.02,-h*.21);x.moveTo(h*.075,-h*.84);x.quadraticCurveTo(h*.06,-h*.5,h*.07,-h*.21);x.stroke();x.restore()}}},
  {n:'Eiffel Tower',m:330,c:'#5b4a6e',f(x,h){const w=y=>.19*Math.pow(1-y,2.6)+.012;x.beginPath();for(let i=0;i<=24;i++)x.lineTo(-w(i/25)*h,-i/25*h*.93);x.lineTo(0,-h);for(let i=24;i>=0;i--)x.lineTo(w(i/25)*h,-i/25*h*.93);x.lineTo(h*.115,0);x.quadraticCurveTo(h*.1,-h*.13,0,-h*.135);x.quadraticCurveTo(-h*.1,-h*.13,-h*.115,0);x.closePath();x.fill();poly(x,h,[[-.15,.165],[.15,.165],[.145,.19],[-.145,.19]]);poly(x,h,[[-.085,.35],[.085,.35],[.08,.37],[-.08,.37]]);if(h>70){x.save();x.globalAlpha*=.25;x.strokeStyle='#fff';x.lineWidth=h*.005;x.beginPath();for(let i=1;i<14;i++){const a=.19+i*.045,b=a+.045,p=w(a/.93)*.7,q=w(b/.93)*.7;x.moveTo(-p*h,-a*h);x.lineTo(q*h,-b*h);x.moveTo(p*h,-a*h);x.lineTo(-q*h,-b*h)}x.stroke();x.restore()}}},
  {n:'Burj Khalifa',m:828,c:'#17306e',f(x,h){const L=[[.1,.12],[.088,.2],[.076,.3],[.064,.39],[.053,.48],[.043,.56],[.033,.64],[.024,.71],[.014,.78],[.006,.9]],R=[[.095,.08],[.084,.16],[.072,.25],[.06,.345],[.049,.435],[.039,.52],[.029,.6],[.02,.68],[.012,.755],[.006,.9]],p=[[-.1,0]];L.forEach(([w,y],i)=>{p.push([-w,y]);if(L[i+1])p.push([-L[i+1][0],y])});p.push([-.001,1],[.001,1]);[...R].reverse().forEach(([w,y],i,a)=>{p.push([w,y]);const n=a[i+1];if(n)p.push([w,n[1]])});p.push([.095,0]);poly(x,h,p);x.save();x.globalAlpha*=.3;x.fillStyle='#bcd4ff';for(const w of[-.05,-.018,.018,.05])poly(x,h,[[w-.004,0],[w+.004,0],[w*.55+.003,.44-Math.abs(w)],[w*.55-.003,.44-Math.abs(w)]]);x.restore()}}];
BUILD.reduce((p,b)=>{b.x=p?p.x+b.m*.44:0;return b},null);
gui({id:'tall',type:'How big is it, really?',when:'Heights, sizes, distances',h:490,bg:'#9fd4ff',ink:'#0b1a3d',amb:'#a9d6ff',think:'Standing them side by side',hint:'Slide to zoom from you to the top',
cue:/\bhow (tall|high|big|large) (is|are|was)\b/i,
qs:[['How tall is the Burj Khalifa?','828 metres. That’s about eleven Qutub Minars.',{to:4}],['How tall is the Statue of Unity?','182 metres. That’s two and a half Qutub Minars.',{to:2}]],
draw(root,d){
  const x=stage(root,490),G=396,T=BUILD[d.to],B=BUILD[1],v=sp(0,0,26,10);let mine=false;
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><input type="range" min="0" max="${d.to}" step=".001" value="0" aria-label="Zoom out">`);const num=$('.num',root),sub=$('.sub',root),inp=$('input',root);
  inp.oninput=()=>{mine=true;v.to=+inp.value;v.k=90;v.c=18};
  tick(root,(t,dt)=>{if(!mine)v.to=t<.8?0:Math.min(d.to,(t-.8)*1.5);if(still&&!mine)v.v=v.to;v.step(dt);if(!mine)inp.value=v.v;inp.style.setProperty('--k',v.v/d.to);
    const u=clamp(v.v,0,d.to),i=Math.min(3,Math.floor(u)),a=BUILD[i],b=BUILD[i+1],f=u-i,h=a.m*Math.pow(b.m/a.m,f),S=252/h,fx=lerp(a.x,b.x,(h-a.m)/(b.m-a.m)),k=u/4;
    const g=x.createLinearGradient(0,0,0,G);g.addColorStop(0,mixc([120,196,255],[58,92,214],k));g.addColorStop(1,mixc([226,244,255],[255,206,176],k));x.fillStyle=g;x.fillRect(0,0,W,490);
    // sun and clouds hang at real heights, so they sink as you zoom out
    x.fillStyle='#fff6d8';x.beginPath();x.arc(66,G-lerp(120,64,k),27,0,TAU);x.fill();
    for(let c=0;c<16;c++){const m=[14,60,210,640][c%4]*(1+hash(c,1)*.5),r=m*.13*S,X=250+((hash(c,4)-.55)*m*3.4)*S+Math.sin(t*.12+c)*5,Y=G-m*S;if(r<5||r>120||Y<205)continue;x.globalAlpha=.75*clamp((r-5)/12)*clamp((120-r)/60);x.fillStyle='#fff';x.beginPath();x.ellipse(X,Y,r*1.9,r*.5,0,0,TAU);x.ellipse(X-r*.5,Y-r*.35,r*.75,r*.55,0,0,TAU);x.ellipse(X+r*.45,Y-r*.5,r*.9,r*.7,0,0,TAU);x.fill()}x.globalAlpha=1;
    const X=o=>248+(o.x-fx)*S;
    // how many Qutub Minars fit
    const end=clamp((u-d.to+.12)*9)*clamp(t-1),n=T.m/B.m,sx=n>4?192:136;if(end>0){for(let q=0;q<Math.ceil(n);q++){const o=ease(end*2.2-q*.1);if(o<=0)continue;const H=B.m*S;x.save();x.beginPath();x.rect(0,G-T.m*S,W,T.m*S+2);x.clip();x.translate(sx,G-q*H-(1-o)*30);x.globalAlpha=o;x.fillStyle=q%2?'#e2785a':B.c;B.f(x,H);x.restore()}x.globalAlpha=end;x.fillStyle=k>.8?'#fff':'#0b1a3d';x.font='600 15px "Host Grotesk"';x.textAlign='right';const tx=n>4?'11 Minars':'2½ Minars';x.fillText(tx,sx-22,G-T.m*S*.5+5);x.globalAlpha=1}
    BUILD.forEach((o,j)=>{if(j>d.to)return;const H=o.m*S,px=X(o);if(H<2||H>1800||px<-300||px>700)return;x.save();x.translate(px,G);x.fillStyle='#0b1a3d22';x.beginPath();x.ellipse(H*.06,2,H*.2,Math.min(9,H*.022),0,0,TAU);x.fill();x.globalAlpha=(j===1&&d.to!==1?1-end:1)*clamp(H/6);x.fillStyle=o.c;o.f(x,H);x.restore()});
    x.fillStyle=mixc([112,190,110],[38,92,84],k);x.fillRect(0,G,W,94);
    const c=BUILD[Math.round(u)];roll(num,(h<10?h.toFixed(1):Math.round(h))+' m');sub.textContent=c.n;root.style.color=k>.42?'#fff':'#0b1a3d'});
}});

const fv=(m,y)=>{const r=.08/12;return m*(Math.pow(1+r,y*12)-1)/r};
gui({id:'save',type:'What if I change the numbers?',when:'Savings, loans, plans, any “what if”',h:476,bg:'linear-gradient(#0d4a3a,#062b22)',ink:'#fff',amb:'#a5e3c4',think:'Working out each year',hint:'Move either slider and watch the coins',
cue:/\b(if i (save|invest|put)|save up|savings?|how long .*save)\b/i,
qs:[['What if I save ₹10,000 every month?','About ₹18.3 lakh in ten years, at 8% a year.',{m:10000,y:10}],['How long to save up for a ₹5 lakh bike?','Four years, if you put in ₹9,000 a month.',{m:9000,y:4}]],
draw(root,d){
  const x=stage(root,476),H=[...Array(20)].map(()=>[sp(0,0,90,13),sp(0,0,90,13)]);let m=d.m,y=d.y,go=0;
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div><div class="two"><label><span>Each month <b class="mv"></b></span><input class="im" type="range" min="1000" max="50000" step="1000" value="${m}"></label><label><span>For <b class="yv"></b></span><input class="iy" type="range" min="1" max="20" step="1" value="${y}"></label></div>`);
  const num=$('.num',root),sub=$('.sub',root),im=$('.im',root),iy=$('.iy',root);
  const set=()=>{const T=fv(m,y),P=m*y*12,big=Math.max(T,2e5);roll(num,lakh(T));sub.textContent=`${lakh(P)} from you, ${lakh(T-P)} added by interest`;$('.mv',root).textContent=inr(m);$('.yv',root).textContent=y+(y>1?' years':' year');im.style.setProperty('--k',(m-1000)/49000);iy.style.setProperty('--k',(y-1)/19);H.forEach((h,i)=>{const on=i<y,k=196/big;h[0].to=on?m*(i+1)*12*k:0;h[1].to=on?(fv(m,i+1)-m*(i+1)*12)*k:0})};
  im.oninput=()=>{m=+im.value;set()};iy.oninput=()=>{y=+iy.value;set()};set();const wide=sp(y,y,120,20);
  tick(root,(t,dt)=>{wide.to=y;const n=wide.step(dt);x.clearRect(0,0,W,476);const base=352,step=Math.min(62,334/n),r=Math.min(25,step*.46),ry=r*.34,x0=190-(n-1)*step/2;
    const g=x.createRadialGradient(190,base,10,190,base,230);g.addColorStop(0,'#2f9b7766');g.addColorStop(1,'#2f9b7700');x.fillStyle=g;x.fillRect(0,150,W,326);
    for(let i=0;i<20;i++){const h=H[i];if(t>.25+i*.06||still){h[0].step(dt);h[1].step(dt)}if(still&&!go){h[0].v=h[0].to;h[1].v=h[1].to}const a=Math.max(0,h[0].v),b=Math.max(0,h[1].v),cx=x0+i*step;if(a+b<1||cx>W+30)continue;
      x.fillStyle='#0005';x.beginPath();x.ellipse(cx+r*.25,base+ry*.7,r*1.25,ry*1.2,0,0,TAU);x.fill();
      const tube=(y0,h,c0,c1,c2)=>{if(h<.5)return;const q=x.createLinearGradient(cx-r,0,cx+r,0);q.addColorStop(0,c1);q.addColorStop(.3,c0);q.addColorStop(.55,c1);q.addColorStop(1,c2);x.fillStyle=q;x.beginPath();x.moveTo(cx-r,y0-h);x.lineTo(cx-r,y0);x.ellipse(cx,y0,r,ry,0,Math.PI,0,true);x.lineTo(cx+r,y0-h);x.closePath();x.fill();
        x.strokeStyle='#0000002e';x.lineWidth=1;for(let k=6;k<h;k+=6){x.beginPath();x.ellipse(cx,y0-k,r,ry,0,Math.PI,0,true);x.stroke()}
        x.fillStyle=c0;x.beginPath();x.ellipse(cx,y0-h,r,ry,0,0,TAU);x.fill();x.strokeStyle=c2;x.globalAlpha=.55;x.beginPath();x.ellipse(cx,y0-h,r*.68,ry*.66,0,0,TAU);x.stroke();x.globalAlpha=1};
      tube(base,a,'#ffe28a','#f5b62e','#b06f0d');tube(base-a,b,'#c9ffe1','#4fdc9a','#14805a');
      if(step>30||i===0||i===y-1||(i+1)%5===0&&i<y-2){x.fillStyle='#ffffffb8';x.font='500 12px "Host Grotesk"';x.textAlign='center';x.fillText(i+1,cx,base+26)}}go=1});
}});

/* A flight through time */
const E={
sput:'<path d="M58 62L14 100M50 72L22 116M66 54L104 12M74 62L118 32" stroke="#dfe6f5" stroke-width="3"/><circle cx="62" cy="62" r="24" fill="#e8edf8"/><path d="M62 38a24 24 0 0 1 0 48 34 34 0 0 0 0-48" fill="#8d9ac0"/><circle cx="54" cy="54" r="6" fill="#fff"/>',
gag:'<circle cx="64" cy="58" r="40" fill="#f4f6fb"/><path d="M34 60a30 27 0 0 1 60 0q-4 22-30 22t-30-22z" fill="#ff8a3c"/><path d="M40 52q8-16 24-16" stroke="#fff" stroke-width="5" opacity=".7"/><rect x="42" y="94" width="44" height="18" rx="7" fill="#ff5a36"/>',
moon:'<circle cx="64" cy="64" r="48" fill="#e9e4d6"/><circle cx="44" cy="46" r="10" fill="#cfc8b4"/><circle cx="86" cy="84" r="13" fill="#cfc8b4"/><circle cx="50" cy="92" r="6" fill="#cfc8b4"/><path d="M74 70V24" stroke="#20263c" stroke-width="3"/><path d="M75 25q12 6 26-1v18q-14 7-26 1z" fill="#ff5a36"/>',
hub:'<g transform="rotate(-28 64 64)"><rect x="34" y="50" width="62" height="28" rx="5" fill="#dfe6f5"/><rect x="34" y="66" width="62" height="12" rx="4" fill="#97a4c8"/><rect x="26" y="47" width="12" height="34" rx="3" fill="#20263c"/><path d="M52 12h26v34H52zM52 82h26v34H52z" fill="#3f7bff"/><path d="M65 12v34M65 82v34M52 29h26M52 99h26" stroke="#bcd2ff" stroke-width="2"/></g>',
iss:'<rect x="10" y="58" width="108" height="6" fill="#aeb9d6"/><g fill="#ffb52e"><rect x="12" y="22" width="13" height="78" rx="2"/><rect x="29" y="22" width="13" height="78" rx="2"/><rect x="86" y="22" width="13" height="78" rx="2"/><rect x="103" y="22" width="13" height="78" rx="2"/></g><rect x="54" y="36" width="20" height="54" rx="9" fill="#f4f6fb"/><rect x="46" y="54" width="36" height="16" rx="8" fill="#dfe6f5"/>',
chan:'<path d="M4 108q60-20 120 0v16H4z" fill="#cfc8b4"/><path d="M40 72L24 106M88 72l16 34M52 76l-6 30M76 76l6 30" stroke="#dfe6f5" stroke-width="4"/><rect x="36" y="42" width="56" height="34" rx="4" fill="#ffc53d"/><path d="M36 58h56" stroke="#d98b12" stroke-width="3"/><rect x="50" y="28" width="28" height="14" rx="3" fill="#3f7bff"/><path d="M64 28V14" stroke="#dfe6f5" stroke-width="3"/><circle cx="64" cy="13" r="4" fill="#ff5a36"/>',
bell:'<rect x="30" y="100" width="68" height="14" rx="5" fill="#6b3a1e"/><rect x="58" y="42" width="12" height="60" fill="#8f5228"/><path d="M52 18h24l10 26H42z" fill="#e0a64a"/><ellipse cx="64" cy="18" rx="14" ry="5" fill="#20263c"/><path d="M86 74q22 0 22 22" stroke="#e0a64a" stroke-width="4"/>',
brick:'<rect x="42" y="30" width="44" height="86" rx="7" fill="#f0ead9"/><rect x="74" y="4" width="8" height="30" rx="4" fill="#20263c"/><g fill="#20263c"><rect x="50" y="40" width="28" height="7" rx="3"/><circle cx="54" cy="62" r="4"/><circle cx="64" cy="62" r="4"/><circle cx="74" cy="62" r="4"/><circle cx="54" cy="75" r="4"/><circle cx="64" cy="75" r="4"/><circle cx="74" cy="75" r="4"/><circle cx="54" cy="88" r="4"/><circle cx="64" cy="88" r="4"/><circle cx="74" cy="88" r="4"/></g>',
sms:'<path d="M14 30q0-14 14-14h72q14 0 14 14v44q0 14-14 14H56l-24 24V88h-4q-14 0-14-14z" fill="#4fdc9a"/><g fill="#0b3a28"><circle cx="42" cy="52" r="7"/><circle cx="64" cy="52" r="7"/><circle cx="86" cy="52" r="7"/></g>',
iph:'<rect x="36" y="8" width="56" height="112" rx="12" fill="#20263c"/><rect x="41" y="20" width="46" height="80" rx="3" fill="#8fb6ff"/><g fill="#fff"><rect x="46" y="26" width="10" height="10" rx="3"/><rect x="59" y="26" width="10" height="10" rx="3"/><rect x="72" y="26" width="10" height="10" rx="3"/><rect x="46" y="41" width="10" height="10" rx="3"/><rect x="59" y="41" width="10" height="10" rx="3"/></g><circle cx="64" cy="110" r="6" fill="#4a5270"/>',
five:'<path d="M64 118V56" stroke="#dfe6f5" stroke-width="7"/><path d="M44 118h40" stroke="#dfe6f5" stroke-width="7"/><circle cx="64" cy="48" r="9" fill="#ff5a36"/><path d="M44 68a28 28 0 0 1 0-40M84 68a28 28 0 0 0 0-40M31 81a46 46 0 0 1 0-66M97 81a46 46 0 0 0 0-66" stroke="#ffb52e" stroke-width="6"/>'};
gui({id:'time',type:'What happened, in order?',when:'History, timelines, how something began',h:480,bg:'radial-gradient(circle at 50% 42%,#46309a,#150c3d 62%)',ink:'#fff',amb:'#c6b9ff',think:'Putting the years in order',hint:'Drag up or down to fly through the years',
cue:/\b(history of|timeline|in order|over the years|how did .* (begin|start))\b/i,
qs:[['Show me the history of space travel','From one small satellite to the Moon’s south pole.',[[1957,'sput','Sputnik','The first satellite'],[1961,'gag','Yuri Gagarin','The first person in space'],[1969,'moon','Apollo 11','The first steps on the Moon'],[1990,'hub','Hubble','A telescope above the air'],[2000,'iss','Space station','People have lived there since'],[2023,'chan','Chandrayaan-3','First near the south pole']]],
['Show me the history of the phone','It took 131 years to get from Bell to the iPhone.',[[1876,'bell','The telephone','Bell gets the patent'],[1973,'brick','The mobile call','Made on a New York street'],[1992,'sms','The text message','It said Merry Christmas'],[2007,'iph','The iPhone','Buttons disappear'],[2019,'five','5G','Networks get far faster']]]],
draw(root,d){
  const x=stage(root,480),N=d.length,p=sp(-1.6,0,30,11);let held=false,py,mine=false;
  html(root,`<div class="fly">${d.map(e=>`<div class="ep"><svg viewBox="0 0 128 128" fill="none" stroke-linecap="round" stroke-linejoin="round">${E[e[1]]}</svg><b>${e[2]}</b><span>${e[3]}</span></div>`).join('')}</div><div class="yr"><b class="num"></b></div><div class="rail">${d.map((e,i)=>`<button aria-label="${e[0]}, ${e[2]}"></button>`).join('')}</div>`);
  const ep=$$('.ep',root),num=$('.num',root),bt=$$('.rail button',root);let cur=-1;bt.forEach((b,i)=>b.onclick=()=>{mine=true;p.to=i});
  drag(root,(a,b,k)=>{if(k==='down'){held=true;mine=true;py=b}if(k==='move'){p.to=clamp(p.to+(b-py)/120,-.3,N-.7);py=b}if(k==='up'){held=false;p.to=clamp(Math.round(p.to),0,N-1)}});
  tick(root,(t,dt)=>{if(!mine)p.to=t<.2?-1.6:clamp(Math.floor((t-.2)/2.3),0,N-1);if(still&&!mine)p.v=p.to;const v=p.step(dt),f=clamp(v,0,N-1),i=Math.min(N-2,Math.floor(f));roll(num,Math.round(lerp(d[i][0],d[i+1][0],f-i)));const c=Math.round(f);if(c!==cur){cur=c;bt.forEach((b,k)=>b.setAttribute('aria-pressed',k===c))}
    ep.forEach((e,k)=>{const z=(k-v),s=1/(1+z*1.05);const vis=z>-.75;e.style.visibility=vis?'visible':'hidden';if(!vis)return;const sx=Math.sin(k*2.4)*60*clamp(z,0,3),sy=-clamp(z,0,3)*46;e.style.transform=`translate(${sx*s*1.4}px,${sy}px) scale(${s})`;e.style.opacity=z<0?clamp(1+z*2.1):clamp(1.15-z*.42)*(z>.5?.75:1);e.style.zIndex=40-k});
    x.clearRect(0,0,W,480);const q=v*1.0;for(let r=0;r<11;r++){const z=((r-q*2.2)%11+11)%11,s=1/(.12+z*.24);x.globalAlpha=clamp(z*.6)*clamp(1-z/11)*.55;x.strokeStyle='#a78bff';x.lineWidth=Math.min(5,s*.9);rr(x,190-95*s,190-105*s,190*s,210*s,46*s);x.stroke()}
    x.fillStyle='#fff';for(let k=0;k<110;k++){const z=((hash(k,2)*9-q*1.8-t*.05)%9+9)%9,s=1/(.1+z*.2),a=hash(k,5)*TAU,R=60+hash(k,8)*90;x.globalAlpha=clamp(1-z/9)*clamp(z);x.beginPath();x.arc(190+Math.cos(a)*R*s,190+Math.sin(a)*R*s,Math.min(2.6,s*.55),0,TAU);x.fill()}x.globalAlpha=1});
}});
}
