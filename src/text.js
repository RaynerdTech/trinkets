const { HEAD, STUDIO } = require('./kit');
module.exports = [
{ id: 'balloon', name: 'Foil balloon text', group: 'Text and scenes', bg: '#e3e0ea', wide: true, big: true, text: true, about: 'Change data-text to blow up any word you like.', loop: 4,
html: '<div class="tk-balloon" data-text="YAY!" role="img" aria-label="YAY!"></div>',
css: `.tk-balloon{position:relative;width:480px;max-width:100%;aspect-ratio:8/4;cursor:pointer}`,
optsCode: `{ setup: function (g, u) { textMap(g, u, el, '900 SIZE "Arial Rounded MT Bold","Nunito","Arial Black",system-ui,sans-serif', 5); } }`,
frag: HEAD + `#define AA 1
uniform sampler2D X;` + STUDIO + `
vec2 uv(vec2 u){float w=T*2.*PI/4.;float col=floor(u.x*3.);u.y-=.020*sin(w+u.x*5.);u=rot(.022*sin(w+.5)-M.x*.03)*u;float k=1.+.05*exp(-P.y*3.)*sin(P.y*20.)-.04*P.x;u/=k;return vec2(u.x,u.y*1024./384.*.5)+.5;}
float hi(vec2 t){return texture(X,t).r;}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.x;u*=1.02;vec2 v=u;v.y=u.y*2.;vec2 t=uv(vec2(u.x,u.y*2.*.5*2.));vec4 h=texture(X,t);float d=h.g;float a=smoothstep(-.012,.012,d);
 vec2 e=vec2(1.6/1024.,1.6/384.);vec2 g=vec2(hi(t-vec2(e.x,0))-hi(t+vec2(e.x,0)),hi(t-vec2(0,e.y))-hi(t+vec2(0,e.y)));
 float seam=exp(-max(d,0.)*13.);float cr=noise(vec3(t*vec2(120.,46.),2.))*.6+noise(vec3(t*vec2(260.,98.),5.))*.4-.5;vec2 cg=vec2(noise(vec3(t*vec2(150.,56.)+vec2(.4,0),2.))-noise(vec3(t*vec2(150.,56.)-vec2(.4,0),2.)),noise(vec3(t*vec2(150.,56.)+vec2(0,.4),2.))-noise(vec3(t*vec2(150.,56.)-vec2(0,.4),2.)));
 vec3 n=normalize(vec3(g*11.+cg*seam*1.5,.34+.62*h.r));n=normalize(n+vec3(M.xy*.10,0.));vec3 r=reflect(vec3(0,0,-1),n);vec3 c=env(r,.045);c=c*(c*.52+.24);
 vec3 tint=mix(vec3(.96,.10,.42),vec3(.98,.36,.62),sat(n.y*.5+.5));vec3 col=c*tint*2.1+c*pow(1.-n.z,4.)*.6+tint*tint*.16;col+=pow(sat(dot(n,normalize(vec3(-.35,.7,.8)))),90.)*1.6;
 float sweep=exp(-pow((u.x+u.y*.5-(fract(T/4.)*2.4-1.2))*9.,2.));col+=vec3(1.,.75,.88)*sweep*.35*h.r;col*=.55+.45*smoothstep(0.,.10,d);
 vec4 sh=texture(X,t+vec2(-.008,.075));float s=.26*smoothstep(-.42,.10,sh.g);O=vec4(tone(col)*a,a+s*(1.-a)*smoothstep(.5,.44,abs(u.x)));}` },

{ id: 'neon', still: 0.9, name: 'Neon sign', group: 'Text and scenes', bg: '#12141b', dark: true, wide: true, big: true, text: true, about: 'Glass tubes on a real brick wall, with one letter that always flickers.', loop: 4,
html: '<div class="tk-neon" data-text="OPEN" role="img" aria-label="OPEN"></div>',
css: `.tk-neon{position:relative;width:480px;max-width:100%;aspect-ratio:8/4;border-radius:18px;overflow:hidden;cursor:pointer}`,
optsCode: `{ setup: function (g, u) { textMap(g, u, el, '800 SIZE "Arial Rounded MT Bold","Nunito",system-ui,sans-serif', 4); } }`,
frag: HEAD + `#define AA 1
uniform sampler2D X;
float dist(vec2 u){return texture(X,u*vec2(1.,2.6667)*1.22+.5).g;}
float power(float x){float t=mod(T,4.);float on=1.-.05*sin(T*2.*PI*15.);float bad=step(.0,x)*step(x,.17);float f=1.;f-=.85*step(.5,hash(vec2(floor(t*22.),3.)))*smoothstep(.0,.05,t-1.2)*smoothstep(1.75,1.7,t);f-=.75*step(2.9,t)*step(t,2.98);f*=mix(1.,step(.35,hash(vec2(floor(P.y*24.),7.))),step(P.y,.6));return on*mix(1.,f,bad);}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.x;vec2 par=M.xy*.006;vec2 w=u*vec2(13.,34.);float row=floor(w.y);w.x+=.5*mod(row,2.);vec2 id=vec2(floor(w.x),row),f=fract(w);
 vec2 q=abs(f-.5);float n1=fbm(vec3(u*46.,1.)),n2=noise(vec3(u*170.,3.));vec2 ed=smoothstep(vec2(.5),vec2(.445,.36),q+.05*(n1-.5));float br=ed.x*ed.y;float hb=hash(id);
 vec3 al=mix(vec3(.11,.105,.115),mix(vec3(.20,.080,.062),vec3(.29,.13,.10),hb)*(.65+.7*n1),br);al*=.72+.5*n2;
 vec2 nx=vec2(q.x>.42?sign(f.x-.5)*(q.x-.42)*9.:0.,q.y>.34?sign(f.y-.5)*(q.y-.34)*5.:0.);vec3 n=normalize(vec3(nx+(vec2(noise(vec3(u*110.+vec2(.4,0),1.)),noise(vec3(u*110.+vec2(0,.4),5.)))-.5)*.9,1.));
 float pw=power(u.x);float dd=dist(u);float o=abs(dd+.075);vec3 C1=vec3(1.,.10,.36),C2=vec3(.10,.72,1.);
 float gl=0.;vec2 gd=vec2(0.);for(int i=Z;i<26;i++){float k=float(i);float a=k*2.39996,r=.012+.018*k*.42;vec2 s=vec2(cos(a),sin(a))*r;vec2 c=u+s;float g=smoothstep(.10,.0,abs(dist(c)+.075))*power(c.x)/(1.+r*r*260.);gl+=g;gd+=normalize(s)*g;}gl/=5.2;gd/=5.2;
 float lit=gl*sat(.55+dot(n.xy,normalize(gd+1e-4))*1.2);vec2 bx=abs(u)-vec2(.455,.195);float bd=length(max(bx,0.))+min(max(bx.x,bx.y),0.)-.02;float bo=abs(bd);float bl=exp(-bo*17.)*.75;
 vec3 col=al*(vec3(.030,.034,.05)+C1*lit*2.3+C2*bl*1.1+C1*.05*pw);
 float sh=smoothstep(.05,.0,abs(dist(u+vec2(-.006,.012)+par)+.075)-.012);col*=1.-.45*sh;
 vec2 tu=u+par;float d1=abs(dist(tu)+.075);float pt=power(tu.x);float core=smoothstep(.034,.008,d1),tube=smoothstep(.055,.042,d1);vec3 tc=mix(vec3(.20,.10,.13),C1*2.2+.35,pt);tc=mix(tc,vec3(4.,2.7,3.1),core*pt);tc+=smoothstep(.012,.0,abs(d1-.030))*.12;col=mix(col,tc,tube);col+=C1*exp(-d1*15.)*pt*.62;
 vec2 b2=abs(tu)-vec2(.455,.195);float d2=abs(length(max(b2,0.))+min(max(b2.x,b2.y),0.)-.02);col=mix(col,C2*1.8+vec3(.6,.8,.9)*smoothstep(.0045,.0,d2)*3.,smoothstep(.0062,.0048,d2));col+=C2*exp(-d2*52.)*.55;
 col*=1.-.5*dot(u,u)*2.2;O=vec4(tone(col*1.1),1.);}` },

{ id: 'rain', name: 'Rain on the window', group: 'Text and scenes', bg: '#0f1620', dark: true, wide: true, big: true, about: 'Wipe the fog with your pointer to see the city behind it.', loop: 6, fade: true,
html: '<div class="tk-rain" role="img" aria-label="Rain running down a foggy window at night"></div>',
css: `.tk-rain{position:relative;width:480px;max-width:100%;aspect-ratio:8/4;border-radius:18px;overflow:hidden;cursor:pointer}`,
opts: { ease: 9 },
frag: HEAD + `#define AA 1
vec3 city(vec2 u,float blur){vec3 c=mix(vec3(.008,.014,.034),vec3(.05,.035,.07),smoothstep(.55,-.35,u.y));c+=vec3(.55,.22,.08)*exp(-pow((u.y+.23)*7.,2.))*.35;
 for(int L=Z;L<3;L++){float l=float(L);float sc=mix(5.,11.,l/2.);vec2 p=u*sc+vec2(l*7.3,l*3.1);vec2 id=floor(p),f=fract(p)-.5;for(int k=Z;k<9;k++){vec2 o=vec2(float(k%3)-1.,float(k/3)-1.);vec2 g=id+o;float h=hash(g+l*17.);float y=(g.y+.5)/sc-l*3.1/sc;float ok=step(.44,h)*smoothstep(.20,-.02,y)*smoothstep(-.5,-.22,y);if(ok<=0.)continue;
   vec2 q=f-o-(vec2(hash(g+3.),hash(g+8.))-.5)*.8;float r=(.12+.20*hash(g+5.))*mix(.55,1.55,blur);float d=length(q);float b=smoothstep(r,r*mix(.4,.86,blur),d)*(.62+.38*smoothstep(r*.55,r,d));vec3 k3=.5+.5*cos(6.283*(hash(g+11.)*.9+vec3(.0,.30,.62)));k3=mix(k3,vec3(1.,.62,.26),.6);float tw=.8+.2*sin(T*2.*PI/6.*floor(1.+h*5.)+h*50.);c+=k3*b*ok*tw*mix(1.5,.62,blur)*mix(1.,.6,l/2.);}}
 float car=0.;for(int i=Z;i<5;i++){float f=float(i);float dir=mod(f,2.)<.5?1.:-1.;float x=mod(T/6.*(1.+mod(f,2.))+f*.37,1.)*1.6-.8;vec2 q=u-vec2(x*dir,-.215-.02*f*.4);float d=length(q);c+=(dir>0.?vec3(1.,.86,.62):vec3(1.,.08,.05))*smoothstep(.030*mix(.6,1.6,blur),.010,d)*.9;}
 return c;}
vec3 drops(vec2 u,float t,float sc,float seed){vec2 a=vec2(6.,1.);vec2 q=u*sc;q.y+=t*.72;vec2 gr=a*2.;vec2 id=floor(q*gr);float sh=hash(vec2(id.x,seed));q.y+=sh;id=floor(q*gr);vec3 n=vec3(hash(id+seed),hash(id+seed+4.),hash(id+seed+9.));vec2 s=fract(q*gr)-vec2(.5,0.);float x=n.x-.5;float y=u.y*sc*22.;float wi=sin(y+sin(y));x+=wi*(.5-abs(x))*(n.z-.5);x*=.7;float ti=fract(t+n.z);y=(smoothstep(0.,.85,ti)*smoothstep(1.,.85,ti)-.5)*.9+.5;vec2 p=vec2(x,y);float d=length((s-p)*a.yx);float m=smoothstep(.40,.0,d);float r=sqrt(smoothstep(1.,y,s.y));float cd=abs(s.x-x);float tr=smoothstep(.23*r,.15*r*r,cd);float tf=smoothstep(-.02,.02,s.y-y);tr*=tf*r*r;y=u.y*sc;float t2=smoothstep(.2*r,.0,cd);float dr=max(0.,(sin(y*(1.-y)*120.)-s.y))*t2*tf*n.z;y=fract(y*10.)+(s.y-.5);float dd=length(s-vec2(x,y));dr=smoothstep(.3,0.,dd);m+=dr*r*tf;return vec3(m,tr,0.);}
float fixedDrops(vec2 u,float t){u*=38.;vec2 id=floor(u);u=fract(u)-.5;vec3 n=vec3(hash(id),hash(id+4.),hash(id+9.));vec2 p=(n.xy-.5)*.7;float f=fract(t+n.z);return smoothstep(.3,0.,length(u-p))*fract(n.z*10.)*smoothstep(0.,.025,f)*smoothstep(1.,.025,f);}
vec2 water(vec2 u){float t=T/6.*2.;float s=fixedDrops(u,t*.5);vec3 a=drops(u,t,1.15,1.),b=drops(u*1.75+3.,t,1.15,7.);float c=s+a.x+b.x;return vec2(smoothstep(.3,1.,c),max(a.y,b.y));}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.x;vec2 w=water(u*1.25);vec2 e=vec2(.0012,0.);vec2 n=vec2(water((u+e.xy)*1.25).x-w.x,water((u+e.yx)*1.25).x-w.x);
 vec2 m=M.xy*vec2(.5,.25);float wipe=M.z*smoothstep(.17,.07,length((u-m)*vec2(1.,1.15))+.02*(fbm(vec3(u*16.,1.))-.5));float clear=max(sat(w.y*.95+w.x*1.6),wipe);
 vec3 sharp=city(u-n*.95,.12),soft=city(u-n*.95,1.);float fg=1.-clear;vec3 fog=vec3(.060,.082,.118)*(.78+.45*fbm(vec3(u*7.,2.)));vec3 c=mix(sharp,soft*.42+fog*.72,fg);
 c+=smoothstep(.02,.16,dot(n,normalize(vec2(-.5,.8))))*.16*w.x;c-=smoothstep(.02,.16,-dot(n,normalize(vec2(-.5,.8))))*.12*w.x;float ln=mod(T,6.);float fl=exp(-max(ln-3.1,0.)*9.)*step(3.1,ln)+.7*exp(-max(ln-3.35,0.)*7.)*step(3.35,ln);c+=vec3(.42,.52,.72)*fl*.38*smoothstep(-.4,.4,u.y+.1);c*=1.-1.1*dot(u,u);O=vec4(tone(c*1.35),1.);}` },
];
