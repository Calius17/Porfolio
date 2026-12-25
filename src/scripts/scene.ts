const F = `precision highp float;uniform vec2 R;uniform float t,n;uniform vec3 Z,H,S,L;uniform vec2 sun,moon;uniform float ripCount;uniform vec4 rip[5];uniform float wakeCount;uniform vec4 wake[16];uniform vec2 hover;uniform float hoverAmt;uniform float bird,birdCount;uniform float cam,dark;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*no(p);p*=2.03;a*=.5;}return v;}
float box(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
vec3 scene(vec2 u){float A=R.x/R.y;
vec3 c=mix(H,Z,pow(clamp(u.y/.6,0.,1.),.65));
float cl=smoothstep(.45,.85,fb(vec2(u.x*2.+t*.008,u.y*11.)));c=mix(c,mix(H,L,.4),cl*.3*smoothstep(0.,.15,u.y)*smoothstep(.55,.2,u.y));
vec2 g=floor(u*R.y/3.);c+=n*step(.997,h(g))*smoothstep(.6,.1,length(fract(u*R.y/3.)-.5))*(.4+.4*sin(t+h(g+3.)*30.))*smoothstep(.05,.3,u.y);
float ds=length(u-sun),dm=length(u-moon);
c+=vec3(1.,.66,.38)*exp(-ds*7.)*.55*(1.-n);c=mix(c,vec3(1.,.93,.8),smoothstep(.038,.034,ds)*(1.-n));
c+=vec3(.55,.66,.95)*exp(-dm*14.)*.3*(.25+.75*n);c=mix(c,vec3(.95,.95,.92)*(.96+.06*fb(u*90.)),smoothstep(.030,.027,dm)*(.35+.65*n));
for(int j=0;j<2;j++){float q=t/(5.+float(j)*3.)+float(j)*.47,id=floor(q),a=fract(q)*4.;if(a<1.){vec2 o=vec2((h(vec2(id,j))-.3)*A*.8,.42+.16*h(vec2(j,id))),dir=normalize(vec2(-1.,-.42)),v=u-(o+dir*a*.45);float back=-dot(v,dir),side=abs(v.x*dir.y-v.y*dir.x);
c+=vec3(.85,.9,1.)*n*step(0.,back)*smoothstep(.14,0.,back)*smoothstep(.0022,0.,side)*sin(a*3.1416)*step(.14,u.y);}}
for(int i=0;i<3;i++){float k=float(i);float y=(.13-.035*k)*fb(vec2(u.x*(2.2+k)+k*7.,k))*(1.-.6*smoothstep(-.1,.4*A,u.x))+.012-.004*k;
c=mix(c,mix(H,S,.3+.3*k),smoothstep(y+.002,y,u.y));}
float s=min(.27,A*.34);vec2 p=(u-vec2(A*.2,-.012))/s;float x=abs(p.x),y=p.y,e=1.5/(s*R.y);
float px=x-.34+y*.035,w=.047-.012*y;
float d=box(vec2(px,y-.46),vec2(w,.48));
float lx=x-.34;float legs=min(box(vec2(abs(lx)-.13,y-.17),vec2(.024-.006*y,.19)),min(box(vec2(lx,y-.31),vec2(.175,.017)),box(vec2(lx,y-.16),vec2(.165,.012))));
d=min(d,legs);d=min(d,box(vec2(p.x,y-.68),vec2(.49,.028)));d=min(d,box(vec2(p.x,y-.79),vec2(.03,.09)));
float yy=y-.11*p.x*p.x*p.x*p.x*2.2-.035*p.x*p.x;d=min(d,box(vec2(p.x,yy-.875),vec2(.55+(yy-.875)*.6,.03)));
float roof=box(vec2(p.x,yy-.945),vec2(.6+(yy-.945)*1.4,.038));
float round_=clamp((px*sign(p.x))/w,-1.,1.);float lit=.62+.38*sqrt(max(0.,1.-(round_-.35)*(round_-.35)));
vec3 red=mix(vec3(.70,.19,.09),vec3(.17,.045,.06),n*.8)*(y<.64?lit:.9);
red*=1.-.22*smoothstep(.012,0.,abs(y-.648))-.2*smoothstep(.02,0.,abs(yy-.838));
red=mix(red,vec3(.05,.045,.04),smoothstep(.12,.02,y+.02*no(p*40.)));
red+=L*.18*smoothstep(.012,0.,abs(px*sign(p.x)-w*.8))*step(y,.66);
c=mix(c,red,smoothstep(e,-e,d));
c=mix(c,vec3(.045,.035,.042)+L*.12*smoothstep(.015,.035,yy-.945),smoothstep(e,-e,roof));
float tab=box(vec2(p.x,y-.775),vec2(.062,.07));c=mix(c,vec3(.72,.56,.28)*(1.-n*.55),smoothstep(e,-e,tab));c=mix(c,vec3(.05,.05,.09),smoothstep(e,-e,tab+.014));
return c;}
void main(){float A=R.x/R.y;vec2 u=vec2(gl_FragCoord.x-.5*R.x,gl_FragCoord.y-.4*R.y)/R.y;vec2 fc=vec2(A*.2,.12);u=(u-fc)*(1.+.055*cam)+fc;vec3 c;
if(u.y>0.){c=scene(u);if(bird>.001){for(int i=0;i<5;i++){if(float(i)>=birdCount)break;
float fi=float(i);float rank=ceil(fi*.5);float side=mod(fi,2.);
float cyc=fract(t/17.+.18);float p=(cyc-rank*.008)/.36;
if(p>0.&&p<1.){
float fade=smoothstep(0.,.12,p)*smoothstep(1.,.9,p);
float bx=mix(-A*.62-.15,A*.62+.15,p)-.045*rank;
float by=.30+.05*sin(p*3.1416)+.016*sin(t*.5+fi)+(side<.5?1.:-1.)*.018*rank;
vec2 bp=(u-vec2(bx,by))/.014;
float flap=sin(t*7.+fi*1.7+p*3.)*.6;
float curve=(.15+.55*flap)*(abs(bp.x)-.35*bp.x*bp.x);
float thick=.085*(1.-.55*clamp(abs(bp.x),0.,1.));
float wings=smoothstep(thick,thick*.35,abs(bp.y-curve))*smoothstep(1.08,.72,abs(bp.x));
float bodyM=smoothstep(.8,.2,length(vec2(bp.x/.18,bp.y/.22)));
c=mix(c,vec3(.05,.055,.09),max(wings,bodyM)*.62*fade*bird);
}}}}
else{float d=-u.y;vec2 q=vec2(u.x/(d+.06),1./(d+.06));
float rw=0.;float rg=0.;for(int i=0;i<5;i++){if(float(i)>=ripCount)break;vec4 rp=rip[i];float age=t-rp.w;if(age>0.&&age<3.2){float p=age/3.2;float r=length(q-rp.xy);float front=.018+.34*(1.-pow(1.-p,2.));float x=r-front;float wd=.05+.11*p;float env=smoothstep(0.,.22,age)*pow(1.-p,1.5)*rp.z;float band=exp(-(x*x)/(wd*wd));rw+=env*sin(x*19.-.4)*band;rg+=env*exp(-(x*x)/(wd*wd*1.8))*(.55+.45*sin(q.y*34.+q.x*18.+t*2.2));}}
for(int i=0;i<16;i++){if(float(i)>=wakeCount)break;vec4 wp=wake[i];float age=t-wp.w;if(age>0.&&age<.72){float p=age/.72;float r=length(q-wp.xy);float front=.014+.24*(1.-pow(1.-p,2.3));float x=r-front;float wd=.028+.068*p;float env=smoothstep(0.,.055,age)*pow(1.-p,1.35)*wp.z;float band=exp(-(x*x)/(wd*wd));rw+=env*sin(x*24.-.5)*band*1.5;rg+=env*exp(-(x*x)/(wd*wd*1.8))*(.55+.45*sin(q.y*36.+q.x*19.+t*2.6+wp.x*11.))*2.1;}}
if(hoverAmt>.001){vec2 hq=q-hover;float hr=length(hq);float hf=exp(-(hr*hr)/.016);float hb=exp(-(hr*hr)/.03);float hp=smoothstep(-.25,.75,sin(hr*52.-t*5.2));rw+=hoverAmt*hf*(sin(hr*46.-t*4.6)+.3*sin(hr*88.-t*6.4))*.58;rg+=hoverAmt*hb*(.4+.6*hp)*(.55+.45*sin(q.y*34.+q.x*18.+t*2.4))*1.2;}
float w=no(q*vec2(3.,5.)+vec2(t*.2,t*.9))+.5*no(q*vec2(7.,11.)-t*.7)-.75;
vec2 m=vec2(u.x+w*.025*d+rw*.01,d+w*(.008+.09*d)+rw*.0035);m.y=max(m.y,.001);
c=mix(scene(m),S,clamp(.22+d*1.5,0.,.82));c+=w*.05*H;
vec2 l=n>.5?moon:sun;float col=exp(-abs(u.x-l.x+w*.04)/(.015+d*.16));
c+=L*col*smoothstep(.08,.5,w+.12*sin(q.y*9.+t*2.))*.9;
c+=mix(H,L,.5)*rg*.085;c=mix(c,H,exp(-d*70.)*.5);c=mix(c,vec3(.024,.043,.082),dark*.46);}
c*=1.-.22*pow(length((gl_FragCoord.xy/R-.5)*1.25),3.);c+=(h(gl_FragCoord.xy)-.5)*.018;
gl_FragColor=vec4(c,1.);}`;

const VERTEX_SHADER = "attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}";

// hour, zenith, horizon, sea, light
const K: readonly (readonly [number, string, string, string, string])[] = [
  [0, "050b1c", "1d3154", "050d1c", "b9ccf5"],
  [5, "1a2650", "8a6284", "101c33", "e8b6b0"],
  [6.5, "4a6597", "f4b490", "1f3852", "ffd2a6"],
  [12, "2f6da8", "c3dbe4", "14506b", "fff3d8"],
  [17, "39558c", "f6bd8a", "1f415c", "ffd19a"],
  [18.7, "232a56", "e5785a", "1a1b36", "ffa670"],
  [21, "070f26", "2b4470", "071428", "c6d6fa"],
  [24, "050b1c", "1d3154", "050d1c", "b9ccf5"],
];

const rgb = (x: string): [number, number, number] =>
  [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ];

type UniformName =
  | "R"
  | "t"
  | "n"
  | "Z"
  | "H"
  | "S"
  | "L"
  | "sun"
  | "moon"
  | "ripCount"
  | "rip"
  | "wakeCount"
  | "wake"
  | "hover"
  | "hoverAmt"
  | "bird"
  | "birdCount"
  | "cam"
  | "dark";

function colorAlpha(color: string): number {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return 0;
  const parts = (match[1] ?? "").split(/[,\s/]+/).filter(Boolean);
  if (parts.length < 4) return 1;
  const alpha = parseFloat(parts[3] ?? "1");
  return Number.isFinite(alpha) ? alpha : 1;
}

/**
 * The canvas is fully covered when every viewport sample point sits over an
 * opaque element above it (for example an editorial section after its
 * 140px transparent-to-ink gradient, or a full-screen overlay).
 */
function computeCovered(): boolean {
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (width <= 0 || height <= 0) return true;

  const points: Array<readonly [number, number]> = [];
  for (const x of [1, width / 2, width - 1]) {
    for (const y of [1, height / 2, height - 1]) {
      points.push([x, y]);
    }
  }

  for (const [x, y] of points) {
    let el: Element | null = document.elementFromPoint(x, y);
    let covered = false;
    while (el && el !== document.body && el !== document.documentElement) {
      // The opening and tide layers are transient; keep drawing underneath them
      // so the scene is ready when they fade away.
      if (el.classList.contains("backdrop") || el.closest(".intro, .tide")) break;
      const style = getComputedStyle(el);
      if (colorAlpha(style.backgroundColor) >= 0.95) {
        covered = true;
        break;
      }
      if (
        style.backgroundImage.includes("gradient") &&
        el.matches("section, .site-footer")
      ) {
        const rect = el.getBoundingClientRect();
        if (y - rect.top >= 140) {
          covered = true;
          break;
        }
      }
      el = el.parentElement;
    }
    if (!covered) return false;
  }
  return true;
}

let booted = false;

export function initScene(): void {
  if (booted) return;
  booted = true;

  const canvas = document.querySelector<HTMLCanvasElement>("[data-scene-canvas]");
  const root = document.querySelector<HTMLElement>("[data-backdrop]");
  if (!canvas) return;

  const gl = canvas.getContext("webgl");
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const calm = root?.classList.contains("backdrop--calm") ?? false;

  let T = 18.2;
  let goal: number | null = null;
  let auto = !still;
  const U: Partial<Record<UniformName, WebGLUniformLocation | null>> = {};

  let draw: (ms?: number) => void = () => {};
  let ready = false;

  // Water ripples: up to five slots on desktop, two on phones.
  const RIP_SLOTS = 5;
  const rippleData = new Float32Array(RIP_SLOTS * 4);
  for (let i = 0; i < RIP_SLOTS; i++) rippleData[i * 4 + 3] = -1e6;
  let ripNext = 0;
  const rippleCount = (): number => (window.innerWidth <= 700 ? 2 : RIP_SLOTS);

  // Hover stroke: a ring buffer of points along the pointer path plus a soft
  // local ripple field around the cursor. The wake buffer is off at phone widths.
  const WAKE_SLOTS = 16;
  const wakeData = new Float32Array(WAKE_SLOTS * 4);
  for (let i = 0; i < WAKE_SLOTS; i++) wakeData[i * 4 + 3] = -1e6;
  let wakeNext = 0;
  let hoverX = 0;
  let hoverY = 0;
  let hoverAmt = 0;
  let hoverTarget = 0;
  const wakeCount = (): number => (window.innerWidth <= 700 ? 0 : WAKE_SLOTS);

  // Scroll camera: eased towards the gate and darkens the water as the hero leaves.
  const scrollCam = !!document.querySelector("#work");
  let cam = 0;
  let dark = 0;
  let camTarget = 0;
  let darkTarget = 0;
  let lastMs: number | null = null;
  const smoothstep = (a: number, b: number, x: number): number => {
    const v = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return v * v * (3 - 2 * v);
  };
  const updateScroll = (): void => {
    if (still || !scrollCam) {
      camTarget = 0;
      darkTarget = 0;
      return;
    }
    const hero = document.querySelector<HTMLElement>(".hero");
    const heroH = hero?.offsetHeight ?? innerHeight * 0.88;
    const p = Math.min(1, Math.max(0, scrollY / Math.max(1, heroH * 0.9)));
    camTarget = smoothstep(0, 1, p);
    darkTarget = smoothstep(0.15, 1, p);
  };
  updateScroll();
  cam = camTarget;
  dark = darkTarget;

  if (gl) {
    const pr = gl.createProgram();
    ready = pr !== null;
    if (pr) {
      const shaders: Array<[number, string]> = [
        [35633, VERTEX_SHADER],
        [35632, F],
      ];
      for (const [kind, src] of shaders) {
        const s = gl.createShader(kind);
        if (!s) {
          ready = false;
          break;
        }
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, 35713)) {
          console.error(gl.getShaderInfoLog(s));
          ready = false;
          break;
        }
        gl.attachShader(pr, s);
      }
      if (ready) {
        gl.linkProgram(pr);
        if (!gl.getProgramParameter(pr, 35714)) {
          console.error(gl.getProgramInfoLog(pr));
          ready = false;
        }
      }
    }

    if (ready && pr) {
      gl.useProgram(pr);
      gl.bindBuffer(34962, gl.createBuffer());
      gl.bufferData(
        34962,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        35044,
      );
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, 5126, false, 0, 0);
      for (const k of [
        "R",
        "t",
        "n",
        "Z",
        "H",
        "S",
        "L",
        "sun",
        "moon",
        "ripCount",
        "wakeCount",
        "hover",
        "hoverAmt",
        "bird",
        "birdCount",
        "cam",
        "dark",
      ] as const) {
        U[k] = gl.getUniformLocation(pr, k);
      }
      U.rip =
        gl.getUniformLocation(pr, "rip[0]") ??
        gl.getUniformLocation(pr, "rip");
      U.wake =
        gl.getUniformLocation(pr, "wake[0]") ??
        gl.getUniformLocation(pr, "wake");
      root?.setAttribute("data-scene", "ready");
    } else {
      ready = false;
    }

    if (!ready) {
      root?.setAttribute("data-scene", "fallback");
      canvas.hidden = true;
    }

    if (ready) {
      draw = (ms?: number): void => {
        const k = Math.min(devicePixelRatio, 1.5);
        const W = (innerWidth * k) | 0;
        const Ht = (innerHeight * k) | 0;
        if (canvas.width !== W || canvas.height !== Ht) {
          canvas.width = W;
          canvas.height = Ht;
          gl.viewport(0, 0, W, Ht);
        }
        if (auto) T = (T + (calm ? 0.0007 : 0.0025)) % 24;
        else if (goal !== null) {
          const d = ((goal - T + 36) % 24) - 12;
          T = (T + d * 0.035 + 24) % 24;
        }
        let i = K.findIndex((x) => x[0] > T);
        if (i < 0) i = K.length - 1;
        const a = K[i - 1] ?? K[K.length - 2]!;
        const b = K[i] ?? K[K.length - 1]!;
        const f = (T - a[0]) / (b[0] - a[0]);
        (["Z", "H", "S", "L"] as const).forEach((u, j) => {
          const channel = (j + 1) as 1 | 2 | 3 | 4;
          const x = rgb(a[channel]);
          const y = rgb(b[channel]);
          gl.uniform3fv(
            U[u] ?? null,
            x.map((v, q) => v + (y[q]! - v) * f),
          );
        });
        const now = performance.now();
        const dt =
          lastMs === null ? 0 : Math.min(0.05, Math.max(0, (now - lastMs) / 1000));
        lastMs = now;
        if (!still) {
          const ease = 1 - Math.exp(-dt * 5.5);
          cam += (camTarget - cam) * ease;
          dark += (darkTarget - dark) * ease;
          hoverAmt += (hoverTarget - hoverAmt) * (1 - Math.exp(-dt * 6.5));
        }
        gl.uniform1f(U.cam ?? null, still ? 0 : cam);
        gl.uniform1f(U.dark ?? null, still ? 0 : dark);
        gl.uniform1f(U.hoverAmt ?? null, still ? 0 : hoverAmt);
        gl.uniform2f(U.hover ?? null, hoverX, hoverY);
        gl.uniform1f(U.wakeCount ?? null, still ? 0 : wakeCount());
        gl.uniform4fv(U.wake ?? null, wakeData);
        const asp = W / Ht;
        const pos = (p: number): [number, number] => [
          asp * (asp < 1 ? 0.05 + 0.4 * p : -0.05 + 0.5 * p),
          Math.sin(p * Math.PI) * (asp < 1 ? 0.27 : 0.42) - 0.04,
        ];
        const sp = (T - 5.5) / 13.5;
        const mp = ((T - 17.5 + 24) % 24) / 13;
        gl.uniform2fv(U.sun ?? null, sp > 0 && sp < 1 ? pos(sp) : [9, 9]);
        gl.uniform2fv(U.moon ?? null, mp < 1 ? pos(mp) : [9, 9]);
        gl.uniform2f(U.R ?? null, W, Ht);
        gl.uniform1f(U.t ?? null, (ms || 0) / 1000);
        gl.uniform1f(
          U.n ?? null,
          T < 5
            ? 1
            : T < 6.5
              ? (6.5 - T) / 1.5
              : T > 19.8
                ? 1
                : T > 18.5
                  ? (T - 18.5) / 1.3
                  : 0,
        );
        const smooth = (a: number, b: number, x: number): number => {
          const v = Math.min(1, Math.max(0, (x - a) / (b - a)));
          return v * v * (3 - 2 * v);
        };
        const bump = (x: number, a: number, b: number, c: number, d: number): number =>
          smooth(a, b, x) * (1 - smooth(c, d, x));
        const birds = still
          ? 0
          : Math.max(bump(T, 5.1, 5.9, 6.7, 7.6), bump(T, 17.0, 17.8, 18.6, 19.4));
        gl.uniform1f(U.bird ?? null, birds);
        gl.uniform1f(U.birdCount ?? null, window.innerWidth <= 700 ? 3 : 5);
        gl.uniform1f(U.ripCount ?? null, rippleCount());
        gl.uniform4fv(U.rip ?? null, rippleData);
        gl.drawArrays(4, 0, 3);
      };
    }
  } else {
    root?.setAttribute("data-scene", "fallback");
    canvas.hidden = true;
  }

  const btns = [...document.querySelectorAll<HTMLButtonElement>("button")];
  const A = document.querySelector<HTMLButtonElement>("#auto");
  A?.setAttribute("aria-pressed", String(auto));
  for (const b of btns) {
    if (b !== A) b.setAttribute("aria-pressed", "false");
  }
  btns.forEach((b) => {
    b.onclick = () => {
      if (b === A) {
        auto = !auto && !still;
      } else {
        auto = false;
        goal = Number(b.dataset.h);
        if (still) {
          T = goal;
          draw(0);
        }
      }
      btns.forEach((o) =>
        o.setAttribute(
          "aria-pressed",
          o === A ? String(auto) : String(o === b && b !== A),
        ),
      );
    };
  });

  if (!ready) return;

  let active = false;
  let raf = 0;
  let intersecting = true;
  let covered = false;

  const frame = (ms: number): void => {
    raf = 0;
    if (!active) return;
    draw(ms);
    raf = requestAnimationFrame(frame);
  };

  const shouldRun = (): boolean =>
    !still && !document.hidden && intersecting && !covered;

  const sync = (): void => {
    if (still) return;
    const next = shouldRun();
    if (next === active) return;
    active = next;
    if (active) {
      draw(performance.now());
      if (!raf) raf = requestAnimationFrame(frame);
    } else {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      // Do not keep a stale hover ring when drawing resumes later.
      hoverAmt = 0;
      hoverTarget = 0;
    }
  };

  if (still) {
    draw(0);
  } else {
    covered = computeCovered();
    if (shouldRun()) {
      active = true;
      draw(0);
      raf = requestAnimationFrame(frame);
    }
  }

  document.addEventListener("visibilitychange", sync);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        intersecting = entry.isIntersecting && entry.intersectionRatio > 0;
        sync();
      },
      { threshold: [0, 1] },
    );
    observer.observe(canvas);
  }

  let coverageQueued = false;
  const queueCoverageCheck = (): void => {
    if (coverageQueued) return;
    coverageQueued = true;
    requestAnimationFrame(() => {
      coverageQueued = false;
      const next = computeCovered();
      if (next !== covered) {
        covered = next;
        sync();
      }
    });
  };

  // Clicks/taps drop a large ripple; pointer strokes leave a soft wake trail.
  if (!still) {
    const seaPoint = (x: number, y: number): [number, number] | null => {
      const W = innerWidth;
      const H = innerHeight;
      if (W <= 0 || H <= 0) return null;
      const ux0 = (x - W * 0.5) / H;
      const uy0 = 0.6 - y / H;
      const A = W / H;
      const fx = A * 0.2;
      const fy = 0.12;
      const z = 1 + 0.055 * cam;
      const ux = (ux0 - fx) * z + fx;
      const uy = (uy0 - fy) * z + fy;
      if (uy >= -0.004) return null;
      const d = -uy;
      return [ux / (d + 0.06), 1 / (d + 0.06)];
    };
    const overUi = (target: EventTarget | null): boolean =>
      target instanceof Element &&
      !!target.closest(
        "a,button,input,textarea,select,label,.row,.time,.intro,.tide",
      );
    const spawnRipple = (x: number, y: number, strength: number): boolean => {
      const p = seaPoint(x, y);
      if (!p) return false;
      const count = rippleCount();
      const slot = ripNext % count;
      ripNext++;
      const o = slot * 4;
      rippleData[o] = p[0];
      rippleData[o + 1] = p[1];
      rippleData[o + 2] = strength;
      rippleData[o + 3] = performance.now() / 1000;
      return true;
    };

    window.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (overUi(e.target)) return;
        const strength = e.pointerType === "mouse" ? 0.8 : 0.95;
        if (spawnRipple(e.clientX, e.clientY, strength) && !active) sync();
      },
      { passive: true },
    );

    let lastWake = 0;
    let lastWakeX = 0;
    let lastWakeY = 0;
    const sampleWake = (
      p: [number, number],
      x: number,
      y: number,
      now: number,
    ): void => {
      const count = wakeCount();
      if (count <= 0) return;
      const slot = wakeNext % count;
      wakeNext++;
      const o = slot * 4;
      const dist = Math.hypot(x - lastWakeX, y - lastWakeY);
      wakeData[o] = p[0];
      wakeData[o + 1] = p[1];
      wakeData[o + 2] = 0.22 + Math.min(0.22, dist * 0.004);
      wakeData[o + 3] = now / 1000;
      lastWake = now;
      lastWakeX = x;
      lastWakeY = y;
    };
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        if (covered || overUi(e.target)) {
          hoverTarget = 0;
          return;
        }
        const p = seaPoint(e.clientX, e.clientY);
        if (!p) {
          hoverTarget = 0;
          return;
        }
        hoverTarget = 1;
        hoverX = p[0];
        hoverY = p[1];
        const now = performance.now();
        if (now - lastWake >= 42) sampleWake(p, e.clientX, e.clientY, now);
      },
      { passive: true },
    );
    window.addEventListener(
      "pointerout",
      (e) => {
        if (!e.relatedTarget) hoverTarget = 0;
      },
      { passive: true },
    );
    window.addEventListener("blur", () => {
      hoverTarget = 0;
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      hoverTarget = 0;
      updateScroll();
      queueCoverageCheck();
    },
    { passive: true },
  );
  window.addEventListener("resize", () => {
    hoverAmt = 0;
    hoverTarget = 0;
    updateScroll();
    if (still) draw(0);
    queueCoverageCheck();
  });
}
