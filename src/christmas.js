const { stage } = require('./kit');
module.exports = [
{ id: 'santa', still: 0.3, name: 'Santa', group: 'Christmas', bg: '#cfe0ea', about: 'Waves, blinks and turns to look at your pointer. Click him for a jump.', loop: 4, opts: { watch: true },
frag: stage({ zoom: '.292', lift: '.16', floor: '-1.42', steps: 90, step: '.82', tilt: '.07' }, `
float W(){return T*2.*PI/4.;}
float hop(){float j=P.y;return j<.8?abs(sin(j*PI/.4))*.34*(1.-j/.8):0.;}
float fluff(vec3 p){return .020*sin(p.x*17.+sin(p.z*13.)*1.3)*sin(p.y*16.+sin(p.x*11.)*1.2)*sin(p.z*18.)+.010*sin(p.x*37.)*sin(p.y*41.)*sin(p.z*39.);}
vec2 map(vec3 p){
 float w=W(),bob=.035*sin(w*2.);p.y-=hop();vec3 o=p;
 float sq=1.+.02*sin(w*2.);p.y=(p.y+1.4)/sq-1.4;
 vec2 d=vec2(ell(p-vec3(0,-.62,0),vec3(.80,.74,.70)),1.);float bd=d.x;
 d.x=smin(d.x,ell(p-vec3(0,-1.02,0),vec3(.74,.30,.66)),.12);
 d=pick(d,vec2(smax(bd-.055,abs(p.x)-.10,.05)+step(p.z,0.)*9.+fluff(p)+smoothstep(.16,.08,abs(p.y+.70))*.2,2.));
 d=pick(d,vec2(tor(p-vec3(0,-1.13,0),.62,.125)+fluff(p),2.));
 d=pick(d,vec2(smax(bd-.05,abs(p.y+.70)-.085,.03),4.));
 vec3 b=p-vec3(0,-.70,.735);d=pick(d,vec2(max(box(b,vec3(.17,.135,.04),.03),-box(b,vec3(.10,.07,.2),.02)),5.));
 vec3 q=vec3(abs(p.x)-.33,p.y+1.28,p.z-.14);d=pick(d,vec2(smax(ell(q,vec3(.28,.20,.38)),-(q.y+.13),.05),4.));
 // arms: one waves
 float wv=.32*sin(w*3.);vec3 e=vec3(1.02,-.08,.12),h=e+vec3(sin(wv+.15)*.50,cos(wv+.15)*.50,.06);
 float ar=smin(cap(p,vec3(.60,-.30,0.),e,.21,.19),cap(p,e,h,.19,.165),.08);
 vec3 e2=vec3(-.98,-.62,.10),h2=vec3(-.88,-.98,.34);ar=min(ar,smin(cap(p,vec3(-.60,-.30,0.),e2,.21,.19),cap(p,e2,h2,.19,.165),.08));
 float jn=smin(d.x,ar,.07);d=vec2(jn,ar<d.x?1.:d.y);
 vec3 u1=normalize(h-e),u2=normalize(h2-e2);
 float cf=min(ell(p-h-u1*.02,vec3(.20,.12,.20)),length(p-h2-u2*.02)-.185)+fluff(p);d=pick(d,vec2(cf,2.));
 vec3 g=h+u1*.20,g2=h2+u2*.18;float gl=smin(length(p-g)-.165,cap(p,g,g+vec3(-.17,.07,.05),.07,.06),.05);gl=min(gl,length(p-g2)-.165);d=pick(d,vec2(gl,9.));
 // head
 p.y-=bob+.42;p.xz=rot(-M.x*.42+.10*sin(w))*p.xz;p.yz=rot(-M.y*.22)*p.yz;p.xy=rot(.06*sin(w*2.+.6))*p.xy;
 d=pick(d,vec2(ell(p,vec3(.60,.54,.54)),3.));d=pick(d,vec2(length(p-vec3(0,.0,.58))-.125,3.));
 vec3 a=vec3(abs(p.x),p.yz);float ph=fract(T/4.);float bl=1.-.92*(smoothstep(.02,0.,abs(ph-.35))+smoothstep(.02,0.,abs(ph-.80)));
 d=pick(d,vec2(ell(a-vec3(.205,.12,.495),vec3(.062,.085*bl+.004,.05)),6.));
 float be=ell(p-vec3(0,-.36,.17),vec3(.60,.50,.47));be=smin(be,ell(a-vec3(.50,-.02,.08),vec3(.15,.34,.28)),.10);be=smin(be,ell(p-vec3(0,-.76,.24),vec3(.30,.26,.24)),.14);
 be+=fluff(p*.9)*1.6;d=pick(d,vec2(be,2.));
 vec3 mo=a-vec3(.17,-.125,.60);mo.xy=rot(.42)*mo.xy;d=pick(d,vec2(ell(mo,vec3(.215,.095,.115))+fluff(p)*.8,2.));
 float op=.055+.03*sin(w*4.);d=pick(d,vec2(ell(p-vec3(0,-.27,.605),vec3(.105,op,.06)),8.));
 vec3 br=a-vec3(.215,.275,.485);br.xy=rot(-.25)*br.xy;d=pick(d,vec2(ell(br,vec3(.115,.042,.05))+fluff(p)*.4,2.));
 vec3 hp=p-vec3(0,.34,-.03);hp.yz=rot(-.16)*hp.yz;
 float sw=.16*sin(w*2.-.7)+P.x*.2;vec3 k1=vec3(.10,.52,-.04),k2=vec3(.50+sw*.4,.74,-.02),k3=vec3(.82+sw,.42-abs(sw)*.3,.10);
 float ht=smin(cap(hp,vec3(0,.05,0),k1,.50,.33),cap(hp,k1,k2,.32,.17),.16);ht=smin(ht,cap(hp,k2,k3,.165,.075),.09);d=pick(d,vec2(ht,1.));
 d=pick(d,vec2(length(vec2(length(hp.xz*vec2(1.,1.06))-.515,hp.y*.86))-.125+fluff(p)*1.2,2.));d=pick(d,vec2(length(hp-k3-vec3(.03,-.09,.01))-.145+fluff(hp)*1.5,2.));
 return d;}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){
 if(id<1.5){s.c=vec3(.56,.008,.016);s.rough=.72;s.sss=.35;n=normalize(n+.10*(vec3(noise(p*62.),noise(p*62.+9.),noise(p*62.+21.))-.5));}
 else if(id<2.5){s.c=vec3(.90,.92,.95);s.rough=.95;s.sss=.75;n=normalize(n+.55*(vec3(noise(p*vec3(46,24,46)),noise(p*vec3(40,22,40)+9.),noise(p*vec3(46,24,46)+21.))-.5));}
 else if(id<3.5){vec3 q=p;q.y-=.42+hop();q.xz=rot(-M.x*.42+.10*sin(W()))*q.xz;s.c=vec3(.86,.50,.36);float ck=exp(-dot(vec2(abs(q.x)-.33,q.y-.02),vec2(abs(q.x)-.33,q.y-.02))*34.)*1.2+exp(-length(q-vec3(0,0,.64))*6.5)*.9;s.c=mix(s.c,vec3(.80,.09,.08),sat(ck)*.8);s.rough=.45;s.sss=1.;s.coat=.35;}
 else if(id<4.5){s.c=vec3(.018,.018,.022);s.rough=.35;s.coat=1.;}
 else if(id<5.5){s.c=vec3(1.,.58,.16);s.rough=.18;s.metal=1.;}
 else if(id<6.5){s.c=vec3(.012,.010,.012);s.rough=.1;s.coat=2.2;}
 else if(id<8.5){s.c=vec3(.30,.02,.03);s.rough=.5;s.sss=.5;}
 else{s.c=vec3(.012,.15,.07);s.rough=.8;s.sss=.3;n=normalize(n+.18*(vec3(noise(p*50.),noise(p*50.+9.),noise(p*50.+21.))-.5));}}`) },

{ id: 'gingerbread', name: 'Gingerbread dancer', group: 'Christmas', bg: '#d6e6dd', about: 'Warm from the oven and already dancing.', loop: 4,
frag: stage({ zoom: '.27', floor: '-1.40', steps: 70, step: '.8' }, `
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*sat(dot(q,d)/dot(d,d)));}
vec2 bend(vec2 p){float w=T*2.*PI/2.;p.x-=.13*sin(w)*smoothstep(-1.2,1.2,p.y);p.xy=rot(.10*sin(w)*(p.y+1.2)*.6)*p.xy;return p;}
float man(vec2 p){float w=T*2.*PI/2.;float s=sin(w),c=sin(w*2.);
 float d=length(p-vec2(0,.72))-.47;d=smin(d,seg(p,vec2(0,.12),vec2(0,-.38))-.36,.16);
 d=smin(d,seg(p,vec2(.26,.12),vec2(.88,.20+.34*s))-.205,.13);d=smin(d,seg(p,vec2(-.26,.12),vec2(-.88,.20-.34*s))-.205,.13);
 d=smin(d,seg(p,vec2(.20,-.55),vec2(.42+.05*s,-1.08+max(0.,s)*.16))-.235,.12);return smin(d,seg(p,vec2(-.20,-.55),vec2(-.42+.05*s,-1.08+max(0.,-s)*.16))-.235,.12);}
vec3 sway(vec3 p){float w=T*2.*PI/2.;p.y-=.08*abs(sin(w))+(P.y<.7?abs(sin(P.y*PI/.7))*.3:0.);p.xz=rot(-M.x*.5+.22*sin(w)+(P.y<.7?smoothstep(0.,.7,P.y)*2.*PI:0.))*p.xz;p.xy=bend(p.xy);return p;}
vec2 map(vec3 p){p=sway(p);float m=man(p.xy);float puff=.035*sqrt(sat(-m*3.));vec2 e=vec2(m+.07,abs(p.z)-.13-puff);
 vec2 d=vec2(min(max(e.x,e.y),0.)+length(max(e,0.))-.07+.006*noise(p*22.),1.);
 float z=p.z-.205-puff;float wav=.013*sin(p.x*24.+1.8*sin(p.y*21.));
 float ic=length(vec2(m+.115+wav,z))-.032;
 vec2 f=p.xy-vec2(0,.70);float sm=length(vec2(length(f-vec2(0,.03))-.235,z))-.030;sm=max(sm,f.y+.075);
 float cuff=9.;d=pick(d,vec2(min(ic,sm)*.85,2.));
 vec2 a=vec2(abs(f.x),f.y);d=pick(d,vec2(ell(vec3(a-vec2(.17,.10),z),vec3(.062,.082,.05)),3.));
 d=pick(d,vec2(ell(vec3(a-vec2(.31,-.05),z),vec3(.075,.055,.028)),4.));
 d=pick(d,vec2(ell(vec3(p.xy-vec2(0,.12),z),vec3(.088,.088,.06)),5.));d=pick(d,vec2(ell(vec3(p.xy-vec2(0,-.16),z),vec3(.088,.088,.06)),6.));d=pick(d,vec2(ell(vec3(p.xy-vec2(0,-.44),z),vec3(.088,.088,.06)),5.));
 return vec2(d.x*.9,d.y);}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){vec3 q=sway(p);
 if(id<1.5){float m=man(q.xy);float g=fbm(q*9.);s.c=mix(vec3(.50,.215,.075),vec3(.66,.33,.13),g);s.c=mix(s.c,vec3(.30,.11,.035),smoothstep(-.13,.02,m)*.75);s.c*=.82+.36*noise(q*48.);s.c=mix(s.c,vec3(.25,.09,.03),smoothstep(.80,.86,noise(q*26.))*.8);s.rough=.85;s.sss=.35;n=normalize(n+.5*(vec3(noise(q*34.),noise(q*34.+7.),noise(q*34.+15.))-.5));}
 else if(id<2.5){s.c=vec3(.95,.95,.97);s.rough=.35;s.sss=.6;s.coat=.5;}
 else if(id<3.5){s.c=vec3(.03,.014,.010);s.rough=.2;s.coat=1.6;}
 else if(id<4.5){s.c=vec3(.95,.30,.36);s.rough=.5;s.sss=.8;s.coat=.4;}
 else if(id<5.5){s.c=vec3(.82,.02,.04);s.rough=.15;s.sss=.7;s.coat=1.6;}
 else{s.c=vec3(.02,.46,.16);s.rough=.15;s.sss=.7;s.coat=1.6;}}`) },

{ id: 'gift', still: 0.62, name: 'Gift with a secret', group: 'Christmas', bg: '#d9dff0', about: 'It rattles, then the lid flies up. Click to open it early.', loop: 4,
frag: stage({ zoom: '.285', lift: '.08', floor: '-1.18', steps: 80, step: '.85', tilt: '.34' }, `
float ph(){return P.y<2.4?mix(.42,1.,P.y/2.4):fract(T/4.);}
float open(){float t=ph();return smoothstep(.44,.52,t)*(1.-smoothstep(.80,.90,t));}
vec3 turn(vec3 p){float t=ph();float r=smoothstep(.16,.24,t)*(1.-smoothstep(.40,.46,t));p.xy=rot(.055*r*sin(t*210.))*p.xy;p.y-=.05*r*abs(sin(t*105.));p.xz=rot(.62-M.x*.6)*p.xz;return p;}
float ribbon(vec3 p,float h){return min(abs(p.x),abs(p.z))-h;}
vec2 map(vec3 p){p=turn(p);float o=open(),bn=.06*sin(ph()*40.)*o;
 vec3 b=p-vec3(0,-.52,0);float bx=box(b,vec3(.80,.62,.80),.05);float hollow=box(b-vec3(0,.2,0),vec3(.72,.60,.72),.03);vec2 d=vec2(max(bx,-hollow),1.);
 float rb=max(box(b,vec3(.822,.60,.822),.05),ribbon(b,.15));d=pick(d,vec2(max(rb,-hollow),2.));
 vec3 l=p-vec3(0,.17,0);l.y-=o*(.74+bn);l.x-=o*.10;l.xy=rot(o*.34)*l.xy;l.zy=rot(o*.16)*l.zy;
 float lx=box(l,vec3(.88,.15,.88),.05);d=pick(d,vec2(lx,1.));d=pick(d,vec2(max(box(l,vec3(.902,.172,.902),.05),ribbon(l,.155)),2.));
 vec3 w=l-vec3(0,.17,0);d=pick(d,vec2(ell(w-vec3(0,.09,0),vec3(.13,.11,.13)),2.));
 for(int i=Z;i<4;i++){vec3 q=w;q.xz=rot(float(i)*PI*.5+.785)*q.xz;q-=vec3(.27,.17,0);q.xy=rot(-.62)*q.xy;
  float r=length(vec2(q.x*.72,q.y*1.25))-.185;d=pick(d,vec2(length(max(abs(vec2(r,q.z))-vec2(.012,.115-.12*sat(-q.x*1.6)),0.))-.016,2.));}
 return vec2(d.x*.82,d.y);}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){vec3 q=turn(p);float o=open();
 if(id<1.5){s.c=vec3(.022,.055,.30);s.rough=.38;s.coat=.6;vec3 a=abs(n);vec2 g=(abs(q.y+.2)>.0?vec2(q.x+q.z,q.y):q.xz)*5.;g=vec2(q.x-q.z,q.y)*4.6;vec2 c=fract(g+vec2(.5*mod(floor(g.y),2.),0.))-.5;float st=step(length(c),.13);s.c=mix(s.c,vec3(.93,.95,1.),st*step(.3,1.-abs(n.y)));}
 else{s.c=vec3(.80,.018,.05);s.rough=.26;s.coat=1.1;s.sss=.3;n=normalize(n+.10*sin(q.y*120.)*vec3(.4,.6,.4));}
 float in1=step(max(abs(q.x),abs(q.z)),.74)*step(q.y,.10);s.glow+=vec3(3.2,2.1,.75)*in1*o*smoothstep(-1.2,.1,q.y);
 vec3 up=vec3(0,.15,0);float near=exp(-length(q-up)*1.7)*o;s.glow+=s.c*vec3(5.,3.4,1.4)*near*sat(dot(n,normalize(up-q))+.25);}`)
 .replace('a/=float(AA*AA);O=a;', `a/=float(AA*AA);
 { // light and stars escaping
  vec2 u=(gl_FragCoord.xy-.5*R)*2./m;float t=ph(),o=open();vec2 c=u-vec2(0,.16);float an=atan(c.x,c.y);float ray=pow(.5+.5*sin(an*13.+T*1.2),2.)*.6+pow(.5+.5*sin(an*7.-T*.9),3.)*.6;
  float up=smoothstep(1.15,.0,abs(an))*exp(-length(c)*2.1)*smoothstep(-.02,.12,c.y);vec3 g=vec3(1.,.78,.36)*up*(.55+ray)*o*1.5*smoothstep(1.,.60,max(abs(u.x),abs(u.y)));
  for(int i=Z;i<16;i++){float f=float(i),h=hash(vec2(f,3.)),k=hash(vec2(f,7.));float a2=(h-.5)*1.7,l=fract((t-.46)*2.4+k*.35);vec2 q=u-vec2(0,.14)-vec2(sin(a2),cos(a2))*(.15+l*(.7+.5*k))+vec2(0,l*l*.55);q=rot(T*3.*(k-.5)+f)*q;
   float r=length(q),st=r*(1.+.45*cos(atan(q.y,q.x)*5.));float sz=.045*(1.-l)*(.6+k);float s1=smoothstep(sz,sz*.72,st)*o;vec3 cc=mix(vec3(1.,.80,.30),vec3(1.,.96,.86),h);a=vec4(mix(a.rgb,cc,s1),max(a.a,s1));g+=cc*.10*o*(1.-l)*exp(-r*r*900.*(1.+l*2.));}
  a.rgb+=g;a.a=max(a.a,sat(max(g.r,max(g.g,g.b))));}
 O=a;`) },

{ id: 'bauble', name: 'Glass bauble', group: 'Christmas', bg: '#c9d8d3', about: 'Hand-blown glass that reflects a room full of fairy lights. Click to spin it.', loop: 6,
frag: stage({ zoom: '.27', floor: '-9.0', steps: 60, step: '.9', tilt: '.04' }, `
vec3 swing(vec3 p){p.y-=2.6;p.xy=rot(.13*sin(T*2.*PI/3.)+M.x*.10)*p.xy;p.y+=2.6;return p;}
float yaw(){return T*2.*PI/6.+P.z*2.*PI;}
vec2 map(vec3 p){p=swing(p);vec2 d=vec2(length(p-vec3(0,-.22,0))-.98,1.);
 vec3 c=p-vec3(0,.80,0);float a=atan(c.x,c.z);float cy=max(length(c.xz)-.235-.012*cos(a*18.),abs(c.y)-.13);d=pick(d,vec2(cy-.02,2.));d=pick(d,vec2(tor(c-vec3(0,-.12,0),.255,.028),2.));
 d=pick(d,vec2(ell(c-vec3(0,.13,0),vec3(.235,.05,.235)),2.));vec3 r=c-vec3(0,.29,0);d=pick(d,vec2(tor(r.xzy,.125,.022),2.));
 d=pick(d,vec2(max(length(vec2(r.x,r.z)-.010*vec2(sin(r.y*60.),cos(r.y*60.)))-.018,.09-r.y),3.));return vec2(d.x*.9,d.y);}
vec3 fairy(vec3 d){vec3 c=vec3(0.);vec2 u=vec2(atan(d.x,d.z),asin(clamp(d.y,-1.,1.)));u*=vec2(2.1,2.6);u.y+=.5*sin(u.x*1.3);vec2 i=floor(u),f=fract(u)-.5;float h=hash(i);vec2 o=f-(vec2(hash(i+3.),hash(i+7.))-.5)*.5;
 vec3 k=.5+.5*cos(6.283*(h+vec3(0.,.33,.67)));k=mix(k,vec3(1.,.72,.34),.55);float tw=.55+.45*sin(T*2.*PI/3.*floor(1.+h*3.)+h*40.);return k*tw*(exp(-dot(o,o)*90.)*9.+exp(-dot(o,o)*14.)*.5)*smoothstep(.93,.6,abs(d.y));}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){vec3 q=swing(p);
 if(id<1.5){vec3 l=(q-vec3(0,-.22,0))/.98;l.xz=rot(yaw())*l.xz;float lat=l.y,lon=atan(l.x,l.z);
  vec3 r=reflect(normalize(p-vec3(0,0,6.)),n);float nv=sat(n.z);
  float k=9.;float a=mod(lon*k/(2.*PI)+.5,1.)-.5;vec2 u=vec2(a*2.*PI/k,lat)*3.4;float ang=atan(u.y,u.x),rr=length(u);float s6=abs(mod(ang/(PI/3.)+.5,1.)-.5)*PI/3.;vec2 w=rr*vec2(cos(s6),sin(s6));
  float fl=w.y-.030;fl=min(fl,abs(w.y-(w.x-.34)*.9)-.024);fl=min(fl,abs(w.y-(w.x-.58)*.9)-.020);fl=max(fl,rr-.80);fl=max(fl,w.y-.2);
  float band=min(abs(abs(lat)-.345)-.012,abs(abs(lat)-.395)-.005);float gold=1.-smoothstep(0.,.018,min(fl/3.4,band));
  vec3 glass=vec3(.40,.0,.012);float depth=pow(nv,1.4);s.c=mix(glass,vec3(1.,.62,.22),gold);s.metal=mix(.90,1.,gold);s.rough=mix(.03,.28,gold);s.coat=1.;
  s.glow=fairy(r)*mix(vec3(1.,.42,.40),vec3(1.,.8,.5),gold)*mix(.8,.2,gold)+fairy(r)*pow(1.-nv,3.)*.7+glass*depth*.20*(1.-gold);
  s.glow+=(1.-gold)*vec3(1.,.5,.4)*step(.995,hash(floor(vec2(lon*70.,lat*70.))))*pow(sat(sin(hash(floor(vec2(lon*70.,lat*70.))+4.)*60.+r.x*14.)),6.)*2.5;}
 else if(id<2.5){s.c=vec3(1.,.62,.22);s.metal=1.;s.rough=.2;s.glow=fairy(reflect(vec3(0,0,-1),n))*.12;}
 else{s.c=vec3(.75,.68,.55);s.rough=.9;}}`) },

{ id: 'snowglobe', name: 'Snow globe', group: 'Christmas', bg: '#c3d3e6', about: 'A tiny lit cabin under glass. Click to shake up a blizzard.', loop: 6, fade: true,
frag: stage({ zoom: '.285', floor: '-1.40', steps: 84, step: '.85', tilt: '.10', lift: '-.07' }, `
const vec3 G=vec3(0,.22,0);const float GR=1.08;
float storm(){return .35+1.6*exp(-P.y*.7)*step(P.y,20.);}
vec3 shake(vec3 p){float k=exp(-P.y*5.);p.xy=rot(.12*k*sin(P.y*46.))*p.xy;return p;}
float tree(vec3 p,float h){float r=length(p.xz),a=atan(p.x,p.z);float d=9.;for(int i=Z;i<4;i++){float f=float(i);float y=p.y-h*(.16+.21*f);float w=h*(.36-.075*f);float c=max((r+.018*sin(a*9.+f*2.)-w*(1.-y/(h*.36)))*.72,-y);d=min(d,c);}return d;}
vec2 map(vec3 p){p=shake(p);
 float r=length(p.xz);vec2 d=vec2(max(abs(p.y+1.12)-.27,r-.86+.16*(p.y+1.12))-.03,1.);d=pick(d,vec2(tor(p-vec3(0,-.83,0),.80,.055),2.));d=pick(d,vec2(tor(p-vec3(0,-1.35,0),.90,.045),2.));
 vec3 q=p-G;q.xz=rot(.35-M.x*.7+.14*sin(T*2.*PI/6.))*q.xz;float in1=length(q)-GR+.05;
 float sn=q.y+.53+.16*smoothstep(.1,1.,p.z)+.05*sin(q.x*4.+1.)*sin(q.z*3.7)-.10*exp(-dot(q.xz,q.xz)*3.);vec2 s=vec2(sn*.8,3.);
 vec3 h=q-vec3(-.20,-.24,.10);h.xz=rot(-.35)*h.xz;float w=box(h,vec3(.27,.20,.22),.01);s=pick(s,vec2(w,4.));
 float rf=max(dot(vec2(abs(h.x),h.y-.36),normalize(vec2(1.,1.))),abs(h.z)-.29);rf=max(rf,-(dot(vec2(abs(h.x),h.y-.36),normalize(vec2(1.)))+.09));s=pick(s,vec2(rf-.022,3.));
 s=pick(s,vec2(box(h-vec3(.14,.30,-.04),vec3(.045,.16,.045),.01),5.));
 s=pick(s,vec2(tree(q-vec3(.38,-.40,-.10),.92)*.8,6.));s=pick(s,vec2(tree(q-vec3(.12,-.38,-.50),.70)*.8,6.));s=pick(s,vec2(tree(q-vec3(-.62,-.42,-.28),.62)*.8,6.));
 s.x=max(s.x,in1);return pick(d,s);}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){p=shake(p);vec3 q=p-G;q.xz=rot(.35-M.x*.7+.14*sin(T*2.*PI/6.))*q.xz;vec3 h=q-vec3(-.20,-.24,.10);h.xz=rot(-.35)*h.xz;
 vec3 warm=vec3(1.,.62,.24);float lit=exp(-length(h-vec3(0,-.10,.40))*4.2);
 if(id<1.5){float g=fbm(vec3(atan(p.x,p.z)*1.2,p.y*16.,length(p.xz)*2.));s.c=mix(vec3(.12,.035,.015),vec3(.30,.10,.045),g);s.rough=.35;s.coat=.8;}
 else if(id<2.5){s.c=vec3(1.,.60,.20);s.metal=1.;s.rough=.24;}
 else if(id<3.5){s.c=vec3(.88,.92,.98);s.rough=.9;s.sss=.8;float gl=step(-.02,length(q)-GR+.05);n=normalize(n+.22*(vec3(noise(q*40.),noise(q*40.+9.),noise(q*40.+21.))-.5));s.glow=vec3(.16,.20,.27)*gl+warm*lit*.75+vec3(1.)*step(.985,hash(floor(q.xz*90.)))*.4;}
 else if(id<4.5){float lg=.5+.5*sin(h.y*95.);s.c=vec3(.26,.10,.045)*(.55+.6*lg);s.rough=.8;n=normalize(n+vec3(0,.35*cos(h.y*95.),0));
  vec2 wi=abs(vec2(abs(h.x)-.155,h.y+.02))-vec2(.052,.062);float wn=step(max(wi.x,wi.y),0.)*step(.1,h.z);wn*=1.-step(min(abs(abs(h.x)-.155),abs(h.y+.02)),.008);vec2 dr=abs(vec2(h.x,h.y+.085))-vec2(.055,.115);float door=step(max(dr.x,dr.y),0.)*step(.1,h.z);
  s.c=mix(s.c,vec3(.42,.02,.02),door);s.glow=warm*wn*(4.+.5*sin(T*2.*PI/6.*9.)*sin(T*2.*PI/6.*5.));}
 else if(id<5.5){s.c=vec3(.30,.10,.08);s.rough=.9;}
 else{float sw=smoothstep(.25,.75,n.y+.45*(noise(q*22.)-.5));s.c=mix(vec3(.015,.10,.06),vec3(.90,.94,1.),sw);s.rough=.85;s.sss=.3;n=normalize(n+.5*(vec3(noise(q*34.),noise(q*34.+9.),noise(q*34.+21.))-.5));s.glow=warm*lit*.35;
  vec3 c=floor(q*13.);float b=step(.90,hash3(c+3.));vec3 f=fract(q*13.)-.5;vec3 hue=.5+.5*cos(6.283*(hash3(c)+vec3(0.,.33,.67)));s.glow+=mix(hue,warm,.45)*b*exp(-dot(f,f)*26.)*2.6*(.55+.45*sin(T*2.*PI/3.*floor(1.+3.*hash3(c+9.))+hash3(c)*20.));}}`)
 .replace('a+=shoot(ro,rd,FLOOR,ZOOM*2./m);', `
  vec3 c0=shake(ro)-G,d0=normalize(shake(ro+rd)-shake(ro));float b=dot(c0,d0),h=b*b-dot(c0,c0)+GR*GR;vec4 k;
  if(h>0.){float t1=-b-sqrt(h),t2=-b+sqrt(h);vec3 n=(c0+d0*t1)/GR;vec3 ri=normalize(mix(rd,refract(rd,n,1./1.12),smoothstep(0.,.8,1.-n.z)*.22));
   k=shoot(ro+rd*max(0.,t1-3.)*step(3.,t1),t1>0.?ri:rd,FLOOR,ZOOM*2./m);vec3 pi2=(c0+d0*t1)/GR;float base=step(-.93,pi2.y);
   vec3 air=mix(vec3(.10,.17,.32),vec3(.30,.42,.62),sat(.5-.5*n.y));float thick=sat(sqrt(h)/GR);if(k.a<.99)k=vec4(mix(k.rgb,tone(air*.55),base*.86*sat(thick*3.)),max(k.a,base*.86*sat(thick*3.)));else k.rgb=mix(k.rgb,tone(air*.55),.10*base);
   float fl=0.;for(int i=Z;i<9;i++){float f=float(i)/8.;vec3 q=c0+d0*mix(t1,t2,.08+f*.84);if(length(q)>GR*.97||q.y<-.50)continue;float st=storm();vec2 w=q.xy*mix(9.,6.5,f)+f*31.;w.y+=T*(1.2+f*.8)*2.*PI/6.*2.;w.x+=sin(T*2.*PI/3.+f*9.+w.y*.5)*.35*(1.+st);w+=vec2(sin(P.y*7.+f*20.),cos(P.y*6.+f*9.))*2.2*exp(-P.y*.8);vec2 id=floor(w),o=fract(w)-.5;float e=hash(id+f*7.);o-=(vec2(hash(id+1.7),hash(id+5.1))-.5)*.6;float z=.07+.09*hash(id+3.3);fl+=smoothstep(z,z*.35,length(o))*step(1.-.42*st,e+.0)*mix(1.,.55,f);}
   k.rgb=mix(k.rgb,vec3(.97,.985,1.),sat(fl)*.95);k.a=max(k.a,sat(fl));
   float fr=pow(1.-sat(n.z),4.);vec3 r=reflect(rd,n);vec3 e=env(r,.02);float refl=(.035+.55*fr)*base;k.rgb=k.rgb+tone(e)*refl*(1.-k.rgb*.5);k.a=max(k.a,sat(refl*2.));k.rgb+=base*vec3(.75,.88,1.)*exp(-pow((length(n.xy)-.965)/.022,2.))*.35;
  }else k=shoot(ro,rd,FLOOR,ZOOM*2./m);
  a+=k;`) },
];
