// Drawing helpers shared by the newer cards.
const K=(()=>{
const sp=(v,to,k=120,c=20)=>{const s=spring(v,k,c);s.to=to;return s};
const st=(s,dt)=>{s.step(dt);if(still){s.v=s.to;s.s=0}return s.v};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const p=hx(a),q=hx(b);return`rgb(${p.map((v,i)=>Math.round(lerp(v,q[i],clamp(t))))})`};
const ci=(x,a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,Math.max(0,r),0,TAU);x.fill()};
const el=(x,a,b,r,s,f,o=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,Math.max(0,r),Math.max(0,s),o,0,TAU);x.fill()};
const pg=(x,p,f)=>{x.fillStyle=f;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};
const bx=(x,a,b,w,h,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),r);x.fill()};
const ln=(x,p,c,w=2)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const arc=(x,a,b,r,s,e,c,w=2)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.arc(a,b,Math.max(0,r),s,e);x.stroke()};
const pa=(x,d,f,s,w=2)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke(p)}};
const tx=(x,s,a,b,z,c,al='center',w=600)=>{x.font=`${w} ${z}px "Host Grotesk"`;x.textAlign=al;x.fillStyle=c;x.fillText(s,a,b)};
const gr=(x,y0,y1,...c)=>{const g=x.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const glow=(x,a,b,r,c)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)};
const at=(x,a,b,f,r=0,s=1,s2=s)=>{x.save();x.translate(a,b);if(r)x.rotate(r);if(s!==1||s2!==1)x.scale(s,s2);f();x.restore()};
const cloud=(x,a,b,s,c)=>{el(x,a,b,34*s,11*s,c);ci(x,a-12*s,b-7*s,12*s,c);ci(x,a+7*s,b-11*s,16*s,c);ci(x,a+20*s,b-3*s,9*s,c)};
// A head. o: s skin, h hair, l long hair, m mood (-1 to 1), b blink, look
const SK=['#c98455','#e0a57a','#8a5232','#b87345'];
const head=(x,a,b,r,o={})=>at(x,a,b,()=>{const s=o.s||SK[0],h=o.h||'#24140f',m=o.m??1,l=(o.look||0)*1.6;if(o.l)for(const k of[-1,1]){el(x,k*11.5,5,5.4,14,h,-k*.1)}el(x,-12,2,2.600,3.600,s);el(x,12,2,2.600,3.600,s);el(x,0,1,11.800,12.800,s);x.fillStyle=h;x.beginPath();x.arc(0,-2.500,12.600,Math.PI,0);x.quadraticCurveTo(7,-8,1,-7);x.quadraticCurveTo(-8,-7,-12.600,-2.500);x.fill();
  if(o.bun)ci(x,0,-16,6,h);if(o.b){ln(x,[[-6+l,2],[-2.500+l,2]],'#1c1210',1.500);ln(x,[[2.500+l,2],[6+l,2]],'#1c1210',1.500)}else{ci(x,-4.300+l,2,1.600,'#1c1210');ci(x,4.300+l,2,1.600,'#1c1210')}el(x,-7.500,6,2.400,1.500,'#ff5a5a40');el(x,7.500,6,2.400,1.500,'#ff5a5a40');x.strokeStyle='#1c1210';x.lineWidth=1.500;x.beginPath();x.moveTo(-3.500+l,7);x.quadraticCurveTo(l,7+m*3.600,3.500+l,7);x.stroke()},0,r/12.8);
// Bits of paper that fall
const conf=(C=['#ff5a36','#ffc53d','#7a3cff','#1f6bff','#0fa968','#ffffff'])=>{let p=[];return{pop(X,Y,n=50,v=1){if(!still)for(let i=0;i<n;i++)p.push([X,Y,(Math.random()-.5)*400*v,(-160-Math.random()*300)*v,Math.random()*TAU,C[i%C.length]])},draw(x,dt){p=p.filter(c=>{c[3]+=440*dt;c[2]*=.988;c[0]+=c[2]*dt;c[1]+=c[3]*dt;c[4]+=dt*6;at(x,c[0],c[1],()=>{x.scale(1,Math.cos(c[4]*2));x.fillStyle=c[5];x.fillRect(-4.500,-3,9,6)},c[4]);return c[1]<520})}}};
// A clear button laid over something drawn on the canvas
const hit=(root,label,a,b,w,h,f)=>{const e=document.createElement('button');e.className='hitb';e.ariaLabel=label;e.style.cssText=`left:${a}px;top:${b}px;width:${w}px;height:${h}px`;e.onclick=()=>f(e);root.append(e);return e};
const top=(root,a='',b='')=>{html(root,'<div class="top col"><b class="num"></b><span class="sub"></span></div>');const n=$('.num',root),s=$('.sub',root);n.textContent=a;s.textContent=b;return[n,s]};
const foot=(root,a,b,c)=>{html(root,`<div class="foot"><div><b class="fa"></b><span class="fb"></span></div>${c?`<button class="pill">${esc(c)}</button>`:''}</div>`);const f=$('.foot',root),A=$('.fa',f),B=$('.fb',f);A.textContent=a;B.textContent=b;return[A,B,$('.pill',f)]};
const range=(root,label,min,max,v,step,f)=>{html(root,`<input class="rg" type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${v}">`);const i=[...root.querySelectorAll('.rg')].pop(),s=()=>i.style.setProperty('--k',(i.value-min)/(max-min));i.oninput=()=>{s();f(+i.value,true)};i.set=n=>{i.value=n;s();f(+i.value)};s();return i};
const chips=(root,names,on,f,multi)=>{html(root,`<div class="chips">${names.map((n,i)=>`<button aria-pressed="${multi?!!on[i]:i===on}">${esc(n)}</button>`).join('')}</div>`);const b=$$('.chips button',root);b.forEach((e,i)=>e.onclick=()=>{if(multi)e.setAttribute('aria-pressed',e.ariaPressed!=='true');else b.forEach((o,k)=>o.setAttribute('aria-pressed',k===i));f(i,e.ariaPressed==='true')});return b};
return{sp,st,hx,mix,ci,el,pg,bx,ln,arc,pa,tx,gr,glow,at,cloud,SK,head,conf,hit,top,foot,range,chips}})();
