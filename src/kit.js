// Shared source. Every element is exported with only what it needs, so a copied snippet stands alone.
exports.RUN = `function shade(el, frag, o) {
  o = o || {};
  const pad = o.pad || 0, c = document.createElement('canvas');
  c.style.cssText = 'position:absolute;left:' + -pad + 'px;top:' + -pad + 'px;width:calc(100% + ' + pad * 2 + 'px);height:calc(100% + ' + pad * 2 + 'px);pointer-events:none' + (o.under ? ';z-index:-1' : '');
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  if (o.under) el.style.isolation = 'isolate';
  el.prepend(c);
  const g = c.getContext('webgl2', { antialias: false });
  if (!g) return function () { c.remove(); };
  const later = g.getExtension('KHR_parallel_shader_compile'), p = g.createProgram();
  [[g.VERTEX_SHADER, '#version 300 es\\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}'], [g.FRAGMENT_SHADER, frag]].forEach(function (a) {
    const s = g.createShader(a[0]); g.shaderSource(s, a[1]); g.compileShader(s); g.attachShader(p, s);
  });
  g.linkProgram(p);
  const u = {}, m = [0, 0, 0], to = [0, 0, 0], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let press = 0, vel = 0, down = 0, turns = o.turns || 0, eased = turns, last = 0, t = 0, q = 1, slow = 0, clicked = -99, seen = true, ready = false, raf = 0, dead = false;
  const area = o.watch ? window : el;
  const move = function (e) { const r = el.getBoundingClientRect(); to[0] = Math.max(-1.6, Math.min(1.6, (e.clientX - r.left - r.width / 2) / (r.width / 2))); to[1] = Math.max(-1.6, Math.min(1.6, (r.top + r.height / 2 - e.clientY) / (r.height / 2))); to[2] = 1; };
  const leave = function () { if (!o.watch) to[0] = to[1] = 0; to[2] = 0; down = 0; };
  const hold = function () { down = 1; }, free = function () { down = 0; };
  const click = function () { clicked = t; turns++; };
  const on = [[area, 'pointermove', move], [el, 'pointerleave', leave], [el, 'pointerdown', hold], [window, 'pointerup', free], [el, 'click', click]];
  on.forEach(function (a) { a[0].addEventListener(a[1], a[2], { passive: true }); });
  const io = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen && !raf && !dead) { last = 0; raf = requestAnimationFrame(frame); } }); io.observe(el);
  function frame(now) {
    raf = 0; if (dead || !seen) return; raf = requestAnimationFrame(frame);
    if (!ready) {
      if (later && !g.getProgramParameter(p, later.COMPLETION_STATUS_KHR)) return;
      if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(p), g.getAttachedShaders(p).map(function (s) { return g.getShaderInfoLog(s); })); dead = true; return; }
      for (let i = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i--;) { const n = g.getActiveUniform(p, i).name; u[n] = g.getUniformLocation(p, n); }
      g.useProgram(p); if (o.setup) o.setup(g, u, el); ready = 1;
    }
    const real = last ? (now - last) / 1000 : 0.016, dt = Math.min(0.05, real); last = now;
    if (real < 0.3) { slow = Math.max(0, slow + (real > 0.024 ? 1 : -1)); if (slow > 40 && q > 0.45) { q *= 0.82; slow = 0; } }  // stays smooth on slow graphics chips
    t += dt * (still ? 0.25 + 0.75 * m[2] : 1);
    for (let i = 0; i < 3; i++) m[i] += (to[i] - m[i]) * (1 - Math.exp(-dt * (o.ease || 7)));
    vel += ((down - press) * 420 - vel * 17) * dt; press += vel * dt; eased += (turns - eased) * (1 - Math.exp(-dt * 6));
    const d = Math.min(devicePixelRatio || 1, 2) * q, w = Math.max(1, Math.round(c.clientWidth * d)), h = Math.max(1, Math.round(c.clientHeight * d));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    g.viewport(0, 0, w, h);
    g.uniform2f(u.R, w, h); g.uniform1f(u.T, t); g.uniform3f(u.M, m[0], m[1], m[2]); g.uniform4f(u.P, press, t - clicked, eased, turns); g.uniform4f(u.B, el.clientWidth * d / 2, el.clientHeight * d / 2, pad * d, d); g.uniform1i(u.Z, 0);
    g.drawArrays(g.TRIANGLES, 0, 3);
    if (ready === 1) { ready = 2; el.dispatchEvent(new Event('ready')); }
  }
  raf = requestAnimationFrame(frame);
  return function () { dead = true; cancelAnimationFrame(raf); io.disconnect(); on.forEach(function (a) { a[0].removeEventListener(a[1], a[2]); }); const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); c.remove(); };
}`;

exports.HEAD = `#version 300 es
precision highp float;precision highp int;
uniform vec2 R;uniform float T;uniform vec3 M;uniform vec4 P,B;uniform int Z;out vec4 O;
#define PI 3.14159265
#define sat(x) clamp(x,0.,1.)
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=Z;i<4;i++){s+=a*noise(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
vec3 tone(vec3 x){x*=.92;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(sat(x),vec3(1./2.2));}
`;

exports.STUDIO = `// A small photo studio: soft lamps, a real surface model, soft shadows.
float lamp(vec2 q,vec2 c,vec2 s,float b){vec2 d=abs(q-c)-s;return 1.-smoothstep(-b*.25,b,max(d.x,d.y));}
vec3 env(vec3 d,float r){
 float b=.10+r*1.5;vec3 c=mix(vec3(.10,.11,.14),vec3(.46,.52,.62),smoothstep(-.7,.9,d.y));
 c=mix(c,vec3(.30,.33,.40),r*.5);
 float k=1./(1.+r*1.7);
 if(d.y>.02){vec2 q=d.xz/d.y;c+=vec3(1.,.985,.96)*3.6*k*lamp(q,vec2(-.55,.75),vec2(.60,.42),b);}
 if(d.x>.02){vec2 q=d.yz/d.x;c+=vec3(.82,.91,1.)*2.4*k*lamp(q,vec2(.25,.45),vec2(1.,.13),b);}
 if(d.x<-.02){vec2 q=d.yz/-d.x;c+=vec3(1.,.90,.88)*1.3*k*lamp(q,vec2(.05,-.1),vec2(.7,.18),b);}
 c+=vec3(.5,.58,.7)*.5*exp(-abs(d.y+.05)*9.)*(1.-r);c+=vec3(.62,.60,.58)*smoothstep(.62,.98,d.z);
 return c;}
`;

exports.SDF = `float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 q=p-a,d=b-a;float h=sat(dot(q,d)/dot(d,d));return length(q-d*h)-mix(r1,r2,h);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float tor(vec3 p,float a,float b){return length(vec2(length(p.xz)-a,p.y))-b;}
vec2 pick(vec2 a,vec2 b){return a.x<b.x?a:b;}
`;

exports.STAGE = `struct Skin{vec3 c;float rough,metal,coat,sss;vec3 glow;};
vec2 map(vec3 p);void dress(float id,vec3 p,inout vec3 n,inout Skin s);
vec3 slope(vec3 p,float e){vec3 n=vec3(0.);for(int i=Z;i<4;i++){vec3 k=.5773*(2.*vec3(float(((i+3)>>1)&1),float((i>>1)&1),float(i&1))-1.);n+=k*map(p+k*e).x;}return normalize(n);}
const vec3 KEY=normalize(vec3(-.55,.95,.75));
float EDGE=1.;
vec4 shoot(vec3 ro,vec3 rd,float floorY,float px){
 float t=NEAR,hit=-1.;for(int i=Z;i<STEPS;i++){vec2 h=map(ro+rd*t);if(h.x<px*t*.5){hit=h.y;break;}t+=h.x*STEP;if(t>FAR)break;}
 if(hit<0.){if(rd.y>-.001)return vec4(0.);float f=(floorY-ro.y)/rd.y;vec3 q=ro+rd*f;float h=map(q+vec3(0.,.02,0.)).x,h2=map(q+KEY*.35).x;
  float a=.42*exp(-max(h,0.)*7.)+.20*exp(-max(h2,0.)*4.5);return vec4(vec3(.02,.03,.06)*a,a)*EDGE;}
 vec3 p=ro+rd*t,n=slope(p,.0015*t),v=-rd;Skin s=Skin(vec3(.8),.5,0.,0.,0.,vec3(0.));dress(hit,p,n,s);
 float sh=1.,st=.04;for(int i=Z;i<18;i++){float h=map(p+n*.012+KEY*st).x;sh=min(sh,.5+6.*h/st);st+=clamp(h,.03,.25);if(sh<0.||st>2.6)break;}sh=smoothstep(0.,1.,sat(sh));
 float ao=0.,w=1.;for(int i=Z;i<4;i++){float h=.03+.11*float(i);ao+=(h-map(p+n*h).x)*w;w*=.72;}ao=sat(1.-1.5*ao);
 float nl=dot(n,KEY),nv=max(dot(n,v),0.),wrap=mix(sat(nl),sat((nl+.55)/1.55),s.sss)*mix(sh,1.,s.sss*.35);
 vec3 amb=mix(vec3(.30,.31,.36),vec3(.78,.86,1.),n.y*.5+.5)*mix(ao,1.,.12);
 vec3 dif=s.c*(wrap*vec3(1.,.96,.90)*1.75+amb*.62);dif+=s.c*s.c*s.sss*.45*pow(1.-nv,1.5);
 vec3 r=reflect(rd,n),f0=mix(vec3(.04),s.c,s.metal),fr=f0+(1.-f0)*pow(1.-nv,5.)*(1.-s.rough*.8);
 vec3 er=env(r,s.rough);er=mix(er,er*(er*.62+.20),s.metal);
 vec3 col=dif*(1.-s.metal)+er*fr*mix(ao,1.,.35)*mix(1.,1.7,s.metal);
 vec3 H=normalize(KEY+v);col+=s.coat*(env(r,.03)*(.035+.6*pow(1.-nv,5.))+sh*pow(max(dot(n,H),0.),220.)*1.6)*mix(ao,1.,.4);
 col+=vec3(.55,.70,1.)*pow(1.-nv,3.5)*.30*ao*(1.-s.metal);col+=s.glow;
 return vec4(tone(col),1.);}
`;
// Square 3D stage. ro/target tilt a little with the pointer.
exports.MAIN3D = `void main(){vec4 a=vec4(0.);float m=min(R.x,R.y);
 for(int s=Z;s<AA*AA;s++){vec2 j=(vec2(float(s%AA),float(s/AA))+.5)/float(AA)-.5;vec2 u=(gl_FragCoord.xy+j-.5*R)*2./m;
  vec3 ro=vec3(0.,LIFT,DIST),rd=normalize(vec3(u*ZOOM,-1.));EDGE=smoothstep(1.,.62,length(u*vec2(1.,1.03)));ro.yz=rot(TILT)*ro.yz;rd.yz=rot(TILT)*rd.yz;
  a+=shoot(ro,rd,FLOOR,ZOOM*2./m);}
 a/=float(AA*AA);O=a;}`;
exports.stage = (o, body) => exports.HEAD + `#define AA 1\n#define NEAR ${o.near || '3.0'}\n#define FAR ${o.far || '9.0'}\n#define STEPS ${o.steps || 80}\n#define STEP ${o.step || '.9'}\n#define DIST ${o.dist || '6.0'}\n#define LIFT ${o.lift || '0.0'}\n#define ZOOM ${o.zoom || '.27'}\n#define TILT ${o.tilt || '.12'}\n#define FLOOR ${o.floor || '-1.45'}\n` + exports.SDF + (o.env || exports.STUDIO) + exports.STAGE + body + '\n' + exports.MAIN3D;

// Turns text into a height map: R = puffed height, G = signed distance in em.
exports.TEXTMAP = `function textMap(g, u, el, font, soft) {
  const text = el.dataset.text || el.textContent.trim(), W = 1024, H = 384, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
  c.width = W; c.height = H; let s = 290; x.textAlign = 'center'; x.textBaseline = 'middle';
  do { x.font = font.replace('SIZE', s + 'px'); s -= 6; } while (x.measureText(text).width > W * 0.88 && s > 20);
  x.lineJoin = 'round'; x.fillText(text, W / 2, H / 2 + s * 0.04); 
  const px = x.getImageData(0, 0, W, H).data, far = 1e9;
  function field(inside) {
    const f = new Float64Array(W * H); for (let i = 0; i < W * H; i++) { const a = px[i * 4 + 3] / 255; f[i] = inside ? (a > 0.99 ? far : a < 0.01 ? 0 : Math.pow(Math.max(0, a - 0.5), 2)) : (a < 0.01 ? far : a > 0.99 ? 0 : Math.pow(Math.max(0, 0.5 - a), 2)); }
    const pass = function (n, at) { const v = new Int32Array(n), z = new Float64Array(n + 1), q = new Float64Array(n); for (let i = 0; i < n; i++) q[i] = f[at(i)]; let k = 0; v[0] = 0; z[0] = -far; z[1] = far; for (let i = 1; i < n; i++) { let s; do { const r = v[k]; s = (q[i] - q[r] + i * i - r * r) / (i - r) / 2; } while (s <= z[k] && --k > -1); k++; v[k] = i; z[k] = s; z[k + 1] = far; } k = 0; for (let i = 0; i < n; i++) { while (z[k + 1] < i) k++; const r = v[k]; f[at(i)] = q[r] + (i - r) * (i - r); } };
    for (let i = 0; i < W; i++) pass(H, function (j) { return j * W + i; }); for (let j = 0; j < H; j++) pass(W, function (i) { return j * W + i; });
    return f.map(Math.sqrt);
  }
  const inn = field(true), outd = field(false); let r = 0; for (let i = 0; i < W * H; i++) if (inn[i] > r) r = inn[i];
  let h = new Float32Array(W * H); for (let i = 0; i < W * H; i++) { const k = Math.min(1, inn[i] / r); h[i] = Math.sqrt(1 - (1 - k) * (1 - k)); }
  for (let n = 0; n < 3; n++) for (let ax = 0; ax < 2; ax++) { const o = new Float32Array(W * H), A = ax ? H : W, B = ax ? W : H, sa = ax ? W : 1, sb = ax ? 1 : W; for (let b = 0; b < B; b++) { let sum = 0; for (let a = -soft; a < A; a++) { if (a + soft < A) sum += h[b * sb + (a + soft) * sa]; if (a - soft - 1 >= 0) sum -= h[b * sb + (a - soft - 1) * sa]; if (a >= 0) o[b * sb + a * sa] = sum / (soft * 2 + 1); } } h = o; }
  const d = new Float32Array(W * H * 2); for (let i = 0; i < W * H; i++) { d[i * 2] = h[i]; d[i * 2 + 1] = (inn[i] - outd[i]) / 100; }
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RG16F, W, H, 0, g.RG, g.FLOAT, d);
  [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.LINEAR); }); [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); });
  g.uniform1i(u.X, 0);
}`;
