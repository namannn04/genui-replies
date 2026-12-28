// Weather: a real sky you can drag through the day.
gui({id:'sky',type:'What will the weather do?',when:'Weather, what to wear, whether to go out',h:420,bg:'#2f6fc4',ink:'#fff',amb:'#a9d2ff',think:'Looking at the sky',hint:'Drag across the sky to move through the day',
cue:/\b(weather|umbrella|rain(ing|y)?|sunny|snow(ing)?|hot|cold|humid|jacket|sunset|forecast|beach)\b/i,
qs:[['Do I need an umbrella today?','Yes. Rain starts at 4 pm and clears by 8.',{place:'Delhi',lo:23,hi:32,wet:[16,20],cloud:.42}],
['Is tomorrow good for a beach walk?','Yes. Clear all day, and best around sunset.',{place:'Goa',lo:25,hi:31,wet:null,cloud:.12}],
['Will it be cold in Manali?','Very. Pack a heavy jacket, it drops to 1°.',{place:'Manali',lo:1,hi:9,wet:[5,9],cloud:.5}]],
draw(root,d){
  const x=stage(root,420),h=spring(7,26,10.5);h.to=d.wet?17.2:17.9;let held=false,lastT='';
  html(root,`<div class="top"><b class="num"></b><div><b>${d.place}</b><span></span></div></div><div class="hr"></div>`);
  const num=$('.num',root),say=$('.top span',root),hr=$('.hr',root);
  const wet=k=>d.wet?smooth((k-d.wet[0]+1)/1.4)*smooth((d.wet[1]+.6-k)/1.4):0,temp=k=>lerp(d.lo,d.hi,.5+.5*Math.cos((k-15)/12*Math.PI))-wet(k)*3;
  drag(root,(a,b,k)=>{if(k==='hover')return;held=k!=='up';h.to=clamp((a-24)/332)*23.5;h.k=170;if(k==='down')h.s=0});
  tick(root,(t,dt)=>{const k=clamp(h.step(dt),0,23.6),w=wet(k);
    GL(x,`uniform float h,cl,w;
void main(){vec2 p=gl_FragCoord.xy/R.x;float H=R.y/R.x,y=p.y/H;
float e=sin((h-6.)/12.*3.14159),d=smoothstep(-.12,.4,e),k=exp(-e*e*11.);
vec3 top=mix(vec3(.02,.03,.12),vec3(.07,.33,.80),d),bot=mix(vec3(.09,.13,.34),vec3(.56,.82,1.),d);
top=mix(top,vec3(.20,.18,.50),k*.8);bot=mix(bot,vec3(1.,.55,.34),k*.92);
vec3 c=mix(bot,top,smoothstep(-.05,.95,y));
c=mix(c,mix(vec3(.10,.12,.2),vec3(.40,.58,.80),d),w*.6);
vec2 sp=vec2((h-5.)/14.,.34+.62*max(e,-.3)*H*.72);float r=length(p-sp);
c+=vec3(1.,.78,.5)*(exp(-r*5.5)*.55+exp(-r*16.)*.6)*(1.-w*.85)*smoothstep(-.2,.05,e);
c=mix(c,vec3(1.,.97,.88),smoothstep(.072,.066,r)*(1.-w)*smoothstep(-.2,0.,e));
vec2 mp=vec2(.74,.88);float m=smoothstep(.055,.05,length(p-mp))*smoothstep(.045,.052,length(p-mp-vec2(.024,.012)));c+=m*(1.-d)*(1.-w)*vec3(.95,.95,.85);
vec2 g=floor(p*70.),f=fract(p*70.)-.5;float s=step(.965,h2(g));c+=s*smoothstep(.2,.0,length(f))*(1.-d)*(1.-k*.8)*(1.-w)*(.5+.5*sin(t*2.+h2(g+3.)*40.))*step(.35,y);
vec2 q=vec2(p.x*1.7,p.y*2.9)+vec2(t*.02+h*.13,0.);float cov=mix(cl,1.,w*.8);
float a=fbm(q+fbm(q*1.4)*.5),b=fbm(q+fbm(q*1.4)*.5+normalize(sp-p)*.16);
float D=smoothstep(.72-cov*.42,.98-cov*.34,a+.16*(1.-y));
vec3 lit=mix(mix(vec3(.2,.24,.42),vec3(1.),d),vec3(1.,.72,.55),k*.75),sh=mix(mix(vec3(.05,.07,.18),vec3(.58,.70,.86),d),vec3(.52,.33,.50),k*.7);
lit=mix(lit,mix(vec3(.2,.23,.32),vec3(.70,.80,.90),d),w);sh=mix(sh,mix(vec3(.06,.07,.13),vec3(.27,.40,.57),d),w);
c=mix(c,mix(lit,sh,clamp(.42+(b-a)*0.+(b-.44)*2.1,0.,1.)),D*.96);
for(int i=0;i<3;i++){float z=1.+float(i)*.7;vec2 u=vec2(p.x+p.y*.10,p.y)*vec2(46.,3.2)*z;u.y+=t*(5.5+float(i));float id=h2(vec2(floor(u.x),float(i)));u.y+=id*17.;
float l=smoothstep(.10,.0,abs(fract(u.x)-.5))*smoothstep(.55,1.,fract(u.y))*step(.45,h2(vec2(floor(u.x),floor(u.y))));c+=l*w*.30/z;}
gl_FragColor=vec4(c,1);}`,{t,h:k,cl:d.cloud,w},W,420,1);
    // the day as 24 bars: tall where rain is likely
    for(let i=0;i<24;i++){const r=wet(i),near=Math.exp(-Math.pow(i-k,2)/2.2),H=7+r*34+near*13;x.fillStyle=`rgba(255,255,255,${.38+.62*near})`;rr(x,25+i*14,392-H*ease((t-.2-i*.025)/.7),8,H*ease((t-.2-i*.025)/.7),4);x.fill()}
    x.fillStyle='#fff';x.font='600 13px "Host Grotesk",sans-serif';
    roll(num,Math.round(temp(k))+'°');const T=w>.5?'Raining':k<5.6||k>18.8?'Clear night':k<8?'Sunrise':k>16.9?'Sunset':d.cloud>.3?'Some cloud':'Clear and sunny';if(T!==lastT)say.textContent=lastT=T;
    const m=Math.round(k*2)/2;hr.textContent=`${(Math.floor(m)+11)%12+1}:${m%1?'30':'00'} ${m<12?'am':'pm'}`;hr.style.transform=`translateX(${clamp(29+k*14,52,328)}px) translateX(-50%)`});
}});
