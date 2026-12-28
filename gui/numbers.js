// Work with numbers and time: spreadsheet, sales in 3D, project plan, time zones.
{
const n0=n=>Math.round(n).toLocaleString('en-IN').replace('-','−'),pct=n=>(n<0?'−':'+')+Math.abs(n*100).toFixed(1)+'%';
gui({id:'xls',work:1,type:'Work it out in my sheet',when:'Spreadsheets, formulas, comparisons',h:486,bg:'#fff',ink:'#1c1f24',amb:'#b9e6c9',think:'Opening your sheet',hint:'Tap any cell to see its formula, then sort',
cue:/\b(sheets?|spreadsheet|excel|csv|formula|product is losing|column)\b/i,
qs:[['Compare city sales in my sheet','Pune grew the most. Only Jaipur went down.',{tab:['Sales','Targets','Team'],h:['City','Nov','Dec','Growth'],r:[['Mumbai',412000,448000],['Delhi',386000,401000],['Pune',164000,233000],['Bengaluru',298000,341000],['Chennai',187000,205000],['Jaipur',142000,121000],['Kochi',96000,113000]],f:r=>`=C${r}/B${r}-1`,v:(a,b)=>b/a-1,s:pct,sort:'growth',best:2}],
['Which product is losing money?','Posters. They cost ₹5,000 more than they earn.',{tab:['Shop','Stock','Orders'],h:['Product','Sales','Cost','Profit'],r:[['Candles',84000,52000],['Mugs',61000,38000],['Tote bags',47000,29000],['Posters',36000,41000],['Notebooks',72000,44000],['Pins',18000,7000],['Lamps',95000,71000]],f:r=>`=B${r}-C${r}`,v:(a,b)=>a-b,s:n0,sort:'profit',best:3}]],
draw(root,d){
  const X=[28,124,208,292,380],RH=34,Y0=88,N=d.r.length,vals=d.r.map(r=>d.v(r[1],r[2])),mx=Math.max(...vals.map(Math.abs)),tot=[1,2].map(k=>d.r.reduce((s,r)=>s+r[k],0)),L='ABCD';
  const cell=(k,c,s)=>`<button class="c c${k} ${c||''}" style="left:${X[k]}px;width:${X[k+1]-X[k]}px">${s}</button>`;
  html(root,`<div class="fx"><b class="ad"></b><i>fx</i><span class="fm"></span></div><div class="ch">${[...L].map((l,k)=>`<span style="left:${X[k]}px;width:${X[k+1]-X[k]}px">${l}</span>`).join('')}</div>${[...Array(N+2)].map((_,i)=>`<div class="rn" style="top:${Y0+i*RH}px">${i+1}</div>`).join('')}
<div class="xr h" style="transform:translateY(${Y0}px)">${d.h.map((h,k)=>cell(k,'',h)).join('')}</div>${d.r.map((r,i)=>`<div class="xr">${cell(0,'',r[0])}${cell(1,'',n0(r[1]))}${cell(2,'',n0(r[2]))}${cell(3,vals[i]<0?'neg':'pos',`<i style="--w:${Math.abs(vals[i])/mx}"></i><u></u>`)}</div>`).join('')}<div class="xr t" style="transform:translateY(${Y0+(N+1)*RH}px)">${cell(0,'','Total')}${cell(1,'','<u></u>')}${cell(2,'','<u></u>')}${cell(3,'','<u></u>')}</div>
<div class="sel"><i></i></div><div class="tabs">${d.tab.map((t,i)=>`<span class="${i?'':'on'}">${t}</span>`).join('')}</div><button class="pill">Sort by ${d.sort}</button>`);
  const rows=$$('.xr',root).slice(1,-1).map((el,i)=>({el,at:i,y:spr(Y0+(i+1)*RH,Y0+(i+1)*RH,150,19)})),tr=$('.xr.t',root),sel=$('.sel',root),ad=$('.ad',root),fm=$('.fm',root),q={x:spr(X[0],X[0],240,26),y:spr(Y0,Y0,240,26),w:spr(96,96,240,26),h:spr(RH,RH,240,26)};let mine=false,filled=-1,last='',st=0;
  const go=(c,r,c2=c,r2=r)=>{q.x.to=X[c];q.y.to=Y0+(r-1)*RH;q.w.to=X[c2+1]-X[c];q.h.to=(r2-r+1)*RH},bar=(a,f)=>{const k=a+f;if(k===last)return;last=k;ad.textContent=a;fm.textContent=f};
  const totF=c=>c<3?`=SUM(${L[c]}2:${L[c]}${N+1})`:d.f(N+2),fill=i=>{const e=$('u',$('.c3',rows[i].el));if(!e.done){e.done=1;roll(e,d.s(vals[i]));rows[i].el.classList.add('in2')}};
  const sum=()=>$$('u',tr).forEach((e,k)=>roll(e,k<2?n0(tot[k]):d.s(d.v(...tot))));
  const pick=(c,r)=>{mine=true;go(c,r);const row=rows.find(o=>o.at===r-2),i=rows.indexOf(row);bar(L[c]+r,r===1?d.h[c]:r===N+2?(c?totF(c):'Total'):c===0?d.r[i][0]:c===3?d.f(r):String(d.r[i][c]))};
  const all=()=>{rows.forEach((_,i)=>fill(i));sum()};
  $$('.xr',root).forEach((e,i)=>$$('.c',e).forEach((b,c)=>b.onclick=()=>{all();pick(c,i===0?1:i===N+1?N+2:rows[i-1].at+2)}));
  const bt=$('.pill',root);let sorted=false;bt.onclick=()=>{all();sorted=!sorted;const o=rows.map((_,i)=>i);if(sorted)o.sort((a,b)=>vals[b]-vals[a]);o.forEach((k,pos)=>{rows[k].at=pos;rows[k].y.to=Y0+(pos+1)*RH;rows[k].y.k=150-pos*9});bt.textContent=sorted?'Original order':'Sort by '+d.sort;pick(3,rows[d.best].at+2)};
  const F=d.f(2);
  tick(root,(t,dt)=>{if(!mine){
      if(t<.7){go(0,1);bar('A1',d.h[0])}
      else if(t<2.1){go(3,2);const n=Math.floor(clamp((t-.95)/.8)*F.length);bar('D2',F.slice(0,n)+(t%.5<.3?'|':''));if(t>1.95)fill(0)}
      else if(t<3.3){const k=Math.min(N-1,Math.floor((t-2.1)/1*N));go(3,2,3,2+k);bar('D2',F);for(let i=0;i<=k;i++)fill(i)}
      else if(t<4.3){go(1,N+2,3,N+2);bar('B'+(N+2),totF(1));sum()}
      else{all();pick(3,d.best+2);mine=true}}
    for(const r of rows){r.el.style.transform=`translateY(${r.y.step(dt)}px)`;r.el.style.zIndex=Math.abs(r.y.s)>40?2:1}
    for(const k in q)q[k].step(dt);sel.style.transform=`translate(${q.x.v}px,${q.y.v}px)`;sel.style.width=q.w.v+'px';sel.style.height=q.h.v+'px'});
}});

const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const mix=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))))+')';
gui({id:'bars',work:1,type:'How is the business doing?',when:'Sales, traffic, growth, reports',h:470,bg:'linear-gradient(#e9e4ff,#cfc6ff)',ink:'#160b3d',amb:'#cfc3ff',think:'Adding up twelve months',hint:'Drag to turn it, tap a name to see it alone',
cue:/\b(sales|revenue|visit(ors|ed)|traffic|growth|business doing|quarter|kpis?)\b/i,
qs:[['How did sales go this year?','A strong year. October was your best month.',{n:v=>lakh(v*1e5),sub:'Sold in 2026',s:['Films','Posts','Courses'],v:[[6,7,8,7,9,10,9,12,13,19,15,14],[3,3,4,5,5,6,6,7,8,10,9,8],[1,1,2,2,3,2,4,5,5,8,6,7]]}],
['How many people visited our website?','4.3 lakh this year. June went viral.',{n:v=>v>=100?(v/100).toFixed(1)+' lakh':v+'k',sub:'Visits in 2026',s:['Social','Search','Direct'],v:[[8,9,10,12,16,46,24,15,13,14,16,17],[9,9,10,11,11,14,14,13,14,15,16,17],[4,4,5,5,6,9,8,6,6,7,8,8]]}]],
draw(root,d){
  const C=[[104,62,255],[255,98,72],[255,190,38]],x=stage(root,470),sum=d.v.map(a=>a.reduce((s,v)=>s+v,0)),T=sum.reduce((a,b)=>a+b),mt=MON.map((_,m)=>d.v[0][m]+d.v[1][m]+d.v[2][m]),best=mt.indexOf(Math.max(...mt)),mx=Math.max(...d.v.flat());
  html(root,`<div class="top col"><b class="num"></b><span class="sub">${d.sub}</span></div><div class="lg">${d.s.map((s,i)=>`<button aria-pressed="false" style="--c:rgb(${C[i]})"><i></i>${s}</button>`).join('')}</div>`);
  const num=$('.num',root),bt=$$('.lg button',root),H=d.v.map(a=>a.map(()=>spr(0,0,70,11))),yaw=spr(-1.5,-.62,26,8),on=spr(0,0,120,18);let sel=-1,held=false,px,free=0,shown=0;
  const set=()=>H.forEach((a,s)=>a.forEach((h,m)=>h.to=sel<0||sel===s?d.v[s][m]/mx*(sel<0?150:165):2)),val=()=>sel<0?T:sum[sel];
  bt.forEach((b,i)=>b.onclick=()=>{sel=sel===i?-1:i;bt.forEach((o,k)=>o.setAttribute('aria-pressed',k===sel));set();roll(num,d.n(val()))});
  drag(root,(a,b,k)=>{if(k==='down'){held=true;px=a}if(k==='move'){yaw.to=clamp(yaw.to+(a-px)*.009,-1.35,.95);px=a;free=0}if(k==='up')held=false});
  const poly=(p,f)=>{x.fillStyle=f;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill();x.strokeStyle=f;x.lineWidth=.6;x.stroke()};
  tick(root,(t,dt)=>{free+=dt;if(t>.3&&!shown){shown=1;set();if(still)H.flat().forEach(h=>h.v=h.to)}if(t<1.7||!num._s)roll(num,d.n(Math.round(T*ease((t-.3)/1.2))));else if(shown<2){shown=2;roll(num,d.n(val()))}
    H.forEach((a,s)=>a.forEach((h,m)=>{if(t>.3+m*.055+s*.08)h.step(dt)}));const w=yaw.step(dt)+Math.sin(t*.45)*.05*clamp(free-1),cs=Math.cos(w),sn=Math.sin(w),P=.5,U=22,cy=308;
    const pr=(X,Z,h)=>{const a=X*cs-Z*sn,b=X*sn+Z*cs;return[190+a,cy+b*P-h*.88]};
    x.clearRect(0,0,W,470);const FX=6*U+16,FZ=2.4*U+14;
    // floor and month lines
    x.save();x.shadowColor='rgba(40,16,130,.35)';x.shadowBlur=40;x.shadowOffsetY=36;poly([pr(-FX,-FZ,0),pr(FX,-FZ,0),pr(FX,FZ,0),pr(-FX,FZ,0)],'#f6f3ff');x.restore();
    x.strokeStyle='rgba(60,30,160,.13)';x.lineWidth=1;for(let m=0;m<=12;m++){const X=(m-6)*U;x.beginPath();x.moveTo(...pr(X,-FZ,0));x.lineTo(...pr(X,FZ,0));x.stroke()}
    const L=[];H.forEach((a,s)=>a.forEach((h,m)=>L.push([m,s,h.v])));const z=(m,s)=>(m-5.5)*U*sn+(s-1)*U*1.55*cs;L.sort((a,b)=>z(a[0],a[1])-z(b[0],b[1]));
    // shadows first, so no bar is darkened by a later one
    for(const[m,s,h]of L){const X=(m-5.5)*U,Z=(s-1)*U*1.55,r=8.4,k=h*.42;const X2=Math.min(FX,X+r+k),Z2=Math.min(FZ,Z+r+k*.3);poly([pr(X-r,Z-r,0),pr(X2,Z-r+k*.3,0),pr(X2,Z2,0),pr(X-r,Z+r,0)],'rgba(66,34,170,.10)')}
    for(const[m,s,h]of L){const X=(m-5.5)*U,Z=(s-1)*U*1.55,r=8.4,c=C[s],a=[pr(X-r,Z-r,0),pr(X+r,Z-r,0),pr(X+r,Z+r,0),pr(X-r,Z+r,0)],b=a.map(p=>[p[0],p[1]-h*.88]),dim=sel>=0&&sel!==s?.55:0,wh=[246,243,255];
      const face=(i,j,l)=>{const g=x.createLinearGradient(0,Math.min(b[i][1],b[j][1]),0,Math.max(a[i][1],a[j][1])+1);const e=c.map(v=>v*l),f=c.map(v=>v*l*.72+20);g.addColorStop(0,mix(e,wh,dim));g.addColorStop(1,mix(f,wh,dim));poly([a[i],a[j],b[j],b[i]],g)};
      if(cs>0)face(3,2,.94);else face(0,1,.94);if(sn>0)face(2,1,.74);else face(0,3,.74);
      poly(b,mix(c.map(v=>lerp(v,255,.34)),wh,dim))}
    // month names along the front edge
    x.fillStyle='#4a3a8a';x.font='500 11px "Host Grotesk"';x.textAlign='center';MON.forEach((n,m)=>{const q=pr((m-5.5)*U,FZ+11,0);x.fillStyle=m===best?'#160b3d':'#6a5aa8';x.fillText(n,q[0],q[1]+5)});
    // flag on the best month
    const o=clamp((t-1.7)*3);if(o>0){const s=sel<0?0:sel,m=sel<0?best:d.v[s].indexOf(Math.max(...d.v[s])),q=pr((m-5.5)*U,(s-1)*U*1.55,H[s][m].v),tx=`${MON[m]} ${d.n(sel<0?mt[m]:d.v[s][m])}`;x.globalAlpha=o;x.font='600 14px "Host Grotesk"';const w2=x.measureText(tx).width+22,fx=clamp(q[0]-w2/2,12,368-w2),fy=q[1]-44-(1-o)*14;x.fillStyle='#160b3d';rr(x,fx,fy,w2,28,14);x.fill();x.beginPath();x.moveTo(q[0]-6,fy+27);x.lineTo(q[0]+6,fy+27);x.lineTo(q[0],fy+35);x.fill();x.fillStyle='#fff';x.textAlign='left';x.fillText(tx,fx+11,fy+19);x.globalAlpha=1}});
}});

const day0=Date.UTC(2026,11,28),date=(n,l)=>new Date(day0+n*864e5).toLocaleDateString('en-GB',{day:'numeric',month:l?'long':'short',timeZone:'UTC'});
gui({id:'gantt',work:1,type:'Will we finish on time?',when:'Projects, launches, deadlines, delays',h:470,bg:'#fff',ink:'#0b0f1c',amb:'#ffcfa8',think:'Checking five tasks',hint:'Drag a task later and see what it pushes',
cue:/\b(on track|deadline|launch|project|(week|days?) late|milestones?)\b/i,
qs:[['Are we on track for the launch?','Yes. You have three days to spare.',{}],['What if the design is a week late?','The launch slips to 3 February. That’s four days late.',{slip:7}]],
draw(root,d){
  const T=[['Script',0,6,[],'#ff5a36'],['Design',6,10,[0],'#7a3cff'],['Music',8,10,[0],'#00a37a'],['Animation',16,10,[1],'#1f6bff'],['Final review',26,4,[3,2],'#0b0f1c']],DUE=33,K=8.2,X=18,Y=152,RH=48,x=stage(root,470),off=T.map(()=>0);
  html(root,`<div class="top col"><b class="num"></b><span class="sub"></span></div>${T.map((t,i)=>`<div class="tk2 ${t[2]<5?'out':''}" style="top:${Y+i*RH}px;width:${t[2]*K-3}px;background:${t[4]}"><b>${t[0]}</b></div>`).join('')}<div class="foot"><div><b class="a">Nothing moved</b><span class="b">Drag a task to test a delay</span></div><button class="pill">Reset</button></div>`);
  const el=$$('.tk2',root),num=$('.num',root),sub=$('.sub',root),sx=T.map((t,i)=>spr(t[1]+6,t[1],120,16)),wd=T.map(()=>spr(0,1,90,15)),end=spr(30,30,110,15),bad=spr(0,0,90,18);let start,grab=-1,gx,g0,go=!d.slip;
  const calc=()=>{start=[];T.forEach((t,i)=>{const dep=Math.max(0,...t[3].map(k=>start[k]+T[k][2]));start[i]=Math.max(t[1],dep)+off[i]});start.forEach((s,i)=>sx[i].to=s);const e=start[4]+T[4][2];end.to=e;const m=DUE-e;bad.to=m<0?1:0;roll(num,date(e,1));sub.textContent=m>0?`Launch, ${m} day${m>1?'s':''} to spare`:m===0?'Launch, right on the deadline':`Launch, ${-m} day${m<-1?'s':''} too late`;root.classList.toggle('late',m<0);
    const mv=T.map((t,i)=>start[i]>t[1]?i:-1).filter(i=>i>=0),me=off.findIndex(o=>o>0);$('.a',root).textContent=me<0?'Nothing moved':`${T[me][0]} is ${off[me]} day${off[me]>1?'s':''} late`;const p=mv.filter(i=>!off[i]).length;$('.b',root).textContent=me<0?'Drag a task to test a delay':p?`It pushes ${p} more task${p>1?'s':''}`:'Nothing else has to move'};calc();
  $('.pill',root).onclick=()=>{off.fill(0);calc()};
  drag(root,(a,b,k)=>{if(k==='down'){const i=Math.floor((b-Y)/RH);grab=i>=0&&i<5&&a>X+(sx[i].v-1)*K&&a<X+(sx[i].v+T[i][2]+1)*K?i:-1;gx=a;g0=grab<0?0:off[grab]}if(k==='move'&&grab>=0){const n=clamp(Math.round(g0+(a-gx)/K),0,12);if(n!==off[grab]){off.forEach((_,i)=>{if(i!==grab)off[i]=0});off[grab]=n;calc()}}if(k==='up')grab=-1;el.forEach((e,i)=>e.classList.toggle('up',i===grab))});
  tick(root,(t,dt)=>{if(!go&&t>1.5){go=true;off[1]=d.slip;calc();if(still)sx.forEach(s=>s.v=s.to)}
    sx.forEach((s,i)=>{if(t>i*.1)s.step(dt);if(t>.1+i*.1)wd[i].step(dt);el[i].style.transform=`translateX(${X+s.v*K}px) scaleX(${Math.max(0,wd[i].v)})`;el[i].style.opacity=clamp((t-i*.1)*5)});end.step(dt);const B=clamp(bad.step(dt));
    x.clearRect(0,0,W,470);const y1=Y+5*RH-6;x.font='500 12px "Host Grotesk"';x.textAlign='left';
    for(let w=0;w<6;w++){const a=X+w*7*K;x.fillStyle=w%2?'#fff':'#f5f6f9';x.fillRect(a,Y-30,7*K,y1-Y+30);x.fillStyle='#6a7080';x.fillText(date(w*7),a+4,Y-14)}
    // time to spare, or time over
    const a=X+DUE*K,b=X+end.v*K;x.fillStyle=mix([214,245,229],[255,214,205],B);x.fillRect(Math.min(a,b),Y-4,Math.abs(a-b),y1-Y+4);
    x.strokeStyle='#aeb4c2';x.lineWidth=1.8;for(const[k,i]of[[0,1],[0,2],[1,3],[3,4],[2,4]]){const p=X+(sx[k].v+T[k][2])*K-3,py=Y+k*RH+18,q=X+sx[i].v*K+7,qy=Y+i*RH-1,o=clamp((t-.7-i*.1)*4);x.globalAlpha=o;x.beginPath();x.moveTo(p-4,py);x.lineTo(Math.max(p,q)-0,py);x.lineTo(Math.max(p,q),qy);x.stroke();x.globalAlpha=1}
    x.strokeStyle='#0b0f1c';x.lineWidth=2;x.setLineDash([1,6]);x.beginPath();x.moveTo(a,Y-6);x.lineTo(a,y1);x.stroke();x.setLineDash([]);
    x.fillStyle='#0b0f1c';x.font='600 12px "Host Grotesk"';x.textAlign='center';rr(x,a-34,y1+2,68,21,10.5);x.fill();x.fillStyle='#fff';x.fillText('Deadline',a,y1+16.5);
    const f=Y+4*RH+18;x.fillStyle=mix([10,163,104],[232,50,26],B);x.save();x.translate(b+4,f);x.rotate(Math.PI/4);rr(x,-8,-8,16,16,4);x.fill();x.restore()});
}});

const SKY=[[0,[10,14,44]],[4.5,[24,26,78]],[6,[214,110,120]],[7.2,[255,190,130]],[9,[120,196,250]],[13,[60,150,246]],[16.5,[104,182,248]],[18,[255,168,92]],[19.2,[196,78,120]],[20.8,[42,32,92]],[24,[10,14,44]]];
const sky=h=>{h=(h%24+24)%24;const i=SKY.findIndex(s=>s[0]>h),a=SKY[i-1],b=SKY[i];const t=(h-a[0])/(b[0]-a[0]);return a[1].map((v,k)=>lerp(v,b[1][k],t))};
const clock=h=>{h=((h%24)+24)%24;let m=Math.round(h*60);const H=Math.floor(m/60)%24;m%=60;return`${(H+11)%12+1}:${String(m).padStart(2,'0')} ${H<12?'am':'pm'}`};
gui({id:'zones',work:1,type:'Find a time for all of us',when:'Calls across cities and time zones',h:480,bg:'#0f1230',ink:'#fff',amb:'#ffcfa0',think:'Checking three cities',hint:'Drag sideways to try another time',
cue:/\b((time|slot) (with|for|that works)|when can (i|we) (call|meet)|time ?zones?|call with)\b/i,
qs:[['Find a time with London and Tokyo','2:30 in the afternoon works for everyone.',{at:14.5,c:[['Mumbai',5.5,1],['London',0,2],['Tokyo',9,3]]}],['When can I call New York and Berlin?','6:30 this evening. It’s early for New York, but fine.',{at:18.5,c:[['Mumbai',5.5,1],['New York',-5,4],['Berlin',1,5]]}]],
draw(root,d){
  const x=stage(root,480),PH=25,Y=98,BH=92,at=spr(d.at-9,d.at-9,40,12);let go=false,px,held=false;
  html(root,`<div class="top"><b class="num"></b><div><b class="st2"></b><span>all three cities</span></div></div><div class="foot"><div><b class="a">One hour</b><span>Monday 4 January</span></div><button class="pill">Hold this time</button></div>`);
  const num=$('.num',root),st=$('.st2',root),bt=$('.pill',root);bt.onclick=()=>{bt.textContent=bt.classList.toggle('ok')?'Held':'Hold this time'};
  drag(root,(a,b,k)=>{if(k==='down'){held=true;px=a}if(k==='move'){go=true;at.to-=(a-px)/PH;at.k=260;at.c=28;px=a}if(k==='up'){held=false;at.to=Math.round(at.to*2)/2}});
  const strip=document.createElement('canvas');strip.width=24*PH*2;strip.height=BH*2;{const g=strip.getContext('2d');g.scale(2,2);for(let i=0;i<24*PH;i++){const c=sky(i/PH),r=g.createLinearGradient(0,0,0,BH);r.addColorStop(0,`rgb(${c.map(v=>v*.82|0)})`);r.addColorStop(1,`rgb(${c.map(v=>Math.min(255,v*1.12+14)|0)})`);g.fillStyle=r;g.fillRect(i,0,1.5,BH)}
    g.fillStyle='#fff';for(let i=0;i<60;i++){const h=hash(i,1)*9-4,a=((h+24)%24)*PH;g.globalAlpha=.3+.6*hash(i,3);g.beginPath();g.arc(a,hash(i,2)*56+4,.6+hash(i,4)*.7,0,TAU);g.fill()}g.globalAlpha=1;
    const sun=g.createRadialGradient(12.500*PH,24,2,12.500*PH,24,34);sun.addColorStop(0,'#fff');sun.addColorStop(.3,'#fff6cf');sun.addColorStop(.34,'rgba(255,246,207,.35)');sun.addColorStop(1,'rgba(255,246,207,0)');g.fillStyle=sun;g.fillRect(11*PH,-10,90,70)}
  const word=h=>{h=(h%24+24)%24;return h<6||h>=22?'asleep':h<8?'too early':h<9?'early':h<18?'at work':h<=19?'a bit late':'evening'};
  // skylines: [x,width,height,shape]  shape 1 dome, 2 spire, 3 pagoda roof, 4 step
  const SKYL={1:[[0,40,18],[44,30,30,1],[78,26,22],[108,50,26,1],[162,22,40],[188,30,24],[222,26,34,4],[252,44,20],[300,30,30],[334,46,22]],2:[[0,46,18],[50,16,52,2],[70,60,22],[134,34,28,1],[172,40,18],[216,30,46,2],[250,50,20],[304,24,34],[332,48,20]],3:[[0,34,24],[38,30,34],[72,44,16,3],[120,24,54,2],[148,30,26],[182,30,42],[216,44,20,3],[264,26,46],[294,36,28],[334,46,36]],4:[[0,28,34],[30,24,48,4],[58,30,30],[92,24,58,2],[120,30,38,4],[154,26,50],[184,34,30],[222,26,56,2],[252,30,40],[286,28,50,4],[318,62,30]],5:[[0,50,20],[54,30,16,1],[90,40,22],[134,12,58,2],[150,50,20],[204,44,26,1],[252,36,18],[292,30,30],[326,54,20]]};
  tick(root,(t,dt)=>{if(!go&&t>.5){go=true;at.to=d.at;if(still)at.v=d.at}at.step(dt);const T=at.v,off=d.c[0][1];x.clearRect(0,0,W,480);roll(num,clock(Math.round(at.to*2)/2));
    const w=d.c.map(c=>word(Math.round(at.to*2)/2-off+c[1])),bad=w.filter(s=>s==='asleep'||s==='too early'||s==='evening').length;st.textContent=bad?bad>1?'Bad for most':'Bad for one':'Works for all';st.style.color=bad?'#ff9d86':'#8ff0b8';
    d.c.forEach((c,i)=>{const y=Y+i*BH,L=T-off+c[1],l=((L%24)+24)%24,ox=190-l*PH;x.save();x.beginPath();x.rect(0,y,W,BH);x.clip();for(let k=-1;k<2;k++)x.drawImage(strip,ox+k*24*PH,y,24*PH+.5,BH);
      const night=l<6.5||l>18.5,dk=sky(l).map(v=>v*.26+8|0);x.fillStyle=`rgb(${dk})`;x.fillRect(0,y+BH-15,W,15);
      SKYL[c[2]].forEach(([a,b,h,s],k)=>{const top=y+BH-14-h;x.fillStyle=`rgb(${dk})`;x.fillRect(a,top,b,h+2);if(s===1){x.beginPath();x.arc(a+b/2,top+1,b/2-3,Math.PI,0);x.fill();x.fillRect(a+b/2-1,top-b/2-4,2,8)}if(s===2){x.beginPath();x.moveTo(a,top+.5);x.lineTo(a+b/2,top-17);x.lineTo(a+b,top+.5);x.fill()}if(s===3){x.beginPath();x.moveTo(a-6,top+3);x.quadraticCurveTo(a+b/2,top-4,a+b/2,top-13);x.quadraticCurveTo(a+b/2,top-4,a+b+6,top+3);x.fill()}if(s===4)x.fillRect(a+5,top-7,b-10,8);
        x.fillStyle=night?'rgba(255,214,130,.9)':'rgba(255,255,255,.13)';for(let p=0;p*7<b-9;p++)for(let r=0;r*8<h-8;r++)if(hash(k*9+p,r+c[2])>(night?.45:.3))x.fillRect(a+4+p*7,top+5+r*8,3,4)});
      x.fillStyle='rgba(255,255,255,.85)';x.font='500 11px "Host Grotesk"';x.textAlign='center';for(let h=Math.ceil(l-8);h<=l+8;h++)if(((h%3)+3)%3===0){const hh=((h%24)+24)%24;x.fillText(`${(hh+11)%12+1}${hh<12?'am':'pm'}`,190+(h-l)*PH,y+BH-4)}
      const g=x.createLinearGradient(0,0,170,0);g.addColorStop(0,'rgba(8,10,34,.62)');g.addColorStop(1,'rgba(8,10,34,0)');x.fillStyle=g;x.fillRect(0,y,170,BH);
      const g2=x.createLinearGradient(380,0,240,0);g2.addColorStop(0,'rgba(8,10,34,.55)');g2.addColorStop(1,'rgba(8,10,34,0)');x.fillStyle=g2;x.fillRect(240,y,140,BH);
      x.fillStyle='#fff';x.textAlign='left';x.font='600 18px "Host Grotesk"';x.fillText(c[0],24,y+29);x.textAlign='right';x.fillText(clock(Math.round(at.to*2)/2-off+c[1]),360,y+29);x.font='500 13px "Host Grotesk"';x.fillStyle='rgba(255,255,255,.88)';x.fillText(w[i][0].toUpperCase()+w[i].slice(1),360,y+47);x.restore();
      if(i){x.fillStyle='rgba(255,255,255,.28)';x.fillRect(0,y,W,1)}});
    x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;x.strokeStyle='#fff';x.lineWidth=3;rr(x,190-1,Y-7,PH+2,BH*3+14,9);x.stroke();x.restore();x.fillStyle='rgba(255,255,255,.16)';rr(x,190,Y-6,PH,BH*3+12,8);x.fill()});
}});
}
