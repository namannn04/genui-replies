// Travel: a lit Earth. Coastlines come from the land dots, blurred and thresholded inside the shader.
{
const CITY={Delhi:[28.6,77.2],Tokyo:[35.7,139.7],Paris:[48.9,2.4],'New York':[40.7,-74],London:[51.5,-.1],Dubai:[25.2,55.3],Singapore:[1.35,103.8],Sydney:[-33.9,151.2],Bali:[-8.4,115.2],Rome:[41.9,12.5],Istanbul:[41,29],'Cape Town':[-33.9,18.4],Bangkok:[13.8,100.5],'San Francisco':[37.8,-122.4]};
const rad=Math.PI/180,vec=([la,lo])=>[Math.cos(la*rad)*Math.sin(lo*rad),Math.sin(la*rad),Math.cos(la*rad)*Math.cos(lo*rad)];
const HOME=vec(CITY.Delhi),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const trip=n=>{const a=Math.acos(dot(HOME,vec(CITY[n]))),km=Math.round(a*6371/10)*10,h=Math.max(2,Math.round(km/820+.6));return[`${n} is ${km.toLocaleString('en-IN')} km away, about ${h} hours in the air.`,{to:n,km,h}]};
let mask;const land=()=>{if(mask)return mask;mask=document.createElement('canvas');mask.width=1024;mask.height=512;const x=mask.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,512);x.fillStyle='#fff';let i=0;
  for(const g of LAND){i+=g;const y=1-2*(i+.5)/LAND_N,la=Math.asin(y),lo=((i*137.50776405)%360+540)%360-180,w=clamp(8.4/Math.cos(la),8,46);for(const o of[-1024,0,1024]){x.beginPath();x.ellipse((lo+180)/360*1024+o,(.5-la/Math.PI)*512,w*.62,5.2,0,0,TAU);x.fill()}}const m=document.createElement('canvas');m.width=1024;m.height=512;const y=m.getContext('2d');y.filter='blur(3.2px)';y.drawImage(mask,0,0);return mask=m};
gui({id:'globe',type:'How do I get there?',when:'Trips, distances, far-away places',h:420,bg:'#03060f',ink:'#fff',amb:'#b9c8f5',think:'Finding the route',hint:'Spin the Earth',
cue:/\b(how far|fly|flight to|travel|trip to|get to|go to|visit|vacation|holiday)\b/i,
parse:q=>{const c=Object.keys(CITY).find(c=>c!=='Delhi'&&q.toLowerCase().includes(c.toLowerCase()));return c&&trip(c)},
qs:['Tokyo','Paris','Cape Town'].map((c,i)=>[[`How far is ${c}?`,`I want to go to ${c}`,`Fly me to ${c}`][i],...trip(c)]),
draw(root,d){
  const x=stage(root,420),A=HOME,B=vec(CITY[d.to]),half=Math.acos(dot(A,B))/2,CX=190,CY=286,Rg=clamp(118/Math.sin(half),150,232);
  html(root,`<div class="top"><b class="num"></b><div><b>km</b><span>Delhi to ${d.to}</span></div></div><div class="hr">${d.h} h flight</div>`);const num=$('.num',root);
  const M=A.map((v,i)=>v+B[i]),lo=Math.atan2(M[0],M[2]),la=Math.asin(M[1]/Math.hypot(...M))-.34;
  const yaw=spring(lo-2.6,14,7.6),pit=spring(la+.3,14,7.6);yaw.to=lo;pit.to=la;let px,py,held=false;
  drag(root,(a,b,k)=>{if(k==='down'){held=true;px=a;py=b;yaw.k=pit.k=120;yaw.c=pit.c=19}else if(k==='move'){yaw.to-=(a-px)/Rg;pit.to=clamp(pit.to+(b-py)/Rg,-1.1,1.1);px=a;py=b}else if(k==='up'){held=false;yaw.k=pit.k=14;yaw.c=pit.c=7.6;setTimeout(()=>{if(!held){yaw.to=lo+Math.round((yaw.v-lo)/TAU)*TAU;pit.to=la}},1600)}});
  const arc=u=>{const w=half*2,s=Math.sin(w),a=Math.sin((1-u)*w)/s,b=Math.sin(u*w)/s,l=1+Math.sin(u*Math.PI)*.16*Math.min(1.4,w);return A.map((v,i)=>(v*a+B[i]*b)*l)};
  tick(root,(t,dt)=>{yaw.step(dt);pit.step(dt);const cy=Math.cos(yaw.v),sy=Math.sin(yaw.v),cp=Math.cos(pit.v),sp=Math.sin(pit.v);
    const P=v=>{const X=v[0]*cy-v[2]*sy,Z=v[0]*sy+v[2]*cy;return[CX+X*Rg,CY-(v[1]*cp-Z*sp)*Rg,v[1]*sp+Z*cp]};
    GL(x,`uniform sampler2D M;uniform vec2 a;uniform vec2 c;uniform float r;
void main(){vec2 p=gl_FragCoord.xy/R*vec2(380.,420.);p.y=420.-p.y;vec2 q=(p-c)/r;q.y=-q.y;float d=length(q);
vec3 L=normalize(vec3(-.55,.62,.72));vec3 col=vec3(.012,.022,.06);
vec2 sv=p*.32;float st=step(.985,h2(floor(sv)));col+=st*smoothstep(.35,.0,length(fract(sv)-.5))*(.4+.6*h2(floor(sv)+9.))*.8;
float side=.35+.65*smoothstep(-.9,.7,dot(normalize(vec3(q,0.)+.0001),L));
col+=vec3(.16,.42,1.)*exp(-max(d-1.,0.)*13.)*.85*side;
if(d<1.){vec3 n=vec3(q,sqrt(1.-d*d));float cp=cos(a.y),sp=sin(a.y),y=n.y*cp+n.z*sp,z=-n.y*sp+n.z*cp;float cy=cos(a.x),sy=sin(a.x);vec3 w=vec3(n.x*cy+z*sy,y,-n.x*sy+z*cy);
vec2 uv=vec2(atan(w.x,w.z)/6.28318+.5,asin(clamp(w.y,-1.,1.))/3.14159+.5);uv.y=1.-uv.y;
vec2 s=uv*vec2(64.,32.);float f=fbm(s*1.7);float m=texture2D(M,uv+(vec2(f,fbm(s*1.7+9.))-.5)*.011,-8.).r;float ld=smoothstep(.40,.47,m+(f-.5)*.16);
float li=dot(n,L),day=smoothstep(-.18,.5,li);float lat=abs(w.y);
float dry=smoothstep(.12,.30,lat)*smoothstep(.62,.42,lat);
vec3 g=mix(vec3(.09,.30,.13),vec3(.66,.52,.30),dry*smoothstep(.36,.62,f));g=mix(g,vec3(.20,.32,.20),smoothstep(.62,.8,lat));g=mix(g,vec3(.93,.96,1.),smoothstep(.95,1.0,lat+f*.05));g*=.72+.6*f;
vec3 o=mix(vec3(.015,.10,.30),vec3(.03,.32,.55),smoothstep(.12,.5,m));
vec3 h=normalize(L+vec3(0,0,1));o+=pow(max(dot(n,h),0.),60.)*vec3(.55,.6,.6)*.7;
vec3 e=mix(o,g,ld)*(day*1.25+.035);
float cl=smoothstep(.54,.80,fbm(s*vec2(.42,.75)+vec2(t*.02,0.)+fbm(s*.6)*1.3));e=mix(e,vec3(1.)*(day*.98+.04),cl*.75);
float ct=step(.80,n2(s*9.))*step(.5,n2(s*2.3+4.));e+=ct*ld*(1.-day)*vec3(1.,.68,.28)*.85*(1.-cl);
float fr=pow(1.-n.z,2.6);e+=vec3(.22,.52,1.)*fr*(day*.95+.06);
col=mix(col,e,smoothstep(1.,.993,d));}
gl_FragColor=vec4(col,1);}`,{t,M:land(),a:[yaw.v,pit.v],c:[CX,CY],r:Rg},W,420,1.6);
    const tg=x.createLinearGradient(0,0,0,150);tg.addColorStop(0,'rgba(3,6,15,.86)');tg.addColorStop(.6,'rgba(3,6,15,.5)');tg.addColorStop(1,'rgba(3,6,15,0)');x.fillStyle=tg;x.fillRect(0,0,W,150);
    const go=smooth((t-1.1)/1.9),N=60,vis=p=>p[2]>0||Math.hypot(p[0]-CX,p[1]-CY)>Rg;
    x.lineWidth=1.6;x.setLineDash([2,6]);x.strokeStyle='rgba(255,255,255,.55)';x.beginPath();for(let i=0,pen=0;i<=N;i++){const p=P(arc(i/N));if(vis(p)){pen?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);pen=1}else pen=0}if(t>.8)x.stroke();x.setLineDash([]);
    for(let i=0;i<N*go;i++){const p=P(arc(i/N)),q=P(arc(Math.min(go,(i+1.2)/N)));if(!vis(p))continue;x.strokeStyle=`rgba(255,214,92,${.25+.75*(i/N)/Math.max(go,.01)})`;x.lineWidth=3.4;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}
    x.font='600 14px "Host Grotesk",sans-serif';x.textAlign='center';
    for(const[v,n,s]of[[A,'Delhi',smooth(t/.6)],[B,d.to,smooth((t-2.7)/.5)]]){const p=P(v);if(p[2]<.04||!s)continue;const pu=(t*.7)%1;x.strokeStyle=`rgba(255,214,92,${(1-pu)*.8*s})`;x.lineWidth=1.5;x.beginPath();x.arc(p[0],p[1],5+pu*16,0,TAU);x.stroke();x.fillStyle='#ffd65c';x.beginPath();x.arc(p[0],p[1],5*s,0,TAU);x.fill();x.globalAlpha=s;const w=x.measureText(n).width+18;x.fillStyle='rgba(3,8,24,.72)';rr(x,p[0]-w/2,p[1]+13,w,25,13);x.fill();x.fillStyle='#fff';x.fillText(n,p[0],p[1]+30);x.globalAlpha=1}
    if(go>0&&go<=1){const p=P(arc(go)),q=P(arc(Math.max(0,go-.02)));if(vis(p)){x.save();x.translate(p[0],p[1]);x.rotate(Math.atan2(p[1]-q[1],p[0]-q[0]));const z=1.15*smooth(t-1)*(1-smooth((t-3)/.5));x.scale(z,z);x.fillStyle='#fff';x.shadowColor='#0008';x.shadowBlur=10;x.shadowOffsetY=8;x.beginPath();x.moveTo(15,0);x.quadraticCurveTo(12,-2.6,6,-2.6);x.lineTo(-3,-14);x.lineTo(-7,-14);x.lineTo(-2.5,-2.6);x.lineTo(-10,-2.4);x.lineTo(-13,-6.5);x.lineTo(-15.5,-6.5);x.lineTo(-13.6,0);x.lineTo(-15.5,6.5);x.lineTo(-13,6.5);x.lineTo(-10,2.4);x.lineTo(-2.5,2.6);x.lineTo(-7,14);x.lineTo(-3,14);x.lineTo(6,2.6);x.quadraticCurveTo(12,2.6,15,0);x.fill();x.restore()}}
    roll(num,(Math.round(d.km*go/10)*10).toLocaleString('en-IN'))});
}});
}
