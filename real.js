// Realistic 3D picture of one item: a small path tracer on the graphics chip (WebGL2).
// Every part is a box, rod or arch in metres; light, shadow and reflection are computed, nothing is a photo.
const Real = (() => {
  const VS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
  const FS = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D D,A;uniform vec2 R;uniform vec3 ro0,cx,cy,cz,C0,C1,C2;uniform vec2 ctr;uniform float rad,wk;uniform float foc,back,xmin,woodK,floorY;uniform int N,fr;out vec4 o;
uint sd;float rnd(){sd=sd*747796405u+2891336453u;uint w=((sd>>((sd>>28u)+4u))^sd)*277803737u;w=(w>>22u)^w;return float(w)/4294967296.;}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*9.1)*.08;}
struct H{float t;vec3 n,p,q;int m;float id;vec3 s;};
vec3 G(vec3 v,vec4 g,float ax){if(ax>.5)return vec3(v.x,g.z*v.y+g.w*v.z,-g.w*v.y+g.z*v.z);return vec3(g.z*v.x+g.w*v.z,v.y,-g.w*v.x+g.z*v.z);}
// local ray against one part
bool prim(vec3 o,vec3 d,vec3 a,vec3 b,int ty,inout float T,out vec3 n){
 vec3 iv=1./d,t0=(a-o)*iv,t1=(b-o)*iv,mn=min(t0,t1),mx=max(t0,t1);float s=max(max(mn.x,mn.y),mn.z),e=min(min(mx.x,mx.y),mx.z);
 if(s>e||e<1e-4||s>T)return false;
 if(ty==0){if(s<1e-4)return false;T=s;n=-sign(d)*step(mn.yzx,mn.xyz)*step(mn.zxy,mn.xyz);return true;}
 vec3 c=(a+b)*.5,q=o-c;
 if(ty<=2){vec2 O=ty==1?q.yz:q.xz,V=ty==1?d.yz:d.xz;float r=ty==1?(b.y-a.y)*.5:(b.x-a.x)*.5,A2=dot(V,V),B=dot(O,V),C=dot(O,O)-r*r,k=B*B-A2*C;if(k<0.)return false;float t=(-B-sqrt(k))/A2;if(t<1e-4||t>T)return false;
  float l=ty==1?o.x+d.x*t:o.y+d.y*t;if(ty==1?(l<a.x||l>b.x):(l<a.y||l>b.y))return false;T=t;vec2 v=(O+V*t)/r;n=ty==1?vec3(0,v):vec3(v.x,0,v.y);return true;}
 // 3 arched ring, 4 wall with an arched hole; the ellipse stands on a.y. ring thickness is packed in b.z-a.z sign-free uniform .055
 float rx,ry;if(ty==3){rx=(b.x-a.x)*.5-.055;ry=(b.y-a.y)-.055;}else{rx=floor(b.y)*.001;ry=fract(b.y)*10.;}
 float top=ty==3?b.y:a.y+3.;float t=(b.z-o.z)*iv.z;
 if(d.z<0.&&t>1e-4&&t<T){vec3 p=o+d*t;vec2 v=vec2(p.x-c.x,p.y-a.y);bool in1=length(v/vec2(rx,ry))<1.;bool ou=ty==4||length(v/vec2(rx+.055,ry+.055))<1.;if(!in1&&ou&&p.y>a.y&&p.y<top&&p.x>a.x&&p.x<b.x){T=t;n=vec3(0,0,1);return true;}}
 vec2 O=vec2(o.x-c.x,o.y-a.y)/vec2(rx,ry),V=d.xy/vec2(rx,ry);float A2=dot(V,V),B=dot(O,V),C=dot(O,O)-1.,k=B*B-A2*C;if(k<0.)return false;t=(-B+sqrt(k))/A2;if(t<1e-4||t>T)return false;vec3 p=o+d*t;if(p.y<a.y||p.z<a.z||p.z>b.z)return false;T=t;n=vec3(-normalize((O+V*t)/vec2(rx,ry)),0);return true;}
bool isect(vec3 o,vec3 d,float mx,bool sh,out H h){h.t=mx;bool ok=false;
 for(int g=0;g<N;g++){vec4 a=texelFetch(D,ivec2(0,g),0),b=texelFetch(D,ivec2(1,g),0),x=texelFetch(D,ivec2(2,g),0);
  vec3 lo,ld;if(a.w>.5){vec3 q=o-vec3(0,x.xy);lo=vec3(q.x,x.z*q.y-x.w*q.z,x.w*q.y+x.z*q.z);ld=vec3(d.x,x.z*d.y-x.w*d.z,x.w*d.y+x.z*d.z);}else{vec3 q=o-vec3(x.x,0,x.y);lo=vec3(x.z*q.x-x.w*q.z,q.y,x.w*q.x+x.z*q.z);ld=vec3(x.z*d.x-x.w*d.z,d.y,x.w*d.x+x.z*d.z);}ld+=vec3(1e-7);
  vec3 iv=1./ld,t0=(a.xyz-lo)*iv,t1=(b.xyz-lo)*iv,mn=min(t0,t1),mm=max(t0,t1);float s=max(max(mn.x,mn.y),mn.z),e=min(min(mm.x,mm.y),mm.z);if(s>e||e<0.||s>h.t)continue;
  int c=int(b.w);for(int i=0;i<c;i++){vec4 u=texelFetch(D,ivec2(3+i*2,g),0),v=texelFetch(D,ivec2(4+i*2,g),0);int m=int(v.w);if(sh&&(m==3||(m==4&&rnd()>.45)))continue;vec3 n;float t=h.t;
   if(prim(lo,ld,u.xyz,v.xyz,int(u.w),t,n)){
    if(m==4){vec3 p=lo+ld*t;vec2 w=abs(fract(p.xy/.0045)-.5);if(max(w.x,w.y)<.36&&rnd()>.12)continue;}
    h.t=t;ok=true;if(sh)return true;h.p=lo+ld*t;h.m=m;h.id=float(g*16+i);h.s=v.xyz-u.xyz;h.q=h.p-u.xyz;
    if(u.w==0.&&m!=3&&m!=4&&m!=6){vec3 f=min(h.q,h.s-h.q),w=(1.-smoothstep(0.,.0028,f))*(1.-abs(n));n=normalize(n+w*sign(h.q-h.s*.5)*.9);}
    h.n=G(n,x,a.w);}}}
 return ok;}
vec3 sunD=normalize(vec3(-.72,.8,.62));
vec3 env(vec3 d){float y=d.y;vec3 s=mix(vec3(.86,.93,1.),vec3(.26,.47,.86),pow(clamp(y,0.,1.),.55))*1.05;float a=atan(d.x,d.z);float c=smoothstep(.5,.78,fbm(vec2(a*2.2,y*5.)+4.));s=mix(s,vec3(1.25),c*smoothstep(.05,.3,y)*.75);
 float tr=.1+.14*fbm(vec2(a*5.,2.))+.05*ns(vec2(a*34.,5.));vec3 g=mix(vec3(.05,.1,.03),vec3(.2,.3,.09),fbm(vec2(a*22.,y*40.)));s=mix(s,g,smoothstep(tr+.012,tr-.012,y));if(y<0.)s=mix(vec3(.3,.31,.2),vec3(.46,.42,.36),smoothstep(0.,-.35,y));return s;}
vec3 room(vec3 p){float f=p.x*34.+sin(p.x*7.3)*2.2+sin(p.x*17.)*.5;float k=.5+.5*sin(f);vec3 c=mix(vec3(.5,.45,.38),vec3(.86,.82,.74),smoothstep(0.,1.,k));return c*.34*(.8+.2*sin(p.x*1.7+1.))*(.8+.2*smoothstep(-.2,1.6,p.y));}
vec3 cosd(vec3 n){float u=rnd()*2.-1.,a=rnd()*6.2831853;float r=sqrt(max(0.,1.-u*u));return normalize(n+vec3(r*cos(a),r*sin(a),u)*.999);}
vec3 ball(){float u=rnd()*2.-1.,a=rnd()*6.2831853,r=sqrt(max(0.,1.-u*u));return vec3(r*cos(a),r*sin(a),u)*pow(rnd(),.333);}
void mat(H h,vec3 w,out vec3 al,out float sp,out float ro,out bool me,inout vec3 n){me=false;sp=.04;ro=.3;al=vec3(.5);vec3 q=h.q;
 if(h.m==0||h.m==5){bool hz=h.m==5||h.s.x>h.s.y;vec2 u=hz?vec2(q.x,q.y+q.z):vec2(q.y,q.x+q.z);u+=vec2(h1(vec2(h.id,3.))*7.,h1(vec2(h.id,9.))*3.);
  if(woodK>.5){float w1=fbm(vec2(u.x*1.3,u.y*17.)),rg=.5+.5*sin(u.y*150.+w1*24.+sin(u.x*1.9+w1*2.)*2.2);float fi=ns(vec2(u.x*9.,u.y*520.)),po=smoothstep(.72,.9,ns(vec2(u.x*26.,u.y*760.)));
   al=mix(mix(C1,C0,.08),C0,smoothstep(.02,.85,rg*.45+w1*.75));al=mix(al,C2,smoothstep(.55,1.1,w1*.9+rg*.25)*.4);al*=(.88+.24*fi)*.8;al*=1.-.28*po;al=mix(vec3(dot(al,vec3(.3,.59,.11))),al,.9);sp=.045;ro=.2+.1*fi;}
  else{al=C0*(.96+.08*ns(u*900.));sp=.045;ro=.34;}
  if(h.m==5&&n.z>.5){float c=fract(q.y/.03);n=normalize(vec3(0,.55,1.));al*=mix(.07,1.,smoothstep(0.,.16,c))*mix(1.,.45,smoothstep(.8,1.,c));sp=.015;ro=.4;}}
 else if(h.m==1){al=vec3(.035,.038,.04);ro=.28;sp=.06;}
 else if(h.m==2){al=vec3(.78,.79,.8);me=true;ro=.13+.08*ns(vec2(q.x*5.,q.y*900.));}
 else if(h.m==9){al=vec3(.42,.44,.45);me=true;ro=.3;}
 else if(h.m==8){al=vec3(.72,.5,.2);me=true;ro=.22;}
 else if(h.m==6){float a=fbm(w.xy*3.+w.z*2.),b=ns(w.xy*170.+w.z*90.);al=vec3(.7,.655,.575)*(.95+.09*a)*(.94+.1*b)*mix(vec3(1.),vec3(.62,.52,.44),wk);sp=0.;n=normalize(n+(vec3(b,ns(w.xy*170.+31.),.5)-.5)*.3);}
 else if(h.m==7){float a=fbm(w.xz*9.+w.y*5.),b=ns(w.xz*260.+w.y*200.);al=mix(vec3(.2,.2,.205),vec3(.5,.5,.5),a*.6+b*.35)*.8;ro=.18;}
 else if(h.m==10){vec2 g=abs(fract(w.xz/.6)-.5);al=vec3(.56,.52,.46)*(.9+.16*fbm(w.xz*7.));if(max(g.x,g.y)>.494)al*=.55;ro=.12;}}
vec3 trace(vec3 o,vec3 d){vec3 L=vec3(0),T=vec3(1);
 for(int b=0;b<6;b++){H h;bool ok=isect(o,d,60.,false,h);
  if(d.z<0.){float t=(back-o.z)/d.z;if(t>1e-3&&t<h.t){vec3 p=o+d*t;if(p.x>xmin)return L+T*room(p);}}
  if(!ok)return L+T*env(d);
  vec3 p=o+d*h.t,n=h.n;if(dot(n,d)>0.)n=-n;
  if(h.m==3){float c=abs(dot(n,d)),F=.06+.94*pow(1.-c,5.);F=F*1.75;if(rnd()<min(F,.95)){d=reflect(d,n);o=p+n*2e-4;}else{T*=vec3(.8,.9,.9);o=p-n*2e-4;}continue;}
  if(h.m==4){n.xy+=(vec2(rnd(),rnd())-.5)*.8;n=normalize(n);T*=vec3(.12);d=cosd(n);o=p+n*3e-4;continue;}
  vec3 al;float sp,ro;bool me;vec3 g=n;mat(h,p,al,sp,ro,me,n);if(dot(n,d)>0.)n=g;o=p+g*3e-4;float c=max(dot(n,-d),0.);float F=me?1.:sp+(1.-sp)*pow(1.-c,5.)*(1.-ro)*(sp>0.?1.:0.);
  vec3 ls=normalize(sunD+ball()*.035);float nl=dot(n,ls);
  if(nl>0.&&dot(g,ls)>0.){H s;if(!isect(o,ls,40.,true,s)){vec3 hv=normalize(ls-d);float a=max(ro*ro,me?.02:.075),k=max(dot(n,hv),0.),e=k*k*(a*a-1.)+1.,Dg=a*a/(3.14159*e*e);vec3 S=(me?al:vec3(F))*min(Dg*.25/max(c,.25),me?9.:3.);float lf=1.;if(h.m==6)lf=1.06-.2*smoothstep(.6,2.2,length(p.xy-ctr-vec2(-rad,rad)*.5)/rad);L+=T*(me?S:al*.3183*(1.-F)+S)*nl*lf*vec3(1.,.91,.78)*5.1;}}
  if(rnd()<F){d=normalize(reflect(d,n)+ball()*ro*ro*1.4);if(dot(d,g)<=0.)d=reflect(d,g);if(me)T*=al;}else{T*=al;d=cosd(n);if(dot(d,g)<=0.)d=reflect(d,g);}
  if(b>2){float k=max(T.x,max(T.y,T.z));if(rnd()>k)break;T/=k;}}
 return L;}
void main(){ivec2 I=ivec2(gl_FragCoord.xy);sd=uint(I.x)*1973u+uint(I.y)*9277u+uint(fr)*26699u+1u;rnd();rnd();
 vec2 u=(gl_FragCoord.xy+vec2(rnd(),rnd())-.5-R*.5)/R.y;vec3 d=normalize(cx*u.x+cy*u.y+cz*foc);vec3 c=min(trace(ro0,d),vec3(7.));if(any(isnan(c)))c=vec3(0);vec3 q=fr==0?vec3(0):texelFetch(A,I,0).rgb;o=vec4(mix(q,c,1./float(fr+1)),1);}`;
  const SS = `#version 300 es
precision highp float;uniform sampler2D A;uniform float k;out vec4 o;
vec3 tm(vec3 x){x*=.74;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){ivec2 I=ivec2(gl_FragCoord.xy),S=textureSize(A,0);vec3 c=texelFetch(A,I,0).rgb,s=vec3(0);float w=0.;float lc=dot(c,vec3(.33));
 for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec3 q=texelFetch(A,clamp(I+ivec2(x,y),ivec2(0),S-1),0).rgb;vec3 e=(q-c)/(c+q+.22);float g=exp(-float(x*x+y*y)*.35-dot(e,e)*k);s+=q*g;w+=g;}
 o=vec4(pow(tm(s/w),vec3(1./2.2)),1);}`;

  let gl, cv, pT, pS, tex, fb, buf, dead = false, size = '', job = 0;
  const init = () => {
    if (gl || dead) return !dead;
    try {
      cv = document.createElement('canvas'); gl = cv.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
      if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) throw 0;
      const mk = f => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; return { p, u: n => u[n] ??= gl.getUniformLocation(p, n) }; };
      pT = mk(FS); pS = mk(SS); buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      cv.addEventListener('webglcontextlost', () => { dead = true; });
    } catch (e) { dead = true; if (e && e.message) console.warn('3D view off:', e.message); }
    return !dead;
  };

  // ---------- the scene ----------
  const FRAME = 0, ROD = 1, SSM = 2, GLASS = 3, MESH = 4, LOUV = 5, WALL = 6, STONE = 7, GOLD = 8, STEEL = 9, TILE = 10;
  function build(l) {
    const MM = { mm: 1, cm: 10, inch: 25.4, feet: 304.8 }, W = Math.max(.25, (l.w || 1) * MM[l.u] / 1000), Hh = Math.max(.25, (l.h || 1) * MM[l.u] / 1000), k = l.k;
    const has = re => (l.ad || []).some(a => re.test(a.n)), d = l.d || '', corner = /corner/i.test(l.n), bay = /bay/i.test(l.n), door = 'mdsg'.includes(k), arch = k === 'a';
    const G = []; // groups: {x:[tx,tz,cos,sin], p:[[min,max,type,mat]]}
    const I = [0, 0, 1, 0], grp = (x = I) => { const g = { x, p: [] }; G.push(g); return (x0, y0, z0, x1, y1, z1, m, t = 0) => { if (x1 - x0 > 1e-4 && y1 - y0 > 1e-4) g.p.push([x0, y0, z0, x1, y1, z1, t, m]); }; };
    const manj = has(/manjari/i), glass = has(/^glass/i) || /sliding|french/i.test(l.n), mesh = has(/mesh/i), stay = has(/friction|i ?max/i), latch = has(/latch/i);
    const chk = has(/check/i), shu = has(/louver|shutter/i), par = has(/partition/i), rodT = has(/tube/i) ? 'tube' : has(/patta/i) ? 'patta' : has(/\bh[- ]?type/i) ? 'h' : has(/square rod/i) ? 'rod' : k === 's' || (k === 'd' && !has(/grill/i)) ? '' : 'std';
    const T = Math.min(.055, W * .12, Hh * .12), S = Math.min(.058, W * .1, Hh * .12), pts = {}; let first = true;

    // node tree, the same one the flat drawing uses
    const rep = (n, e) => Array.from({ length: n }, () => [1, e]), c = Math.max(1, l.c || 1), R = Math.max(1, l.rw || 1), leaf = k === 's' ? 'pd' : k === 'v' ? 'v' : /french/i.test(l.n) ? 'c' : '';
    let node; if (d in winDesigns) node = winDesigns[d]; else {
      const col = R === 2 || (par && R === 1 && 'pv'.indexOf(leaf || '-') < 0) ? { r: [[.3, leaf], [.7, leaf]] } : R > 1 ? { r: rep(R, leaf) } : leaf;
      node = k === 'm' ? { c: [[.6, c > 1 ? { c: rep(c, 'pd') } : 'pd'], [.4, { r: [[.62, ''], [.38, 'x']] }]] } : c > 1 ? { c: rep(c, col) } : col;
    }
    const low = (n, bot) => typeof n === 'string' ? (/[pxv]/.test(n) ? n : n + (chk && !winHas(d, 'c') && !n.includes('c') ? 'c' : '') + (shu && bot && !winHas(d, 's') ? 's' : '')) : n.c ? { c: n.c.map(([g, e]) => [g, low(e, bot)]) } : { r: n.r.map(([g, e], i) => [g, low(e, bot && i === n.r.length - 1)]) };
    node = low(node, true);

    // one flat face of w x h metres, placed by x: local x 0..w, y 0..h, front at z 0
    function face(node, w, h, ox, oy, place, open) {
      const mv = (x0, y0, z0, x1, y1, z1, m, t, f) => f(x0 + ox, y0 + oy, z0, x1 + ox, y1 + oy, z1, m, t);
      let e = 0; if (manj) { const s = Math.min(.02, w * .03); for (let i = 0; i < 3; i++) { const f = grp(place), a = e, b = e + s, z = .042 - i * .013; for (const q of [[a, a, b, h - a], [w - b, a, w - a, h - a], [b, h - b, w - b, h - a], [b, a, w - b, b]]) mv(q[0], q[1], -.02, q[2], q[3], z, FRAME, 0, f); e = b; } }
      const cells = [], fr = [], mu = T * .85;
      const lay = (n, x, y, w, h) => { if (typeof n === 'string') return cells.push({ f: n, x, y, w, h }); const col = !!n.c, L = n.c || n.r, sum = L.reduce((s, q) => s + q[0], 0), room = (col ? w : h) - (L.length - 1) * mu; let p = 0; L.forEach(([g, q], i) => { const z = room * g / sum; if (i) { fr.push(col ? [x + p, y, x + p + mu, y + h] : [x, y + h - p - mu, x + w, y + h - p]); p += mu; } col ? lay(q, x + p, y, z, h) : lay(q, x, y + h - p - z, w, z); p += z; }); };
      const t = T, rise = arch ? Math.min(h * .35, w / 2) : 0, H = h - rise;
      fr.push([e, e, e + t, H - e], [w - e - t, e, w - e, H - e], [e + t, H - e - t, w - e - t, H - e], [e + t, e, w - e - t, e + t]);
      lay(node, e + t, e + t, w - 2 * (e + t), H - 2 * (e + t));
      for (let i = 0; i < fr.length; i += 8) { const f = grp(place); fr.slice(i, i + 8).forEach(q => mv(q[0], q[1], -.062, q[2], q[3], 0, FRAME, 0, f)); }
      if (arch) { const f = grp(place); mv(0, H, -.062, w, h, .0, FRAME, 3, f); if (glass) mv(0, H, -.036, w, h, -.031, GLASS, 0, f); }
      // grill rods run behind the shutters
      const x0 = e + t, x1 = w - e - t, y0 = e + t, y1 = H - e - t, bars = cells.filter(q => !/[pxv]/.test(q.f));
      if (rodT && bars.length) {
        const L = []; if (rodT === 'patta' || rodT === 'h') for (const q of bars) { // flat and square rod: every second rod stops at two uprights
          const s = S + .003, a = q.x + s - .02, b = q.x + q.w - s + .02, c0 = q.y + s - .02, d1 = q.y + q.h - s + .02, u = a + (b - a) * .24, v = b - (b - a) * .24, n = Math.max(2, Math.round((d1 - c0) / .105)); if (b - a < .08) continue;
          const f0 = rodT === 'patta' ? .0125 : .006; for (const x of [u, v]) L.push([x - f0, c0, -.094, x + f0, d1, rodT === 'patta' ? -.089 : -.082, ROD, 0]);
          for (let i = 1; i < n; i++) { const y = c0 + (d1 - c0) * i / n, f = i % 2; L.push([f ? a : u, y - .006, -.106, f ? b : v, y + .006, -.094, ROD, 0]); }
        }
        else { const r = rodT === 'tube' ? .0125 : .0065, n = Math.max(2, Math.round((y1 - y0) / .125)), m = rodT === 'tube' ? SSM : ROD; const xs = k === 'm' ? [Math.min(...bars.map(q => q.x)), Math.max(...bars.map(q => q.x + q.w))] : [x0, x1], ys = k === 'm' ? Math.min(...bars.map(q => q.y)) : y0; for (let i = 1; i < n; i++) { const y = y0 + (y1 - y0) * i / n; if (y > ys) L.push([xs[0], y - r, -.095 - r, xs[1], y + r, -.095 + r, m, 0]); } }
        for (let i = 0; i < L.length; i += 6) { const f = grp(place); L.slice(i, i + 6).forEach(q => mv(...q, f)); }
      }
      const big = open ? cells.filter(q => !/[xpd]/.test(q.f)).sort((a, b) => a.x - b.x || b.h - a.h)[0] : null; let done = open && cells.filter(q => !/[xpdv]/.test(q.f) && q.h < H * .45 && q.y + q.h > H * .85).sort((a, b) => b.w - a.w)[0], hung = !!done; done = done || big && cells.filter(q => q.x === big.x && !/[xpd]/.test(q.f)).sort((a, b) => b.h - a.h)[0];
      for (const q of cells) {
        const g = .003, X0 = q.x + g, X1 = q.x + q.w - g, Y0 = q.y + g, Y1 = q.y + q.h - g; if (X1 - X0 < .03 || Y1 - Y0 < .03) continue;
        if (q.f === 'x') { mv(q.x < e + t + .02 ? -.01 : q.x, q.y - t - e, -.3, q.x + q.w > w - e - t - .02 ? w + .01 : q.x + q.w, q.y + q.h, .045, WALL, 0, grp(place)); continue; }
        let pl = place; const isOpen = q === done, tilt = isOpen && hung;
        if (tilt) { const a = .6, hy = Y1 + oy, hz = -.004; pl = [hy - Math.cos(a) * hy - Math.sin(a) * hz, hz + Math.sin(a) * hy - Math.cos(a) * hz, Math.cos(a), Math.sin(a), 1]; } else if (isOpen) { const a = -.6, hx = X0 + ox, hz = -.004; pl = [hx - Math.cos(a) * hx - Math.sin(a) * hz, hz + Math.sin(a) * hx - Math.cos(a) * hz, Math.cos(a), Math.sin(a)]; }
        const isD = q.f.includes('d') || 'dg'.includes(k), s = Math.min(isD ? .075 : S, (X1 - X0) * .22, (Y1 - Y0) * .25), zf = .008, zb = -.034, f = grp(pl), P = (...v) => mv(...v, f);
        P(X0, Y0, zb, X0 + s, Y1, zf, FRAME, 0); P(X1 - s, Y0, zb, X1, Y1, zf, FRAME, 0); P(X0 + s, Y1 - s, zb, X1 - s, Y1, zf, FRAME, 0); P(X0 + s, Y0, zb, X1 - s, Y0 + s, zf, FRAME, 0);
        const a = X0 + s, b = X1 - s, c0 = Y0 + s, d1 = Y1 - s, be = .009; let lo = c0;
        if (q.f.includes('p')) { P(a, c0, -.024, b, d1, -.006, FRAME, 0); const f2 = grp(pl), pw = b - a, ph = d1 - c0; for (const [u0, u1] of [[.035, .2], [.215, .25], [.265, .3], [.315, .685], [.7, .735], [.75, .785], [.8, .965]]) mv(a + pw * u0, c0 + .02, -.012, a + pw * u1, d1 - .02, .0025, FRAME, 0, f2); }
        else if (q.f === 'v') { const f2 = grp(pl), n = Math.max(3, Math.min(12, Math.round((d1 - c0) / .08))); for (let i = 0; i < n; i++) { const y = c0 + (d1 - c0) * (i + .5) / n; mv(a, y - .018, -.03, b, y + .018, -.012, FRAME, 0, f2); } }
        else {
          if (q.f.includes('s')) { const m = c0 + (d1 - c0) * .37; P(a, c0, -.028, b, m, -.012, LOUV, 0); P(a, m, zb, b, m + s * .8, zf, FRAME, 0); lo = m + s * .8; }
          P(a, lo, -.026, a + be, d1, -.004, FRAME, 0); P(b - be, lo, -.026, b, d1, -.004, FRAME, 0); P(a + be, d1 - be, -.026, b - be, d1, -.004, FRAME, 0); P(a + be, lo, -.026, b - be, lo + be, -.004, FRAME, 0);
          if (glass) P(a, lo, -.021, b, d1, -.0165, GLASS, 0); if (mesh) P(a, lo, -.0325, b, d1, -.032, MESH, 0);
          if (q.f.includes('c')) { const L = winCheck[l.ck] || winCheck.C5, f2 = grp(pl), pw = b - a, ph = d1 - lo, r = .009; for (const [u, v, x, y] of L) x ? mv(a, d1 - ph * v - r, -.028, b, d1 - ph * v + r, -.006, FRAME, 0, f2) : mv(a + pw * u - r, d1 - ph * (v + y), -.028, a + pw * u + r, d1 - ph * v, -.0065, FRAME, 0, f2); }
        }
        const f3 = grp(pl), hy = Y0 + (Y1 - Y0) * .47;
        if (isD) { const D = cells.filter(c => c.f.includes('d') || 'dg'.includes(k)), m = D.length > 1 && D.indexOf(q) % 2 === 0, hx = m ? X1 - s * .5 : X0 + s * .5; mv(hx - .016, hy - .1, zf, hx + .016, hy + .1, zf + .006, SSM, 0, f3); mv(hx - .009, hy + .02, zf, hx + .009, hy + .038, zf + .05, SSM, 0, f3); mv(m ? hx - .12 : hx - .009, hy + .02, zf + .042, m ? hx + .009 : hx + .12, hy + .038, zf + .056, SSM, 1, f3); }
        if (latch && !isD && (q.h > .45 || cells.length < 2)) { const hx = isOpen && !tilt ? X1 - s * .5 : X0 + s * .5; mv(hx - .017, hy - .035, zf, hx + .017, hy + .035, zf + .007, GOLD, 0, f3); mv(hx - .008, hy - .012, zf, hx + .008, hy + .012, zf + .032, GOLD, 0, f3); mv(hx - .055, hy - .009, zf + .02, hx + .012, hy + .009, zf + .034, GOLD, 0, f3); pts.latch = [hx + ox, hy + oy, zf + .02, pl]; }
        if (!isD && !q.f.includes('p') && !isOpen && !latch) { const hx = X0 + s * .5; mv(hx - .007, hy - .055, zf + .018, hx + .007, hy + .055, zf + .028, SSM, 0, f3); mv(hx - .006, hy - .055, zf, hx + .006, hy - .043, zf + .02, SSM, 0, f3); mv(hx - .006, hy + .043, zf, hx + .006, hy + .055, zf + .02, SSM, 0, f3); }
        if (tilt) { // stay arms at both sides of a top-hung shutter
          const an = 1.25, f4 = grp(place), L = Math.min(.3, (Y1 - Y0) * .7), hy = Y1 - L * .72 + oy, hz = -.01, ar = [hy - Math.cos(an) * hy - Math.sin(an) * hz, hz + Math.sin(an) * hy - Math.cos(an) * hz, Math.cos(an), Math.sin(an), 1], f5 = grp(ar);
          for (const x of [X0 + .003, X1 - .008]) { mv(x, Y1 - L, -.032, x + .005, Y1 - .01, -.008, SSM, 0, f4); f5(x + ox + .001, hy - L * .5, hz - .009, x + ox + .006, hy, hz + .009, SSM); mv(x, Y1 - L * .95, zb - .001, x + .006, Y1 - .02, zb + .022, SSM, 0, f3); }
          pts.stay = [X1 - .01 + ox, Y1 - L * .55 + oy, .02, place];
        } else if (isOpen) { // stay hinges: a track on the frame and an arm to the shutter, top and bottom
          const LN = Math.min(.36, (X1 - X0) * .7), an = -1.05, f4 = grp(place), px = X0 + LN * .6 + ox, pz = -.012, ar = [px - Math.cos(an) * px - Math.sin(an) * pz, pz + Math.sin(an) * px - Math.cos(an) * pz, Math.cos(an), Math.sin(an)], f5 = grp(ar);
          for (const y of [Y0 + .004, Y1 - .012]) { mv(X0 + .01, y, -.03, X0 + LN, y + .005, -.008, SSM, 0, f4); f5(px, y + oy + .003, pz - .01, px + LN * .34, y + oy + .008, pz + .01, SSM); mv(X0 + .02, y + .003, zb - .001, X0 + LN * .95, y + .007, zb + .02, SSM, 0, f3); }
          pts.stay = [X0 + LN * .75 + ox, Y1 - .008 + oy, -.01, place];
        }
      }
      return rise;
    }
    let ext, back, xmin = -99, wallZ = .045, rise = 0, lookX = 0, yaw = -.42, w2 = W;
    const y0 = 0, B = 9;
    if (corner) {
      const a1 = W * .25, a2 = W * .75; face(node, a2, Hh, 0, 0, I, stay); face(low('', true), a1, Hh, 0, 0, [0, -a1, 0, -1], false);
      const f = grp(), z = .03; f(-z, -B, -B, B, 0, z, WALL); f(-z, Hh, -B, B, Hh + B, z, WALL); f(a2, 0, -.25, B, Hh, z, WALL); f(-z, 0, -B, .22, Hh, -a1, WALL); f(-.07, -.035, -a1 - .05, a2 + .05, .001, .07, STONE);
      ext = [0, a2, -a1]; back = -a1 - .35; xmin = 0; yaw = -.72; lookX = a2 * .4;
    } else if (bay) {
      const af = W * .7, a1 = Math.min(.5, W * .15), x0 = -af / 2, x1 = af / 2; face(node, af, Hh, x0, 0, I, stay); face(low('', true), a1, Hh, 0, 0, [x1, 0, 0, 1], false); face(low('', true), a1, Hh, 0, 0, [x0, -a1, 0, -1], false);
      const f = grp(); f(-B, -B, -a1 - .25, x0, B, -a1, WALL); f(x1, -B, -a1 - .25, B, B, -a1, WALL); f(x0, -B, -a1 - .25, x1, 0, -a1, WALL); f(x0, Hh, -a1 - .25, x1, B, -a1, WALL); f(x0 - .07, -.07, -a1, x1 + .07, 0, .07, STONE); f(x0 - .08, Hh, -a1, x1 + .08, Hh + .07, .08, STONE);
      ext = [x0, x1, -a1]; back = -a1 - .4; yaw = -.5;
    } else {
      const x0 = -W / 2, x1 = W / 2; rise = face(node, W, Hh, x0, 0, I, stay); const f = grp(), z = wallZ, H = Hh - rise;
      f(-B, -B, -.25, x0, arch ? H : Hh, z, WALL); f(x1, -B, -.25, B, arch ? H : Hh, z, WALL); if (!door) f(x0, -B, -.25, x1, 0, z, WALL);
      if (arch) grp()(-B, H, -.25, B, Math.round(W / 2 * 1000) + Math.min(.999, rise / 10), z, WALL, 4); else f(-B, Hh, -.25, B, B, z, WALL);
      if (door) grp()(-B, -.05, -2, B, -.0005, B, TILE); else f(x0 - .06, -.04, -.1, x1 + .06, 0, z + .05, STONE);
      ext = [x0, x1, 0]; back = -.5;
    }
    // split big groups, then bounds
    const out = []; for (const g of G) for (let i = 0; i < g.p.length; i += 12) out.push({ x: g.x, p: g.p.slice(i, i + 12) });
    const WI = 27, data = new Float32Array(WI * 4 * out.length);
    out.forEach((g, j) => {
      const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9], q = j * WI * 4;
      g.p.forEach((p, i) => { const hi = p[6] === 4 ? B : p[4]; [p[0], p[1], p[2]].forEach((v, n) => a[n] = Math.min(a[n], v)); [p[3], hi, p[5]].forEach((v, n) => b[n] = Math.max(b[n], v)); data.set([p[0], p[1], p[2], p[6], p[3], p[4], p[5], p[7]], q + 12 + i * 8); });
      data.set([...a.map(v => v - 1e-3), g.x[4] || 0, ...b.map(v => v + 1e-3), g.p.length, ...g.x.slice(0, 4)], q);
    });
    const wood = l.fn ? l.fn === 'w' : /wood/i.test(l.n) || has(/wood/i) || !!winCols.wood[l.col], C = winCols.wood[l.col] || winCols.pf[l.col] || (wood ? ['#8a4a1c', '#4a2109', '#b57036'] : ['#3b4346', '#22282a', '#666f72']);
    const lin = h => [1, 3, 5].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
    return { data, n: out.length, WI, W, H: Hh, ext, back, xmin, yaw, lookX, pts, wood, C: C.map(lin), door };
  }

  // camera that just holds the window with some wall around it
  function camera(sc, asp, dy, dp, side) {
    const yaw = sc.yaw + dy, pit = Math.max(-.35, Math.min(.5, .1 + dp)), [x0, x1, zb] = sc.ext, P = [], o1 = Math.max(.07, sc.H * .055) * 1.25; for (const x of [x0 - o1, x1 + o1 * .3]) for (const y of [-o1, sc.H]) for (const z of [0, zb]) P.push([x, y, z]);
    const D = [Math.sin(yaw) * Math.cos(pit), Math.sin(pit), Math.cos(yaw) * Math.cos(pit)], f = D.map(v => -v), r = [Math.cos(yaw), 0, -Math.sin(yaw)], u = [f[1] * -r[2] + 0, 0, 0]; u[0] = r[1] * f[2] - r[2] * f[1]; u[1] = r[2] * f[0] - r[0] * f[2]; u[2] = r[0] * f[1] - r[1] * f[0];
    const foc = 2.3, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; let t = [(x0 + x1) / 2, sc.H / 2, zb / 2], dist = 1;
    const proj = p => { const q = [p[0] - o[0], p[1] - o[1], p[2] - o[2]], z = dot(q, f); return [dot(q, r) / z * foc, dot(q, u) / z * foc]; }; let o;
    const place = () => o = t.map((v, i) => v + D[i] * dist);
    for (let n = 0; n < 40; n++) { place(); const q = P.map(proj), X = q.map(v => v[0]), Y = q.map(v => v[1]), hw = (Math.max(...X) - Math.min(...X)) / 2, hh = (Math.max(...Y) - Math.min(...Y)) / 2, mx = (Math.max(...X) + Math.min(...X)) / 2 + side * asp * .5, my = (Math.max(...Y) + Math.min(...Y)) / 2 - .004; dist *= Math.pow(Math.max(hw / (asp * .5 * (.88 - side)), hh / (.5 * .86)), .6); const s = dist / foc; t = t.map((v, i) => v + (r[i] * mx + u[i] * my) * s * .8); }
    place(); return { o, r, u, f, foc, proj: p => { const v = proj(p); return [.5 + v[0] / asp, .5 - v[1]]; } };
  }

  // renders and calls each(n) as the picture clears; resolves to true, or false when stopped or unavailable
  async function run(sc, cam, w, h, spp, each, alive, step = 1) {
    if (!init()) return false; w = Math.round(w); h = Math.round(h);
    if (size !== w + 'x' + h) { size = w + 'x' + h; cv.width = w; cv.height = h; tex?.forEach(t => gl.deleteTexture(t)); fb?.forEach(f => gl.deleteFramebuffer(f)); tex = []; fb = []; for (let i = 0; i < 2; i++) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); tex.push(t); fb.push(f); } }
    const D = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, D); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, sc.WI, sc.n, 0, gl.RGBA, gl.FLOAT, sc.data); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    const u = pT.u; let ok = true, cur = 0, px = new Float32Array(4);
    for (let i = 0; i < spp; i++) {
      if (dead || !alive()) { ok = false; break; }
      gl.viewport(0, 0, w, h); gl.useProgram(pT.p); gl.uniform1i(u('D'), 0); gl.uniform1i(u('A'), 1); gl.uniform2f(u('R'), w, h); gl.uniform3fv(u('ro0'), cam.o); gl.uniform3fv(u('cx'), cam.r); gl.uniform3fv(u('cy'), cam.u); gl.uniform3fv(u('cz'), cam.f); sc.C.forEach((c, i) => gl.uniform3fv(u('C' + i), c));
      gl.uniform1f(u('foc'), cam.foc); gl.uniform2f(u('ctr'), (sc.ext[0] + sc.ext[1]) / 2, sc.H / 2); gl.uniform1f(u('wk'), sc.C[0][0] > .7 ? 1 : 0); gl.uniform1f(u('rad'), Math.hypot(sc.W, sc.H) / 2); gl.uniform1f(u('back'), sc.back); gl.uniform1f(u('xmin'), sc.xmin); gl.uniform1f(u('woodK'), sc.wood ? 1 : 0); gl.uniform1i(u('N'), sc.n); gl.uniform1i(u('fr'), i);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, D); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[cur]); gl.bindFramebuffer(gl.FRAMEBUFFER, fb[1 - cur]); gl.drawArrays(gl.TRIANGLES, 0, 3); cur = 1 - cur;
      const last = i === spp - 1;
      if (last || (i > 1 && i % step === 0)) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(pS.p); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[cur]); gl.uniform1i(pS.u('A'), 1); gl.uniform1f(pS.u('k'), Math.min(26, 3 + i * .27)); gl.drawArrays(gl.TRIANGLES, 0, 3); each(i + 1, last); }
      if (!last) { if (document.hidden || Real.fast) { gl.bindFramebuffer(gl.FRAMEBUFFER, fb[cur]), gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, px); await new Promise(r => setTimeout(r)); } else await new Promise(r => requestAnimationFrame(r)); }
    }
    gl.deleteTexture(D); return ok;
  }

  // sizes and fittings drawn over the finished picture
  function notes(X, l, sc, cam, W, H, side) {
    const S = (a, b, c) => { const p = cam.proj([a, b, c]); return [p[0] * W, p[1] * H]; }, [x0, x1] = sc.ext, o = Math.max(.07, sc.H * .055), z = .05;
    const ln = (p, q, nx, ny, s, rot) => { for (const [c, w] of [['rgba(255,255,255,.85)', 3.6], ['#c4201a', 1.6]]) { X.strokeStyle = c; X.lineWidth = w; X.beginPath(); X.moveTo(...p); X.lineTo(...q); for (const e of [p, q]) { X.moveTo(e[0] - nx * 4, e[1] - ny * 4); X.lineTo(e[0] + nx * 4, e[1] + ny * 4); } X.stroke(); } X.save(); X.translate((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); X.rotate(rot); X.font = '600 12px Inter,sans-serif'; X.textAlign = 'center'; const w = X.measureText(s).width + 12; X.fillStyle = 'rgba(255,255,255,.94)'; X.beginPath(); X.roundRect(-w / 2, -9, w, 18, 5); X.fill(); X.fillStyle = '#10292b'; X.fillText(s, 0, 4.2); X.restore(); };
    const a = S(x0, -o, z), b = S(x1, -o, z); ln(a, b, 0, 1, l.w + ' ' + l.u, Math.atan2(b[1] - a[1], b[0] - a[0]));
    const L = sc.xmin === 0 ? [S(0, 0, sc.ext[2]), S(0, sc.H, sc.ext[2])].map(p => [p[0] - 14, p[1]]) : [S(x0 - o, 0, z), S(x0 - o, sc.H, z)]; ln(L[0], L[1], 1, 0, l.h + ' ' + l.u, -Math.PI / 2 + Math.atan2(L[1][0] - L[0][0], L[0][1] - L[1][1]));
    winParts(l).filter(p => catImg[p[1]]).forEach((p, i) => {
      const im = catImg[p[1]], e = 56, cx = W - 40, cy = 38 + i * 92, q = Math.min(e / im.width, e / im.height) * .86, t = sc.pts[p[1]];
      if (t) { const g = t[3], v = g[4] ? S(t[0], g[2] * t[1] + g[3] * t[2] + g[0], -g[3] * t[1] + g[2] * t[2] + g[1]) : S(g[2] * t[0] + g[3] * t[2] + g[0], t[1], -g[3] * t[0] + g[2] * t[2] + g[1]); for (const [c, w] of [['rgba(255,255,255,.85)', 3], ['#c4201a', 1.2]]) { X.strokeStyle = c; X.lineWidth = w; X.beginPath(); X.moveTo(...v); X.lineTo(cx - e / 2, cy); X.stroke(); } X.fillStyle = '#c4201a'; X.beginPath(); X.arc(v[0], v[1], 2.8, 0, 7); X.fill(); }
      X.fillStyle = 'rgba(255,255,255,.96)'; X.beginPath(); X.roundRect(cx - 38, cy - e / 2 - 4, 76, p[3] ? 90 : 78, 8); X.fill(); X.drawImage(im, cx - im.width * q / 2, cy - im.height * q / 2, im.width * q, im.height * q); X.fillStyle = '#10292b'; X.font = '600 10.5px Inter,sans-serif'; X.textAlign = 'center'; X.fillText(p[2], cx, cy + e / 2 + 9); X.fillText(p[3], cx, cy + e / 2 + 21);
    });
  }

  let live = 0, pdf = false, slow = 1; // slow: smaller picture on weak phones
  return {
    fast: false, get ok() { return init(); },
    // the live view in the form: draws into canvas s as it clears
    show(s, l, W, H, d, dy = 0, dp = 0, spp = 90) {
      const id = ++live; if (pdf || !init()) return; const sc = build(l), side = winParts(l).length ? .2 : 0, cam = camera(sc, W / H, dy, dp, side), q = Math.min(d, 2) * slow, sm = spp < 10;
      let t0 = 0; return run(sc, cam, W * q * (sm ? .5 : 1), H * q * (sm ? .5 : 1), spp, n => { if (id !== live) return; if (!sm) { if (n < 6) t0 = performance.now(); else if (n > 20 && t0 && slow === 1 && (performance.now() - t0) / (n - 4) > 220) slow = .6; } s.width = W * d; s.height = H * d; const X = s.getContext('2d'); X.scale(d, d); X.imageSmoothingQuality = 'high'; X.drawImage(cv, 0, 0, W, H); notes(X, l, sc, cam, W, H, side); }, () => id === live && !pdf, sm ? 1 : 3);
    },
    // a finished still for the PDF, or null
    async still(l, W, H, q = 2, spp = 110) {
      live++; pdf = true; try { if (!init()) return null; const sc = build(l), side = winParts(l).length ? .2 : 0, cam = camera(sc, W / H, 0, 0, side), c = document.createElement('canvas'); let ok = await run(sc, cam, W * q, H * q, spp, (n, last) => { if (!last) return; c.width = W * q; c.height = H * q; const X = c.getContext('2d'); X.drawImage(cv, 0, 0); X.scale(q, q); notes(X, l, sc, cam, W, H, side); }, () => true, 1e9); return ok ? c : null; } catch (e) { return null; } finally { pdf = false; }
    }, stop() { live++; }
  };
})();
