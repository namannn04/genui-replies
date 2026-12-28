// Music: a liquid glass orb that plays a small generative tune. Dragging it changes the energy.
{
let ac,playing=null;
const start=o=>{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();playing?.stop();
  const out=ac.createGain(),lp=ac.createBiquadFilter(),dl=ac.createDelay(1),fb=ac.createGain();out.gain.value=0;out.gain.linearRampToValueAtTime(.5,ac.currentTime+1);lp.frequency.value=1400;dl.delayTime.value=.37;fb.gain.value=.42;lp.connect(out);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(out);out.connect(ac.destination);
  let step=0,next=ac.currentTime+.05;const chords=[[0,4,7,11],[-3,0,4,7],[-7,-3,0,4],[-5,-1,2,5]],hz=n=>220*Math.pow(2,(n+o.d.key)/12);
  const note=(f,at,len,v,type)=>{const a=ac.createOscillator(),g=ac.createGain();a.type=type;a.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+Math.min(.4,len*.2));g.gain.exponentialRampToValueAtTime(.0008,at+len);a.connect(g);g.connect(lp);a.start(at);a.stop(at+len+.05)};
  const id=setInterval(()=>{const e=o.e.v,beat=lerp(.42,.16,e);lp.frequency.value=lerp(700,4200,e);while(next<ac.currentTime+.3){const c=chords[(step>>4)%4];if(step%16===0)c.forEach(n=>note(hz(n)/2,next,beat*17,.09,'triangle'));if(step%4===0&&e>.45)note(55*Math.pow(2,(c[0]+o.d.key)/12),next,.22,.34*e,'sine');if(hash(step,3)<lerp(.32,.85,e)){note(hz(c[Math.floor(hash(step)*4)]+12*(hash(step,7)>.6)),next,beat*3.2,.13,'sine');o.hit=1}next+=beat;step++}},60);
  playing={o,stop(){clearInterval(id);out.gain.cancelScheduledValues(ac.currentTime);out.gain.setTargetAtTime(0,ac.currentTime,.15);setTimeout(()=>out.disconnect(),900);o.on=false;o.ui();playing=null}};o.on=true;o.ui()};
gui({id:'orb',type:'Play something that fits my mood',when:'Music, focus, mood, winding down',h:420,bg:'#f4f0ff',ink:'#150a33',amb:'#dccbff',think:'Listening for the mood',hint:'Press play for sound, then drag the orb left or right',
cue:/\b(play|music|songs?|playlist|focus|vibe|chill)\b|something for (a|the)\b/i,
qs:[['Play something to help me focus','Soft keys, no words, nothing to distract you.',{name:'Deep focus',e:.3,key:0,c:[[.16,.32,1],[.62,.38,1],[.45,.92,1]],g:[.93,.94,1]}],
['Music for getting ready for a party','Bright and fast. It keeps building.',{name:'Getting ready',e:.85,key:3,c:[[1,.16,.42],[1,.56,.12],[1,.85,.42]],g:[1,.93,.92]}],
['Something for a rainy evening','Slow chords for watching the window.',{name:'Rainy evening',e:.1,key:-4,c:[[.02,.42,.45],[.18,.68,.78],[.72,.95,.80]],g:[.90,.97,.96]}]],
draw(root,d){
  const x=stage(root,420),o={d,e:spring(0,40,9),hit:0,on:false},sx=spring(0,120,11);o.e.to=d.e;let flow=0,glow=0,px=null;
  root.style.background=`rgb(${d.g.map(v=>v*255|0)})`;
  html(root,`<div class="foot"><div><b>${d.name}</b><span></span></div><button class="play" aria-label="Play"><svg viewBox="0 0 24 24"><path class="a" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/><path class="b" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg></button></div>`);
  const bt=$('.play',root),sub=$('.foot span',root);o.ui=()=>{bt.classList.toggle('is',o.on);bt.setAttribute('aria-label',o.on?'Pause':'Play')};bt.onclick=()=>o.on?playing.stop():start(o);
  drag(root,(a,b,k)=>{if(k==='down')px=a;if(k==='move'){o.e.to=clamp(o.e.to+(a-px)/260);sx.s+=(a-px)*.12;px=a}});
  tick(root,(t,dt)=>{const e=o.e.step(dt);sx.step(dt);flow+=dt*(.22+e*1.1)*(o.on?1:.45);o.hit*=Math.exp(-dt*5);glow=lerp(glow,o.hit,.3);
    if(!GL(x,`uniform vec3 a,b,c,g;uniform float f,e,k,s;
void main(){vec2 p=gl_FragCoord.xy/R*vec2(380.,420.)-vec2(190.,244.);p/=132.*(1.+k*.05);p.x*=1.-abs(s)*.10;float an=atan(p.y,p.x);
float w=(.018+.085*e);float r=1.+w*sin(an*3.+f*2.1)+w*.7*sin(an*5.-f*2.9)+w*.45*sin(an*2.+f*1.3+s);
float d=length(p)/r;vec3 col=g;
vec2 sh=(gl_FragCoord.xy/R*vec2(380.,420.)-vec2(190.,96.))/vec2(118.,17.);col=mix(col,g*mix(a,vec3(.5),.35)*.75+.0,exp(-dot(sh,sh)*1.7)*.62);
if(d<1.02){float z=sqrt(max(0.,1.-d*d));vec3 n=normalize(vec3(p/r,z+.0001));
vec2 q=n.xy*1.15/(.55+z*.7);float v=fbm(q*1.3+vec2(f*.5,-f*.35));float u=fbm(q*1.5+vec2(v*2.6,-v*1.9)+f*.32);
vec3 m=mix(a,b,smoothstep(.28,.64,u));m=mix(m,c,smoothstep(.46,.74,v+.22*n.y));
m+=.16*sin(vec3(0.,2.1,4.2)+u*16.+n.x*3.)*(1.-z);
float li=.62+.5*max(dot(n,normalize(vec3(-.4,.75,.6))),0.);m*=li;
m=mix(m,vec3(1.),pow(1.-z,3.2)*.62);
float sp=smoothstep(.20,.05,length((n.xy-vec2(-.34,.56))*mat2(.8,-.6,.6,.8)*vec2(1.,2.1)));m=mix(m,vec3(1.),sp*.82);
m+=c*exp(-length(n.xy-vec2(.25,-.72))*3.6)*.38;m+=k*.10;
col=mix(col,m,smoothstep(1.012,.992,d));}
gl_FragColor=vec4(col,1);}`,{a:d.c[0],b:d.c[1],c:d.c[2],g:d.g,f:flow+d.key,e:e*.8+glow*.3,k:glow+(1-ease(t/.9))*-3,s:sx.v*.1},W,420,1.6)){x.fillStyle='#7a5cff';x.beginPath();x.arc(190,176,132,0,TAU);x.fill()}
    sub.textContent=e<.22?'Very calm':e<.45?'Calm':e<.7?'Warming up':'High energy'});
}});
}
