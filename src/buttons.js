const { HEAD, STUDIO } = require('./kit');
const pill = `float pill(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}\n`;
module.exports = [
{ id: 'mercury', name: 'Mercury button', group: 'Buttons', bg: '#d4d9e0', wide: true, about: 'A ring of liquid metal that swells toward your pointer.', loop: 4, act: 'orbit', opts: { pad: 28, under: true },
html: '<button class="tk-mercury" type="button"><span>Get started</span></button>',
css: `.tk-mercury{position:relative;border:0;background:none;padding:0 44px;height:80px;min-width:240px;border-radius:40px;font:600 21px/1 system-ui,sans-serif;color:#f4f7fb;cursor:pointer;-webkit-tap-highlight-color:transparent}
.tk-mercury span{position:relative;display:inline-block;transition:transform .2s}
.tk-mercury:active span{transform:scale(.96)}
.tk-mercury:focus-visible{outline:3px solid #2f6bff;outline-offset:6px}`,
frag: HEAD + `#define AA 1
` + pill + `
float metal(vec2 q,float k){float t=T*2.*PI/4.;vec2 w=q+.35*vec2(sin(q.y*2.1+t),cos(q.x*1.7-t));w+=.22*vec2(sin(w.y*3.7-t*2.),cos(w.x*3.1+t));float v=w.x*1.05+w.y*.75+k;v=.5+.5*sin(v*3.4+1.2*sin(w.y*2.3+t));
 return mix(.03,1.25,smoothstep(.36,.62,v))*mix(1.,.55,smoothstep(.80,.98,v))+.9*smoothstep(.93,1.,v);}
void main(){vec2 p=gl_FragCoord.xy-.5*R;float px=B.w;float s=1.+P.x*.035;p*=s;vec2 b=B.xy;float r=b.y;vec2 m=M.xy*b;float near=exp(-dot(p-m,p-m)/(b.y*b.y*2.4))*M.z;
 float swell=near*7.*px*(1.-.5*P.x)+3.*px*exp(-P.y*3.)*sin(P.y*22.);float d=pill(p,b,r)-swell;float w=9.5*px+near*9.*px;
 float t=sat(-d/w);float ring=1.-smoothstep(w-1.2*px,w+.6*px,-d);float bulge=sin(t*PI);vec2 e=vec2(1.,0.)*px;vec2 g=vec2(pill(p+e.xy,b,r)-pill(p-e.xy,b,r),pill(p+e.yx,b,r)-pill(p-e.yx,b,r));g=normalize(g+1e-5);
 vec2 q=p/b.y*.50+g*(t-.5)*1.25;float wob=.15*noise(vec3(p/b.y*2.,T*.0));vec3 c=vec3(metal(q,wob-.05),metal(q,wob),metal(q,wob+.06));c*=mix(.50,1.12,bulge);c+=pow(sat(dot(g,normalize(vec2(-.4,1.)))),3.)*.55*bulge;c=pow(sat(c),vec3(.86));
 vec3 in1=mix(vec3(.045,.05,.062),vec3(.12,.13,.155),smoothstep(-b.y,b.y,p.y));in1*=1.-.65*exp(-max(-d-w,0.)/(7.*px));in1+=vec3(.55,.68,.95)*near*.16;in1+=.10*smoothstep(1.5*px,0.,abs(-d-w-1.5*px))*step(p.y,0.);
 c=mix(in1,c,ring);float a=smoothstep(.7*px,-.7*px,d);float ds=pill(p+vec2(0,9.*px),b*vec2(.97,.9),r*.9);float sh=.38*exp(-pow(max(ds,0.)/(11.*px),1.3))*(1.-.4*P.x);O=vec4(c*a,a+sh*(1.-a));}` },

{ id: 'jelly', still: 0.02, name: 'Jelly button', group: 'Buttons', bg: '#dfe9ec', wide: true, about: 'Dents where you press it and wobbles when you let go.', loop: 3, act: [[300, 'move', -0.35, 0.1], [600, 'press'], [1000, 'release'], [1900, 'leave']], opts: { pad: 46, under: true, ease: 12 },
html: '<button class="tk-jelly" type="button"><span>Squeeze me</span></button>',
css: `.tk-jelly{--jelly:#12b981;position:relative;border:0;background:none;padding:0 48px;height:80px;min-width:240px;border-radius:40px;font:700 22px/1 system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,60,40,.55);cursor:pointer;-webkit-tap-highlight-color:transparent}
.tk-jelly span{position:relative;display:inline-block;transition:transform .35s cubic-bezier(.3,2.4,.5,.8)}
.tk-jelly:active span{transform:translateY(3px) scale(.95,.9)}
.tk-jelly:focus-visible{outline:3px solid #0b5cff;outline-offset:8px}`,
optsCode: `{ pad: 46, under: true, ease: 12, setup: function (g, u) { const c = document.createElement('canvas').getContext('2d'); c.fillStyle = getComputedStyle(el).getPropertyValue('--jelly') || '#12b981'; c.fillRect(0, 0, 1, 1); const d = c.getImageData(0, 0, 1, 1).data; g.uniform3f(u.C, d[0] / 255, d[1] / 255, d[2] / 255); } }`,
frag: HEAD + `#define AA 1
uniform vec3 C;` + pill + STUDIO + `
float wob(){return exp(-P.y*3.2)*sin(P.y*21.)*step(P.y,6.);}
float shape(vec2 p){vec2 b=B.xy;float k=wob()*.5-P.x;p/=vec2(1.-.045*k,1.+.115*k);float idle=.012*sin(T*2.*PI/3.+p.x/b.y);p.y/=1.+idle;float rip=2.2*B.w*wob()*sin(p.x/b.y*3.-P.y*16.);return pill(p,b,b.y)-rip;}
float high(vec2 p){float d=shape(p);float r=B.y;float t=sat(-d/r);float h=sqrt(max(1.-(1.-t)*(1.-t),0.));vec2 q=(p-M.xy*B.xy)/r;h-=P.x*.62*exp(-dot(q,q)*2.6)*smoothstep(0.,.3,t);h+=.10*wob()*sin(length(q)*7.-P.y*18.)*exp(-length(q)*.7);h-=M.z*.10*(1.-P.x)*exp(-dot(q,q)*3.5);return h*r*.82;}
void main(){vec2 p=gl_FragCoord.xy-.5*R;float px=B.w,r=B.y;float d=shape(p);vec2 e=vec2(1.4*px,0.);float h=high(p);vec3 n=normalize(vec3(high(p-e.xy)-high(p+e.xy),high(p-e.yx)-high(p+e.yx),2.*e.x));
 vec3 base=pow(C,vec3(2.2));float t=sat(-d/r),y=p.y/r;vec3 deep=base*base*1.1+base*.10;
 float through=smoothstep(.75,-1.,y+n.y*.35);vec3 c=mix(deep*1.5,base*1.55+.10,through*.85);c+=base*pow(1.-n.z,2.)*.55;
 vec2 rf=p/r*1.6+n.xy*1.2;float ca=0.;for(int i=Z;i<3;i++){float f=float(i);ca+=pow(sat(1.-abs(sin(rf.x*(1.7+f*.6)+sin(rf.y*2.+T*2.*PI/3.+f)*1.2+f*2.))),6.);}c+=base*ca*.30*through;
 for(int i=Z;i<9;i++){float f=float(i);vec2 b0=vec2((hash(vec2(f,1.))-.5)*2.*(B.x/r-.6),(hash(vec2(f,2.))-.5)*1.1);b0.y+=.05*sin(T*2.*PI/3.+f*2.);float z=.035+.055*hash(vec2(f,3.));vec2 q=(p/r+n.xy*.12)-b0;float l=length(q)/z;c+=base*smoothstep(1.,.86,l)*smoothstep(.55,.95,l)*.55+smoothstep(.35,.0,length(q/z-vec2(-.35,.4)))*.35*smoothstep(1.,.8,l);}
 vec3 rr=reflect(vec3(0,0,-1),n);float fr=.035+.85*pow(1.-n.z,4.);c+=env(rr,.02)*fr*.85;vec3 H=normalize(vec3(-.35,.75,.75)+vec3(0,0,1));c+=pow(sat(dot(n,H)),260.)*2.2+pow(sat(dot(n,H)),30.)*.10;
 vec2 w=vec2(p.x,p.y-r*.52)/vec2(B.x-r*.55,r*.15);float strip=smoothstep(1.,.35,length(vec2(max(abs(w.x)-.8,0.)*4.,w.y+.25*w.x*w.x*.0)));c+=strip*.30*smoothstep(-.1,.6,n.y+.2);
 float a=smoothstep(.8*px,-.8*px,d);vec3 col=tone(c);
 vec2 sp=p+vec2(0,(13.-6.*P.x)*px);float ds=shape(sp*vec2(1.02,1.05));float sh=exp(-pow(max(ds+3.*px,0.)/(12.*px),1.2));float foc=exp(-dot(vec2(p.x/B.x,(p.y+r*1.12)/(r*.22)),vec2(p.x/B.x,(p.y+r*1.12)/(r*.22)))*1.5);vec3 sc=mix(vec3(.02,.05,.06),pow(base,vec3(.45)),.55+.4*foc);float sa=sh*(.36+.25*foc);
 O=vec4(col*a+sc*sa*(1.-a),a+sa*(1.-a));}` },

{ id: 'dust', still: 0.03, name: 'Delete to dust', group: 'Buttons', bg: '#e4dde0', wide: true, about: 'Click it and the button blows away grain by grain, then comes back.', loop: 4, act: [[500, 'click']],
html: '<button class="tk-dust" type="button">Delete forever</button>',
css: `.tk-dust{position:relative;border:0;height:64px;padding:0 36px;min-width:210px;border-radius:14px;background:#d3202f;color:#fff;font:700 19px/1 system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s}
.tk-dust:hover{background:#bd1826}
.tk-dust:active{transform:scale(.97)}
.tk-dust:focus-visible{outline:3px solid #1b49d6;outline-offset:4px}
.tk-dust.gone{background:none;color:transparent;pointer-events:none}
.tk-dust canvas{position:absolute;pointer-events:none}`,
mount: `function mount(el) {
  // call el.addEventListener('dusted', ...) to know when it has finished blowing away
  const pad = 130, step = 2;
  let raf = 0;
  function blow() {
    if (raf) return;
    const w = el.offsetWidth, h = el.offsetHeight, s = getComputedStyle(el), d = Math.min(devicePixelRatio || 1, 2);
    const face = document.createElement('canvas'), f = face.getContext('2d', { willReadFrequently: true });
    face.width = w; face.height = h;
    f.fillStyle = s.backgroundColor; f.beginPath(); f.roundRect(0, 0, w, h, parseFloat(s.borderRadius) || 0); f.fill();
    f.fillStyle = s.color; f.font = s.fontWeight + ' ' + s.fontSize + ' ' + s.fontFamily; f.textAlign = 'center'; f.textBaseline = 'middle'; f.fillText(el.textContent.trim(), w / 2, h / 2 + 1);
    const px = f.getImageData(0, 0, w, h).data, grains = [];
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4; if (px[i + 3] < 90) continue;
      const k = 0.72 + Math.random() * 0.42;
      grains.push({ x: x, y: y, c: 'rgb(' + (px[i] * k | 0) + ',' + (px[i + 1] * k | 0) + ',' + (px[i + 2] * k | 0) + ')', at: x / w * 0.85 + Math.random() * 0.28 + Math.sin(y * 0.13 + x * 0.03) * 0.07, a: Math.random(), b: Math.random(), z: Math.random() });
    }
    const c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = (w + pad * 2) * d; c.height = (h + pad * 2) * d;
    c.style.cssText = 'left:' + -pad + 'px;top:' + -pad + 'px;width:' + (w + pad * 2) + 'px;height:' + (h + pad * 2) + 'px';
    el.appendChild(c); el.classList.add('gone');
    const start = performance.now(); let told = false;
    (function frame(now) {
      const t = (now - start) / 1000, back = Math.max(0, t - 2.35) / 0.75;
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w + pad * 2, h + pad * 2);
      for (const p of grains) {
        let l = Math.max(0, t - p.at) / (0.85 + p.b * 0.55), x = p.x, y = p.y, alpha = 1, size = step + 0.35;
        if (back > 0) { const e = Math.min(1, Math.max(0, back * 1.5 - p.a * 0.5)), q = 1 - Math.pow(1 - e, 3); x += (1 - q) * (p.a - 0.5) * 90; y += (1 - q) * (p.b - 0.2) * 70; alpha = e; }
        else if (l > 0) {
          if (l >= 1) continue;
          const q = l * l, swirl = Math.sin(p.y * 0.05 + l * 5 + p.a * 3);
          x += q * (75 + p.a * 60) + swirl * 13 * l; y += -q * (48 + p.b * 62) + Math.cos(p.x * 0.06 + l * 6) * 12 * l + (p.z - 0.5) * 26 * q;
          alpha = 1 - l * l; size = (step + 0.35) * (1 - l * 0.55);
        }
        g.globalAlpha = alpha; g.fillStyle = p.c; g.fillRect(x + pad, y + pad, size, size);
      }
      if (!told && t > 2.1) { told = true; el.dispatchEvent(new CustomEvent('dusted')); }
      if (back < 1) raf = requestAnimationFrame(frame); else { raf = 0; el.classList.remove('gone'); c.remove(); }
    })(start);
  }
  el.addEventListener('click', blow);
  return function () { el.removeEventListener('click', blow); cancelAnimationFrame(raf); };
}` },

{ id: 'keycap', still: 0.95, name: 'Real keycap', group: 'Buttons', bg: '#cdd3dc', wide: true, about: 'Pure CSS, with proper key travel. Press it and light leaks out from under the cap.', loop: 2, act: [[500, 'down'], [900, 'up'], [1200, 'down'], [1400, 'up']],
html: '<button class="tk-keycap" type="button"><span class="cap"><b>Enter</b><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5v8a3 3 0 0 1-3 3H5m5-5-5 5 5 5"/></svg></span></button>',
css: `.tk-keycap{position:relative;width:212px;height:124px;padding:0;border:0;border-radius:22px;background:#1b1f26;box-shadow:inset 0 3px 8px #000,inset 0 -1px 1px rgba(255,255,255,.18),0 1px 0 rgba(255,255,255,.7);cursor:pointer;-webkit-tap-highlight-color:transparent}
.tk-keycap::before{content:"";position:absolute;inset:7px;border-radius:17px;background:conic-gradient(from calc(var(--spin,0turn)),#ff3d6e,#ffb02e,#35e08b,#2ec5ff,#7a5cff,#ff3d6e);filter:blur(7px);opacity:.42;transition:opacity .12s;animation:tk-keycap 4s linear infinite}
@property --spin{syntax:"<angle>";inherits:true;initial-value:0turn}
@keyframes tk-keycap{to{--spin:1turn}}
.tk-keycap .cap{position:absolute;left:11px;right:11px;top:-7px;bottom:13px;border-radius:17px;color:#2b313b;transition:transform .13s cubic-bezier(.3,1.7,.6,1),box-shadow .13s;
background:linear-gradient(#0000 78%,rgba(20,26,40,.34)),linear-gradient(90deg,#c3c9d3,#eef1f5 9%,#e3e7ed 91%,#a9b0bc);box-shadow:inset 0 2px 1px #fff,inset 0 -3px 3px rgba(35,42,58,.45),0 15px 14px -5px rgba(0,0,0,.75),0 5px 0 -1px #8b93a1}
.tk-keycap .cap::before{content:"";position:absolute;left:15px;right:15px;top:5px;bottom:21px;border-radius:13px;background:radial-gradient(120% 150% at 50% 118%,#fff 18%,#eceff4 52%,#d5dae2 88%);box-shadow:inset 0 5px 9px -3px rgba(60,70,92,.42),inset 0 -2px 3px #fff,0 1px 1px #fff,0 0 0 .5px rgba(90,100,120,.35)}
.tk-keycap b,.tk-keycap svg{position:absolute}
.tk-keycap b{left:30px;top:19px;font:650 19px/1 system-ui,sans-serif;letter-spacing:.01em}
.tk-keycap svg{right:29px;bottom:34px}
.tk-keycap:hover::before{opacity:.75}
.tk-keycap:active::before,.tk-keycap.down::before{opacity:1}
.tk-keycap:active .cap,.tk-keycap.down .cap{transform:translateY(11px);transition-duration:.05s;box-shadow:inset 0 2px 1px #fff,inset 0 -3px 3px rgba(35,42,58,.45),0 3px 4px -1px rgba(0,0,0,.8),0 1px 0 -1px #8b93a1}
.tk-keycap:focus-visible{outline:3px solid #1b5cff;outline-offset:5px}
@media (prefers-reduced-motion:reduce){.tk-keycap::before{animation:none}}` },

{ id: 'daynight', still: 0.08, name: 'Day and night switch', group: 'Buttons', bg: '#dce2e8', wide: true, about: 'The sun rolls across the sky and arrives as the moon.', loop: 6, act: [[1300, 'click'], [4300, 'click']],
opts: { pad: 10, under: true },
html: '<button class="tk-daynight" type="button" role="switch" aria-checked="false" aria-label="Dark mode"></button>',
css: `.tk-daynight{position:relative;width:232px;height:100px;border:0;border-radius:50px;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.tk-daynight:focus-visible{outline:3px solid #1b5cff;outline-offset:5px}`,
optsCode: `{ pad: 10, under: true, setup: function () { el.addEventListener('click', function () { el.setAttribute('aria-checked', el.getAttribute('aria-checked') !== 'true'); }); } }`,
frag: HEAD + `#define AA 1
` + pill + `
float puff(vec2 p,float s){float d=9.;for(int i=Z;i<9;i++){float f=float(i);vec2 c=vec2((f-4.)*.30+.10*sin(f*2.7+s),-.62+.20*hash(vec2(f,s))+.05*sin(T*2.*PI/6.+f*1.7+s));d=min(d,length(p-c)-(.24+.16*hash(vec2(f,s+4.))));}return d;}
void main(){vec2 g=gl_FragCoord.xy-.5*R;float px=B.w,r=B.y;vec2 b=B.xy;float d=pill(g,b,r);vec2 p=g/r;float asp=b.x/r;
 float k=abs(mod(P.z+1.,2.)-1.);k=smoothstep(0.,1.,k);vec2 q=p/vec2(asp,1.);
 vec3 day=mix(vec3(.42,.78,1.),vec3(.10,.44,.93),q.y*.5+.5),dusk=mix(vec3(1.,.52,.42),vec3(.30,.20,.55),q.y*.5+.5),nig=mix(vec3(.055,.10,.27),vec3(.008,.016,.07),q.y*.5+.5);
 vec3 c=k<.5?mix(day,dusk,smoothstep(.12,.5,k)):mix(dusk,nig,smoothstep(.5,.88,k));
 float travel=asp-1.;float cx=mix(-travel,travel,k);vec2 s=p-vec2(cx,.20*sin(k*PI));
 float l=length(s);float sun=1.-k;c+=vec3(1.,.80,.42)*(exp(-l*1.25)*.55+.10*smoothstep(1.62,1.60,l)+.08*smoothstep(2.05,2.03,l))*mix(.32,1.,sun)*mix(vec3(.45,.55,.9),vec3(1.),sun);
 vec2 sg=p*4.2+vec2(3.,8.);vec2 id=floor(sg),f=fract(sg)-.5;float h=hash(id);vec2 o=f-(vec2(hash(id+2.),hash(id+5.))-.5)*.6;float tw=.55+.45*sin(T*2.*PI/6.*floor(2.+h*5.)+h*30.);float st=step(.55,h)*(exp(-dot(o,o)*260.)+.35*exp(-abs(o.x)*34.)*exp(-abs(o.y)*9.)+.35*exp(-abs(o.y)*34.)*exp(-abs(o.x)*9.));c+=st*tw*smoothstep(.55,1.,k)*1.4;
 float m1=fract(T/6.+.1);vec2 mt=p-vec2(1.6-m1*9.,.75-m1*3.);float tr=smoothstep(.02,.0,abs(mt.y-mt.x*.42))*smoothstep(.9,0.,mt.x)*step(0.,mt.x);c+=tr*smoothstep(.8,1.,k)*.7;
 for(int j=Z;j<2;j++){float jf=float(j);vec2 cp=p*vec2(1.,1.)-vec2(jf*.35-.15+.12*sin(T*2.*PI/6.+jf*2.),.02+jf*-.30-k*1.25-.1);cp.x*=.72;float dd=puff(cp,jf*5.+1.);float a=smoothstep(.02,-.02,dd);float li=sat(.62-dd*1.5+cp.y*.7+.35);vec3 cc=mix(vec3(.66,.79,.94),vec3(1.),li);cc=mix(cc,mix(vec3(.45,.26,.42),vec3(1.,.72,.62),li),smoothstep(.1,.5,k));c=mix(c,cc,a*mix(.72,.97,jf));}
 float R1=.80-.03*P.x;if(l<R1+.05){vec2 u=s/R1;float ll=dot(u,u);float z=sqrt(max(1.-ll,0.));vec3 n=vec3(u,z);vec3 L=normalize(vec3(-.45,.65,.65));float df=sat(dot(n,L));
  float gr=fbm(vec3(u*2.4+7.,T*.0+1.));vec3 su=mix(vec3(1.,.56,.05),vec3(1.,.90,.36),sat(z*.75+.35*u.y+.2));su+=vec3(1.,.8,.4)*pow(sat(dot(n,normalize(L+vec3(0,0,1)))),24.)*.55;su=mix(su,vec3(1.,.42,.02),pow(1.-z,2.)*.7);
  vec2 ru=rot(-(cx+travel)*1.25+4.)*u;vec3 mo=mix(vec3(.60,.63,.70),vec3(.88,.90,.94),fbm(vec3(ru*3.2,4.)));float cr=0.;for(int i=Z;i<7;i++){float ff=float(i);float an=ff*2.4;vec2 ce=vec2(cos(an),sin(an))*(.16+.56*hash(vec2(ff,3.)));float rr=.09+.15*hash(vec2(ff,8.));vec2 v=ru-ce;float e=length(v)/rr;float inn=smoothstep(1.,.86,e);mo=mix(mo,mo*.62,inn*.75);vec2 vd=rot((cx+travel)*1.25-4.)*v/rr;mo+=inn*dot(vd,-L.xy)*.28;mo+=smoothstep(1.16,1.02,e)*smoothstep(.90,1.02,e)*(.10+.22*sat(dot(vd,L.xy)));}
  mo*=.32+.98*pow(df,.75);mo+=vec3(.25,.35,.6)*pow(1.-z,3.)*.5;vec3 bo=mix(su,mo,smoothstep(.40,.62,k+.18*(u.x*.5)));float a=smoothstep(1.+1.5*px/r,1.-1.5*px/r,length(u));vec2 sh=p-vec2(cx+.07,.20*sin(k*PI)-.10);
  c=mix(c*(1.-.45*smoothstep(R1+.10,R1-.05,length(sh))),bo,a);}else{vec2 sh=p-vec2(cx+.07,.20*sin(k*PI)-.10);c*=1.-.45*smoothstep(R1+.10,R1-.05,length(sh));}
 float id2=-d/r;c*=1.-.55*exp(-id2*9.)*smoothstep(-.6,.9,p.y);c*=1.-.25*exp(-id2*14.);float a=smoothstep(.7*px,-.7*px,d);
 float rim=smoothstep(5.*px,3.5*px,d)*(1.-a);vec3 rc=mix(vec3(1.),vec3(.62,.67,.74),smoothstep(-1.,1.,p.y));O=vec4(sat(c)*a+rc*rim,a+rim);}` },
];
