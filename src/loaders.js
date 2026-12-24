const { stage, HEAD } = require('./kit');
module.exports = [
{ id: 'blackhole', name: 'Event horizon', group: 'Loaders', bg: '#05070d', dark: true, about: 'Light genuinely bends around it. Makes waiting feel important.', loop: 6,
frag: HEAD + `#define AA 1
void main(){vec2 u=(gl_FragCoord.xy-.5*R)*2./min(R.x,R.y);vec3 ro=vec3(0,0,-13.),rd=normalize(vec3(u*.74,1.));float tl=-.155-M.y*.22,ro2=.34+M.x*.35;
 ro.yz=rot(tl)*ro.yz;rd.yz=rot(tl)*rd.yz;mat2 rl=rot(ro2);u=rl*u;rd=normalize(vec3(u*.74,1.));rd.yz=rot(tl)*rd.yz;
 vec3 p=ro,v=rd;vec3 hv=cross(p,v);float h2=dot(hv,hv);vec3 col=vec3(0.);float tr=1.;float min1=99.;p+=v*(7.5+.9*hash(gl_FragCoord.xy)*.1);
 for(int i=Z;i<170;i++){float r2=dot(p,p),r=sqrt(r2);min1=min(min1,r);if(r<1.){tr*=0.;break;}if(r>14.&&dot(p,v)>0.)break;float dt=clamp(r*.075,.035,.55);vec3 a=-1.5*h2*p/(r2*r2*r);v+=a*dt;vec3 q=p+v*dt;
  if(p.y*q.y<0.){float f=p.y/(p.y-q.y);vec3 c=mix(p,q,f);float d=length(c.xz);if(d>2.5&&d<8.2){float an=atan(c.z,c.x);float w=2.*PI/6.;float sp=5.2/pow(d,1.05);float x=d*1.65;
    float t1=fract(T/6.),t2=fract(T/6.+.5);float n1=fbm(vec3(cos(an-t1*6.*sp)*d*1.1,x*2.2,sin(an-t1*6.*sp)*d*1.1)),n2=fbm(vec3(cos(an-t2*6.*sp)*d*1.1+9.,x*2.2,sin(an-t2*6.*sp)*d*1.1));float n=mix(n1,n2,abs(t1*2.-1.));
    float dens=smoothstep(2.5,3.1,d)*smoothstep(8.2,4.2,d);dens*=.18+1.75*pow(n,1.7);dens*=1.+.35*sin(d*9.);vec3 vel=normalize(vec3(-c.z,0,c.x));float be=1./(1.+.52*dot(vel,normalize(v)));be=pow(be,3.);
    float te=sat((d-2.6)/5.);vec3 k=mix(vec3(1.,.93,.82),vec3(1.,.52,.16),smoothstep(0.,.35,te));k=mix(k,vec3(.75,.13,.03),smoothstep(.3,1.,te));k=mix(k,vec3(.75,.88,1.),sat(be-1.5)*.45);col+=tr*k*dens*be*2.1;tr*=1.-sat(dens*.75);}}
  p=q;if(tr<.02)break;}
 float ring=exp(-pow((min1-1.52)*9.,2.));col+=vec3(1.,.78,.5)*ring*.35*tr;
 if(min1>1.05){vec3 s=normalize(v)*46.;vec3 id=floor(s);vec3 f=fract(s)-.5;float h=hash3(id);col+=tr*step(.985,h)*exp(-dot(f,f)*38.)*vec3(.8,.9,1.)*1.3*smoothstep(1.,.75,length(u));}
 float lo=exp(-length(u)*3.4)*.05*smoothstep(1.,.5,length(u));col+=vec3(1.,.42,.12)*lo;vec3 c=tone(col*1.15);float hole=step(min1,1.0);float al=sat(max(max(c.r,max(c.g,c.b))*1.25,hole*smoothstep(1.,.9,length(u))));al*=smoothstep(1.,.86,length(u));c*=smoothstep(1.,.86,length(u));O=vec4(c,al);}` },

{ id: 'droplets', name: 'Quicksilver', group: 'Loaders', bg: '#cfd6de', about: 'Drops of mercury that merge and split. Your pointer pulls them.', loop: 4,
frag: stage({ zoom: '.27', floor: '-1.32', steps: 60, step: '.85', tilt: '.10' }, `
vec2 map(vec3 p){float w=T*2.*PI/4.;p.xy-=M.xy*vec2(.16,.12);float d=9.;for(int i=Z;i<6;i++){float f=float(i);float a=f*PI/3.+w;float r=.70+.26*sin(w*2.+f*PI*2./3.);vec3 c=vec3(cos(a)*r,sin(a)*r,.24*sin(w*2.+f*2.1));float s=.265+.075*sin(w*3.+f*1.05);d=smin(d,length(p-c)-s,.42);}
 d=smin(d,length(p-vec3(M.xy*.55,.1))-.30*M.z,.45);d+=.012*sin(p.x*7.+w*2.)*sin(p.y*6.-w)*sin(p.z*7.+w);return vec2(d,1.);}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){s.c=vec3(.86,.90,.96);s.metal=1.;s.rough=.02;float f=1.-sat(n.z);s.c*=mix(vec3(1.),.72+.5*cos(6.283*(f*1.1+vec3(.0,.12,.26))+.6),.55);}`) },

{ id: 'silk', name: 'Silk ring', group: 'Loaders', bg: '#e2e6ee', about: 'An iridescent ribbon that never stops twisting.', loop: 6,
frag: stage({ zoom: '.262', floor: '-1.36', steps: 80, step: '.62', tilt: '.38' }, `
vec3 turn(vec3 p){p.xz=rot(-M.x*.5)*p.xz;p.yz=rot(.55+M.y*.3)*p.yz;return p;}
vec4 rib(vec3 p){p=turn(p);float a=atan(p.z,p.x),w=T*2.*PI/6.;float r=length(p.xz)-.98;vec2 q=vec2(r-.08*sin(a*3.+w*2.),p.y-.12*sin(a*2.-w));float tw=a*1.5+w+.45*sin(a*2.+w*2.);q=rot(tw)*q;return vec4(q,a,tw);}
vec2 map(vec3 p){vec4 q=rib(p);float fold=.055*sin(q.y*11.+q.z*3.)*smoothstep(.0,.35,abs(q.y));float d=length(max(abs(vec2(q.x+fold,q.y))-vec2(.004,.40),0.))-.020;return vec2(d,1.);}
void dress(float id,vec3 p,inout vec3 n,inout Skin s){vec4 q=rib(p);float nv=abs(n.z);float h=q.y*.55+q.z*.32+nv*.75+.1;vec3 c=.5+.5*cos(6.283*(h+vec3(.0,.33,.62)));c=mix(c,vec3(.98,.30,.62),.28);s.c=c*c*.85+.03;s.metal=.55;s.rough=.24;s.sss=.6;s.coat=.8;float th=sin(q.z*260.)*.5+.5;n=normalize(n+.035*th*vec3(n.y,-n.x,0.));s.glow=c*pow(1.-nv,2.5)*.22;}`) },
];
