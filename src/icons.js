const { stage, HEAD, STUDIO } = require('./kit');
module.exports = [
{ id: 'heart', still: 0.4, name: 'Candy heart', group: 'Icons', bg: '#e6d3dd', about: 'Beats like the real thing. Click to make it skip.', loop: 2,
frag: stage({ zoom: '.262', floor: '-1.25', steps: 60, step: '.8' }, `
float beat(){float t=fract(T/1.);float b=exp(-t*9.)*sin(t*22.)+.7*exp(-max(t-.28,0.)*10.)*sin(max(t-.28,0.)*24.)*step(.28,t);return .085*b+.22*exp(-P.y*5.)*sin(P.y*19.)-.07*P.x;}
float h2(vec2 p){p.x=abs(p.x);p.y+=.55;if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.35355;vec2 a=p-vec2(0,1.),b=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);}
vec3 pose(vec3 p){float b=beat();p/=1.+b;p.xz=rot(.34*sin(T*2.*PI/2.)-M.x*.7)*p.xz;p.yz=rot(-M.y*.4)*p.yz;return p;}
vec2 map(vec3 p){p=pose(p);p/=1.62;float d=h2(p.xy);float r=.30;float o=max(d+r,0.);float b=length(vec2(o,p.z*.92))-r;b=smax(b,abs(p.z)-.315,.12);return vec2(b*1.62*.86,1.);}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){vec3 q=pose(p);s.c=vec3(.60,.0,.03);s.rough=.10;s.sss=1.;s.coat=2.2;float core=exp(-dot(q,q)*1.6);s.glow=vec3(.9,.01,.06)*core*(.22+max(beat(),0.)*4.);
 vec3 v=normalize(vec3(0,0,6)-p);vec3 w=q+refract(-v,n,.75)*.5;float bub=0.;for(int i=Z;i<3;i++){vec3 g=w*(6.+float(i)*4.)+float(i)*7.;vec3 f=fract(g)-.5;bub+=step(.72,hash3(floor(g)))*smoothstep(.20,.12,length(f))*smoothstep(.04,.14,length(f));}s.glow+=vec3(1.,.35,.40)*bub*.22;}`) },

{ id: 'fire', name: 'Living flame', group: 'Icons', bg: '#0d1420', dark: true, about: 'Leans away from your pointer and flares when you click.', loop: 4,
frag: HEAD + `#define AA 1
float cell(vec3 p){float a=.55,s=0.;for(int i=Z;i<5;i++){s+=a*noise(p);p=p*vec3(2.05,2.0,1.9)+vec3(3.1,1.7,.6);a*=.5;}return s;}
// loops cleanly: two copies of the flow, cross-faded
float flow(vec2 p,float sp){float L=4.,t=mod(T,L);float a=cell(vec3(p.x,p.y-t*sp,t*.55)),b=cell(vec3(p.x+7.,p.y-(t-L)*sp,(t-L)*.55+4.));vec3 q=vec3(p.x,p.y-t*sp,t*.55);float c=cell(vec3(p.x,p.y-(t-L)*sp,(t-L)*.55));return mix(a,c,smoothstep(L*.6,L,t));}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)*2./min(R.x,R.y);float flare=1.+.30*exp(-P.y*2.5)*step(P.y,9.);
 vec2 q=u;float y=(q.y+.74)/(1.50*flare);float up=smoothstep(0.,1.,y);float lean=-M.x*.34*M.z*up*up;q.x-=lean;
 float big=flow(vec2(q.x*1.5,q.y*.85),1.25),mid=flow(vec2(q.x*3.1+4.,q.y*1.7),2.1),fine=flow(vec2(q.x*6.4+9.,q.y*3.2),3.3);
 q.x+=(big-.5)*.62*up+(mid-.5)*.20*up;
 // a round-bottomed drop that tears into tongues
 float w=.50*pow(sat(y*1.9+.015),.5)*pow(sat(1.03-y),1.05)*1.32;float e=1.-abs(q.x)/max(w,.004);
 float tongue=(mid*.62+fine*.38-.5);float f=e*1.05+tongue*(.55+2.6*y)-.62*smoothstep(.30,1.05,y)-1.4*smoothstep(.86,1.02,y);f*=smoothstep(-.015,.05,y);
 float a=smoothstep(.02,.24,f);float heat=sat(f*.95)*(1.12-.55*y)+tongue*.42;
 vec3 c=mix(vec3(1.1,.045,.0),vec3(2.4,.42,.02),smoothstep(.04,.30,heat));c=mix(c,vec3(3.,1.25,.12),smoothstep(.26,.52,heat));c=mix(c,vec3(3.5,2.5,.75),smoothstep(.48,.78,heat));c=mix(c,vec3(3.8,3.6,2.7),smoothstep(.76,1.05,heat));
 float low=smoothstep(.17,.0,y);c=mix(c,vec3(.05,.28,1.7),low*.55*smoothstep(.7,.05,f));
 vec3 col=tone(c)*a;float al=a;
 float gl=exp(-length(vec2(u.x*1.2-lean,u.y+.22))*2.5)*.34*flare*smoothstep(1.,.7,length(u));col+=vec3(1.,.27,.04)*gl*(1.-al);al=max(al,gl*.9);
 for(int i=Z;i<16;i++){float k=float(i),h=hash(vec2(k,1.)),g=hash(vec2(k,2.));float l=fract(T/4.*floor(1.+h*2.)+g);vec2 s=vec2((h-.5)*.6+.17*sin(l*8.+k)*l+lean*1.3*l,-.35+l*1.30);float r=length(u-s);float z=.011*(1.-l)+.003;float d=smoothstep(z,z*.3,r)*(1.-l);col+=vec3(1.,.66,.26)*d+vec3(1.,.33,.05)*exp(-r*r*2400.)*.4*(1.-l);al=max(al,d);}
 O=vec4(col,sat(al));}` },

{ id: 'naira', still: 0.0, name: 'Naira coin', group: 'Icons', bg: '#d3dbe4', about: 'Solid gold and properly minted. Click to flip it.', loop: 4,
frag: stage({ zoom: '.25', floor: '-1.32', steps: 64, step: '.85' }, `
float ang(){float t=fract(T/4.);return 2.*PI*(t+.0)+.0+.55*sin(4.*PI*t)*.5;}
float up(){return P.y<1.1?4.*P.y/1.1*(1.-P.y/1.1)*.42:0.;}
vec3 pose(vec3 p){p.y-=.05*sin(T*2.*PI/2.)+up();p.xy=rot(-.16)*p.xy;p.xz=rot(ang()-M.x*.5)*p.xz;if(P.y<1.1)p.yz=rot(P.y/1.1*4.*PI)*p.yz;return p;}
float bar(vec2 p,vec2 a,vec2 b,float r){vec2 q=p-a,d=b-a;return length(q-d*sat(dot(q,d)/dot(d,d)))-r;}
float mark(vec2 p){float d=min(bar(p,vec2(-.27,-.40),vec2(-.27,.40),.062),bar(p,vec2(.27,-.40),vec2(.27,.40),.062));d=min(d,bar(p,vec2(-.27,.40),vec2(.27,-.40),.062));d=min(d,bar(p,vec2(-.47,.09),vec2(.47,.09),.045));return min(d,bar(p,vec2(-.47,-.09),vec2(.47,-.09),.045));}
vec2 map(vec3 p){p=pose(p);float r=length(p.xy),a=atan(p.y,p.x);float z=abs(p.z);vec2 f=vec2(p.x*sign(p.z),p.y);
 float rd=.012*smoothstep(.10,.06,z)*(abs(fract(a*60./(2.*PI))-.5)*2.-.5);vec2 e=abs(vec2(r-rd,z))-vec2(1.10,.105);float d=min(max(e.x,e.y),0.)+length(max(e-0.,0.))-.02;
 float dish=.045*smoothstep(.985,.945,r);d=max(d,-(max(r-.985,.125-dish-z)))*1.;
 float h=.055*smoothstep(.022,-.022,mark(f));h+=.030*smoothstep(.026,-.006,abs(r-.80)-.010);float k=mod(a*40./(2.*PI)+.5,1.)-.5;h+=.040*smoothstep(.030,.008,length(vec2(k*2.*PI*.885/40.,r-.885)));
 float field=max(r-.99,z-(.125-.045+h));return vec2(min(d,field)*.8,1.);}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){vec3 q=pose(p);s.c=vec3(1.,.66,.22);s.metal=1.;s.rough=.18+.10*noise(q*vec3(9.,60.,9.));vec2 f=vec2(q.x*sign(q.z),q.y);float r=length(q.xy);float low=smoothstep(.03,.0,-mark(f)+.0)*step(.02,mark(f))*step(r,.78);s.c*=1.-.28*exp(-max(mark(f),0.)*22.)*step(.0,mark(f))*step(r,.78);n=normalize(n+.03*(vec3(noise(q*70.),noise(q*70.+9.),noise(q*70.+21.))-.5));
 float sw=fract(T/4.*2.);float g=exp(-pow((p.x+p.y*.5-(sw*5.-2.5))*3.2,2.));s.glow=vec3(1.,.86,.5)*g*.35;}`) },

{ id: 'bell', still: 0.3, name: 'Ringing bell', group: 'Icons', bg: '#dbe3d6', about: 'For notifications worth hearing. Click to ring it.', loop: 4,
frag: stage({ zoom: '.285', floor: '-1.42', steps: 70, step: '.75' }, `
float ring(){float t=mod(T,4.);float a=.27*exp(-t*1.15)*sin(t*13.);return a+.30*exp(-P.y*1.5)*sin(P.y*13.)*step(P.y,8.);}
float clap(){float t=mod(T,4.);return .55*exp(-t*1.1)*sin(t*13.-.9)+.6*exp(-P.y*1.4)*sin(P.y*13.-.9)*step(P.y,8.);}
vec3 pose(vec3 p,float a){p.y-=1.12;p.xy=rot(a)*p.xy;p.xz=rot(.5-M.x*.6)*p.xz;p.yz=rot(.10)*p.yz;p.y+=1.12;return p;}
float prof(float y){float b=.36+.30*pow(sat((.62-y)/1.42),1.6);b+=.24*pow(sat((-.34-y)/.46),2.2);return b*sqrt(sat((.90-y)/.34))*1.18;}
vec2 map(vec3 p){vec3 q=pose(p,ring());float r=length(q.xz);float w=prof(clamp(q.y,-.80,.90));float d=max((r-w)*.62,max(-.80-q.y,q.y-.90));float in1=max((r-w+.07)*.62,q.y-.62);d=smax(d,-in1,.03);
 d=min(d,tor(q-vec3(0,-.80,0),prof(-.80)-.02,.050));d=min(d,tor(q-vec3(0,-.52,0),prof(-.52)-.005,.022));d=min(d,tor(q-vec3(0,.52,0),prof(.52)-.005,.018));
 d=min(d,tor((q-vec3(0,1.02,0)).xzy,.13,.050));vec2 h=vec2(d,1.);vec3 c=pose(p,clap()*.55);h=pick(h,vec2(length(c-vec3(0,-.90,0))-.185,1.));
 vec3 b=p-vec3(.70,.66,.62);float pop=1.+.18*exp(-mod(T,4.)*3.)*sin(mod(T,4.)*16.);h=pick(h,vec2(length(b)-.30*pop,2.));return h;}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){
 if(id<1.5){vec3 q=pose(p,ring());s.c=vec3(1.,.58,.18);s.metal=1.;s.rough=.13;n=normalize(n+.015*sin(q.y*150.)*vec3(0,1,0));}
 else{s.c=vec3(.86,.02,.05);s.rough=.12;s.sss=.6;s.coat=1.8;vec2 u=(p-vec3(.70,.66,.62)).xy/.30;u.x+=.02;float d=max(abs(u.x)-.085,abs(u.y)-.42);vec2 f=u-vec2(-.13,.27);f=rot(-.75)*f;d=min(d,max(abs(f.x)-.17,abs(f.y)-.075));s.c=mix(s.c,vec3(1.),smoothstep(.03,-.01,d)*step(.2,n.z));}}`) },

{ id: 'diamond', name: 'Cut diamond', group: 'Icons', bg: '#0f1522', dark: true, about: 'Real light paths through 33 facets, split into colour.', loop: 6,
frag: HEAD + STUDIO + `#define AA 1
mat3 spin;
vec4 facet(int k){float a=float(k%8)*PI/4.;if(k<8)return vec4(vec3(cos(a),0.,sin(a))*.700+vec3(0,.714,0),.690);if(k<16){a+=PI/8.;return vec4(normalize(vec3(cos(a),.62,sin(a))),.888);}
 if(k<24)return vec4(normalize(vec3(cos(a),-1.16,sin(a))),.668);if(k<32){a+=PI/8.;return vec4(normalize(vec3(cos(a),-.93,sin(a))),.735);}return vec4(0,1,0,.335);}
vec4 enter(vec3 o,vec3 d){float a=-9.,b=9.;vec3 n=vec3(0);for(int k=Z;k<33;k++){vec4 f=facet(k);float dn=dot(d,f.xyz),q=(f.w-dot(o,f.xyz))/dn;if(dn<0.){if(q>a){a=q;n=f.xyz;}}else b=min(b,q);}return a<b?vec4(n,a):vec4(0,0,0,-1);}
vec4 leaves(vec3 o,vec3 d){float b=9.;vec3 n=vec3(0,1,0);for(int k=Z;k<33;k++){vec4 f=facet(k);float dn=dot(d,f.xyz);if(dn<=1e-4)continue;float q=(f.w-dot(o,f.xyz))/dn;if(q<b){b=q;n=f.xyz;}}return vec4(n,b);}
vec3 room(vec3 d){vec3 w=d*transpose(spin);w=normalize(w);vec3 c=env(w,.02);c=c*c*.34*vec3(.72,.86,1.1);float g=0.;for(int i=Z;i<5;i++){float f=float(i);vec3 l=normalize(vec3(sin(f*2.4+.6),.35+.5*sin(f*1.7),cos(f*2.4)));g+=smoothstep(.965,.985,dot(w,l));}c+=g*4.;return c*mix(.26,1.35,smoothstep(-.4,.5,w.y+w.z*.4));}
void main(){vec4 A=vec4(0);float m=min(R.x,R.y);float ay=T*2.*PI/6.*.5+M.x*.9;ay=T*2.*PI/12.*3.+M.x*.9;mat2 ry=rot(ay),rx=rot(.42+M.y*.45+.05*sin(T*2.*PI/3.));
 spin=mat3(1.);spin[0].xz=ry*spin[0].xz;spin[1].xz=ry*spin[1].xz;spin[2].xz=ry*spin[2].xz;
 for(int s=Z;s<AA*AA;s++){vec2 j=(vec2(float(s%AA),float(s/AA))+.5)/float(AA)-.5;vec2 u=(gl_FragCoord.xy+j-.5*R)*2./m;
  vec3 o=vec3(0,-.10,6.),d=normalize(vec3(u*.195,-1.));o.yz=rx*o.yz;d.yz=rx*d.yz;o.xz=ry*o.xz;d.xz=ry*d.xz;
  vec4 h=enter(o,d);if(h.w<0.)continue;vec3 p=o+d*h.w,n=h.xyz;float nv=-dot(n,d);float F=.17+.83*pow(1.-nv,5.);vec3 c=room(reflect(d,n))*F;vec3 r=refract(d,n,1./2.2);p+=r*1e-3;vec3 th=vec3(1.-F);
  for(int b=Z;b<7;b++){vec4 e=leaves(p,r);vec3 q=p+r*e.w,en=-e.xyz;float cs=dot(r,e.xyz);
   vec3 out3=vec3(0.),tr=vec3(0.);for(int k=Z;k<3;k++){float ior=2.12+.13*float(k);float s2=ior*ior*(1.-cs*cs);if(s2<1.){float f0=.15;float fr=f0+(1.-f0)*pow(1.-sqrt(1.-s2),5.);vec3 x=refract(r,en,ior);out3[k]=room(x)[k]*(1.-fr);tr[k]=1.-fr;}}
   c+=th*out3;th*=(1.-tr)*vec3(.965,.985,1.);p=q+en*1e-3;r=reflect(r,en);}
  c+=th*vec3(.10,.15,.24);
  // edges catch the light
  A+=vec4(tone(c*.95),1.);}
 A/=float(AA*AA);
 vec2 u=(gl_FragCoord.xy-.5*R)*2./m;for(int i=Z;i<5;i++){float f=float(i),ph=fract(T/6.*2.+hash(vec2(f,2.)));vec2 c=vec2(cos(f*2.3+1.),sin(f*3.1))*vec2(.55,.34)+vec2(0,.14);float k=pow(sin(ph*PI),8.);vec2 q=u-c;float st=exp(-abs(q.x)*46.)*exp(-abs(q.y)*7.)+exp(-abs(q.y)*46.)*exp(-abs(q.x)*7.)+exp(-dot(q,q)*900.);vec3 g=vec3(.82,.92,1.)*st*k*.95;A.rgb+=g;A.a=max(A.a,max(g.r,max(g.g,g.b)));}
 O=vec4(A.rgb,sat(A.a));}` },

{ id: 'watcher', name: 'The watcher', group: 'Icons', bg: '#d9d3e6', about: 'Its iris follows your pointer anywhere on the page. Poke it and it blinks.', loop: 4, opts: { watch: true, ease: 11 },
frag: stage({ zoom: '.25', floor: '-1.38', steps: 60, step: '.9', tilt: '.06' }, `
vec2 look(){float t=mod(T,4.);vec2 idle=vec2(.42*sin(T*2.*PI/4.),.10*sin(T*2.*PI/2.));idle.x=floor(idle.x*3.+.5)/3.*.8;return mix(idle,clamp(M.xy*.62,-.75,.75),M.z);}
float lid(){float t=mod(T,4.);float b=smoothstep(.09,.0,abs(t-1.35))+smoothstep(.09,.0,abs(t-3.2))+smoothstep(.09,0.,abs(t-3.45));b=max(b,smoothstep(.22,.05,abs(P.y-.16)));return max(sat(b),sat(P.x)*.75);}
float bobv(){return .06*sin(T*2.*PI/4.);}
vec3 eye(vec3 p){vec2 l=look();p.xz=rot(-l.x)*p.xz;p.yz=rot(-l.y)*p.yz;return p;}
vec2 map(vec3 p){p.y-=bobv();vec3 e=eye(p);float ball=length(p)-1.;float cor=length(e-vec3(0,0,.50))-.565;vec2 d=vec2(smin(ball,cor,.05),1.);
 float k=lid();vec3 q=p;q.yz=rot(-.10-look().y*.25)*q.yz;float sh=abs(length(p)-1.075)-.045;
 float up=mix(.86,-.10,k);float a=atan(q.y,q.z);vec3 nu=normalize(vec3(0,cos(up),-sin(up)));vec3 nl=normalize(vec3(0,-cos(mix(.80,.02,k)),-sin(mix(.80,.02,k))));
 float cut=min(-dot(q,nu),-dot(q,nl));float lids=smax(sh,cut,.05);d=pick(d,vec2(lids,2.));
 float back=length(p)-1.10;back=smax(back,q.z-.12,.06);d=pick(d,vec2(back,2.));
 return d;}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){p.y-=bobv();vec3 e=eye(p);
 if(id<1.5){vec3 v=normalize(p+vec3(0,bobv(),0)-vec3(0,0,6.));vec3 ev=v;vec2 l=look();ev.xz=rot(-l.x)*ev.xz;ev.yz=rot(-l.y)*ev.yz;vec3 en=n;en.xz=rot(-l.x)*en.xz;en.yz=rot(-l.y)*en.yz;
  float r0=length(e.xy);s.c=vec3(.90,.89,.87);float vein=fbm(vec3(atan(e.y,e.x)*5.,r0*3.,1.));vein=smoothstep(.035,.0,abs(vein-.5))*smoothstep(.55,.98,r0);s.c=mix(s.c,vec3(.72,.10,.10),vein*.55);s.c=mix(s.c,vec3(.86,.56,.52),smoothstep(.72,1.,r0)*.5);s.rough=.12;s.coat=2.;s.sss=.6;
  if(e.z>0.&&r0<.52){vec3 rr=refract(ev,en,1./1.33);float t=(.80-e.z)/rr.z;vec2 i=e.xy+rr.xy*max(t,0.);float r=length(i),a=atan(i.y,i.x);float pup=.135+.022*sin(T*2.*PI/2.)+.05*M.z*sat(1.-length(M.xy))+.06*exp(-P.y*2.);float R1=.435;
   float f1=noise(vec3(a*13.,r*5.,2.))*.6+noise(vec3(a*31.,r*9.,5.))*.4;f1=pow(f1,1.6);float ringz=smoothstep(pup,pup+.10,r);vec3 c1=mix(vec3(.02,.17,.24),vec3(.10,.62,.66),f1*1.5);c1=mix(vec3(.95,.52,.10)*(.5+f1),c1,smoothstep(pup+.02,pup+.15,r+.05*f1));c1*=.55+1.15*f1;c1*=smoothstep(R1,R1-.10,r)*.9+.1;c1*=ringz*.8+.2;
   vec3 lg=normalize(vec3(-.5,.8,.6));c1*=1.+1.3*sat(dot(normalize(vec3(i,.2)),-lg)*.9+.1);c1=mix(vec3(.004),c1,smoothstep(pup-.008,pup+.014,r));float k=smoothstep(R1+.028,R1-.012,r);s.c=mix(s.c,vec3(0.),k);s.glow=c1*k*1.05;s.sss=mix(s.sss,0.,k);s.rough=mix(.12,.03,k);s.coat=mix(2.,3.2,k);}}
 else{s.c=vec3(.20,.085,.42);s.rough=.42;s.sss=.6;s.coat=.55;n=normalize(n+.10*(vec3(noise(p*24.),noise(p*24.+9.),noise(p*24.+21.))-.5));}}`) },
];
