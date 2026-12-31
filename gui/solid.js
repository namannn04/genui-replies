// Real 3D for cards. A card describes its shapes in GLSL; this lights them like a small photo studio:
// soft shadows, contact shade, gloss, metal, and a floor that melts into the card's colour.
//   vec2 map(vec3 p)                                 distance, material number (99 = only a safe step, not a surface)
//   void skin(float m,vec3 p,vec3 n,inout vec3 c,inout vec4 k)   colour, and k = gloss, metal, own light, softness
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),v3=c=>`vec3(${rgb(c).map(v=>v.toFixed(3)).join(',')})`;
const solid=(()=>{
const LIB=`uniform vec3 B0,B1,ro,tg;uniform float F,fl;
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h1(float a){return fract(sin(a*127.1)*43758.5453);}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float bo(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cy(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xz)-r+e,abs(p.y)-h+e);return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cp(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-r;}
float to(vec3 p,float R1,float r){return length(vec2(length(p.xz)-R1,p.y))-r;}
float ep(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
`,END=`
const vec3 L=vec3(-.46,.77,.44);
vec3 nr(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float shd(vec3 p){float r=1.,s=.05;for(int i=0;i<22;i++){vec2 q=map(p+L*s);float d=q.x;if(q.y<90.)r=min(r,9.*d/s);s+=clamp(d,.05,.35);if(r<.01||s>6.)break;}return smoothstep(0.,1.,clamp(r,0.,1.));}
float occ(vec3 p,vec3 n){float a=0.,w=1.;for(int i=1;i<5;i++){float h=.09*float(i);vec2 q=map(p+n*h);if(q.y<90.)a+=(h-q.x)*w;w*=.75;}return clamp(1.-1.5*a,0.,1.);}
vec3 env(vec3 d){vec3 c=mix(mix(B1,vec3(.55),.45)*.62,mix(B0,vec3(1.),.7),smoothstep(-.45,.8,d.y));c+=2.2*smoothstep(.80,.90,dot(d,normalize(vec3(-.62,.5,.6))));c+=1.1*smoothstep(.10,.03,abs(d.x-.62))*smoothstep(-.3,.1,d.y)*smoothstep(.95,.6,d.y);return c;}
vec3 lit(vec3 p,vec3 rd){float m=map(p).y;vec3 n=nr(p),c=vec3(.8);vec4 k=vec4(.3,0.,0.,0.);skin(m,p,n,c,k);c=pow(max(c,0.),vec3(2.2));
 float nl=dot(n,L),s=shd(p+n*.02),a=occ(p,n);float df=mix(clamp(nl,0.,1.)*s,clamp(nl*.6+.4,0.,1.)*mix(s,1.,.45),k.w);
 vec3 b=pow(B1,vec3(2.2)),li=df*vec3(2.05,1.93,1.78)+a*mix(b*.9+.12,vec3(.86,.9,1.)*.78,n.y*.5+.5);
 vec3 r=reflect(rd,n);float fr=pow(1.-clamp(dot(n,-rd),0.,1.),5.);vec3 o=c*li*(1.-k.y);
 o+=env(r)*mix(.35,1.,a)*mix(vec3((.05+.6*fr)*k.x),c*1.9+fr*.3,k.y);o+=pow(max(dot(r,L),0.),mix(10.,140.,k.x))*k.x*s*1.4;
 o+=c*k.z*2.2;o=o/(1.+o*.16)*1.04;return pow(clamp(o,0.,1.),vec3(1./2.2));}
void main(){vec2 uv=(gl_FragCoord.xy*2.-R)/R.x;vec3 w=normalize(tg-ro),u=normalize(cross(w,vec3(0.,1.,0.))),v=cross(u,w),rd=normalize(uv.x*u+uv.y*v+F*w);
 vec3 bg=mix(B1,B0,smoothstep(-1.1,1.1,uv.y));float px=2./(R.x*F),s=1.,bst=1.,tb=0.,hit=0.,tf=fl>.5&&rd.y<0.?-ro.y/rd.y:1e3;
 for(int i=0;i<STEPS;i++){float d=map(ro+rd*s).x,q=d/(px*s);if(q<bst){bst=q;tb=s;}if(q<.35){hit=1.;break;}s+=d*.92;if(s>min(tf+.5,22.))break;}
 vec3 c=bg;if(tf<30.){vec3 p=ro+rd*tf;float d=length(p.xz-tg.xz),f=smoothstep(7.5,2.5,d);if(f>0.){float sh=shd(p+vec3(0.,.02,0.)),a=occ(p,vec3(0.,1.,0.));c=bg*mix(vec3(1.),mix(bg*.62+.06,vec3(1.),sh),f*.72)*mix(1.,mix(.62,1.,a),f);}}
 float al=hit>.5?1.:clamp(1.-bst,0.,1.);float th=hit>.5?s:tb;if(al>0.&&th<tf+.02)c=mix(c,lit(ro+rd*th,rd),al);
 c+=(h2(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}`;
// In the gallery many 3D cards are on screen at once, so they take turns: about two are drawn in each frame.
let ids=0,frame=0,now2=0,seen=0,active=1;const turn=id=>{const n=document.timeline.currentTime;if(n!==now2){now2=n;frame++;active=seen||1;seen=0}seen++;return(frame+id)%Math.ceil(active/2)===0};
// o: src (GLSL), u (uniform names), h, b0 and b1 (top and bottom colour), at (what the camera looks at), d (distance), yaw, pitch, lens, floor, free (drag to turn)
// x and w: draw into a canvas you already have, such as the picture inside an email
return(root,o)=>{const W=o.w||380,x=o.x||stage(root,o.h),c=document.createElement('canvas');c.width=W*2;c.height=o.h*2;const y=c.getContext('2d');y.scale(2,2);
 const src=LIB+Object.entries(o.u||{}).map(([k,v])=>v instanceof HTMLCanvasElement?`uniform sampler2D ${k};`:`uniform ${v.length?'vec'+v.length:'float'} ${k};`).join('')+o.src+END.replace('STEPS',o.steps||84),b0=rgb(o.b0),b1=rgb(o.b1);
 const yw=K.sp(0,0,40,10),pt=K.sp(0,0,40,10);const id=ids++;let ok=false,ty=0,tp=0,cost=0,next=0;
 if(!still)root.addEventListener('pointermove',e=>{const r=root.getBoundingClientRect();yw.to=ty+((e.clientX-r.x)/r.width-.5)*-.5;pt.to=tp+((e.clientY-r.y)/r.height-.5)*.24});root.addEventListener('pointerleave',()=>{yw.to=ty;pt.to=tp});
 const self={x,yaw:o.yaw||0,pitch:o.pitch??.28,d:o.d||8,at:o.at||[0,1.4,0],turn(a,b=0){ty+=a;tp=clamp(tp+b,-.5,.7);yw.to=ty;pt.to=tp},
  // Where a point in the scene lands on the card, for labels drawn on top.
  px(p){const{r,w,u,v}=self.cam,q=p.map((a,i)=>a-r[i]),z=q[0]*w[0]+q[1]*w[1]+q[2]*w[2],f=(o.lens||2.6)/z*W/2;return[W/2+(q[0]*u[0]+q[2]*u[2])*f,o.h/2-(q[0]*v[0]+q[1]*v[1]+q[2]*v[2])*f,f]},
  draw(t,dt){const a=self.yaw+K.st(yw,dt),b=self.pitch+K.st(pt,dt),D=self.d,g=self.at,r=[g[0]+Math.sin(a)*Math.cos(b)*D,g[1]+Math.sin(b)*D,g[2]+Math.cos(a)*Math.cos(b)*D],w=g.map((v,i)=>(v-r[i])/D),ul=Math.hypot(w[2],w[0]),u=[-w[2]/ul,0,w[0]/ul];self.cam={r,w,u,v:[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]};
   // In the gallery many cards move at once, so there each 3D card draws every second frame.
   // A slow machine gets fewer 3D frames instead of a stuck page.
   const now=performance.now(),big=root.closest('dialog'),mine=big||turn(id);if(!ok||window.HQ||mine&&now>next){const g2=GL(y,src,{t,B0:b0,B1:b1,ro:r,tg:g,F:o.lens||2.6,fl:o.floor===false?0:1,...o.u},W,o.h,window.HQ?2:o.q||1.45);if(g2!=null){ok=g2;const e=performance.now(),c2=e-now;cost=lerp(cost,c2,.3);next=e+(cost>9?cost*1.6:root.closest('dialog')?0:20)}}
   if(ok)x.drawImage(c,0,0,W,o.h);else{x.fillStyle=K.gr(x,0,o.h,o.b0,o.b1);x.fillRect(0,0,W,o.h)}return ok}};
 if(o.free)drag(root,(X,Y,k,e)=>{if(k==='down')self.p=[X,Y];if(k==='move'&&self.p){self.turn((X-self.p[0])*-.012,(Y-self.p[1])*.007);self.p=[X,Y]}});
 return self}})();
