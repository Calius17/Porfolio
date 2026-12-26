const F = `precision highp float;uniform vec2 R;uniform float t,n;uniform vec3 Z,H,S,L;uniform vec2 sun,moon;uniform float ripCount;uniform vec4 rip[5];uniform float wakeCount;uniform vec4 wake[16];uniform vec2 hover;uniform float hoverAmt;uniform float bird,birdCount;uniform float cam,dark;uniform float oct;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){if(float(i)>=oct)break;v+=a*no(p);p*=2.03;a*=.5;}return v;}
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

const rgb8 = (x: string): [number, number, number] => [
  parseInt(x.slice(0, 2), 16),
  parseInt(x.slice(2, 4), 16),
  parseInt(x.slice(4, 6), 16),
];

// Accent keyframes share the scene clock. Night/Dawn/Day/Dusk hit the exact
// palette stops at the time-control hours (6, 12, 18.3, 22) and drift with
// the sky keyframes above.
const ACCENT_K: readonly (readonly [number, string])[] = [
  [0, "a9c4ff"],
  [5, "a9c4ff"],
  [6, "f4b8b4"],
  [6.5, "f4b8b4"],
  [12, "a8e1ee"],
  [18.3, "ff9b73"],
  [18.7, "ff9b73"],
  [21, "a9c4ff"],
  [24, "a9c4ff"],
];

function accentAt(time: number): [number, number, number] {
  let i = ACCENT_K.findIndex((x) => x[0] > time);
  if (i < 0) i = ACCENT_K.length - 1;
  const a = ACCENT_K[i - 1] ?? ACCENT_K[ACCENT_K.length - 2]!;
  const b = ACCENT_K[i] ?? ACCENT_K[ACCENT_K.length - 1]!;
  const f = (time - a[0]) / (b[0] - a[0]);
  const x = rgb8(a[1]);
  const y = rgb8(b[1]);
  return [
    Math.round(x[0] + (y[0] - x[0]) * f),
    Math.round(x[1] + (y[1] - x[1]) * f),
    Math.round(x[2] + (y[2] - x[2]) * f),
  ];
}

const hex2 = (n: number): string =>
  Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");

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
  | "dark"
  | "oct";

function colorAlpha(color: string): number {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return 0;
  const parts = (match[1] ?? "").split(/[,\s/]+/).filter(Boolean);
  if (parts.length < 4) return 1;
  const alpha = parseFloat(parts[3] ?? "1");
  return Number.isFinite(alpha) ? alpha : 1;
}

type CoverInterval = readonly [number, number];

/**
 * Build coverage intervals in document coordinates during layout refreshes
 * (init, width/orientation changes, font/image load), never inside the frame
 * loop. Sections and the footer fade to opaque ink 140px after their top edge;
 * solid opaque elements count from their top edge. A region after the last
 * footer/section (safe-area padding, overscroll) is also covered.
 */
function buildCoverIntervals(
  nodes: readonly HTMLElement[],
  scrollTop: number,
): CoverInterval[] {
  const intervals: CoverInterval[] = [];
  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    const top = rect.top + scrollTop;
    const bottom = rect.bottom + scrollTop;
    if (bottom <= top) continue;
    const style = getComputedStyle(el);
    if (colorAlpha(style.backgroundColor) >= 0.95) {
      intervals.push([top, bottom]);
    } else if (style.backgroundImage.includes("gradient")) {
      intervals.push([top + 140, bottom]);
    }
  }
  return intervals;
}

function coveredAt(
  docY: number,
  intervals: readonly CoverInterval[],
  tail: number,
): boolean {
  if (docY > tail) return true;
  for (const [top, bottom] of intervals) {
    if (docY >= top && docY <= bottom) return true;
  }
  return false;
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

  // Phones include landscape iPhones (coarse pointer, short viewport height).
  const phoneQuery = matchMedia(
    "(max-width: 700px), (hover: none) and (pointer: coarse) and (max-height: 500px)",
  );
  const orientationQuery = matchMedia("(orientation: portrait)");

  let phone = phoneQuery.matches;
  let portrait = orientationQuery.matches;
  let viewportWidth = window.innerWidth;
  let cssW = 0;
  let cssH = 0;
  let bufW = 0;
  let bufH = 0;
  let octaves = phone ? 3 : 5;
  let rippleSlots = phone ? 2 : 5;
  let wakeSlots = phone ? 0 : 16;
  let birdSlots = phone ? 3 : 5;

  // Remember an explicit time-of-day choice; otherwise Auto begins at the
  // visitor's local clock time.
  const TIME_KEY = "taturag-time";
  const TIME_HOURS = [6, 12, 18.3, 22] as const;
  const localHour = (): number => {
    const now = new Date();
    return (
      (now.getHours() +
        now.getMinutes() / 60 +
        now.getSeconds() / 3600 +
        now.getMilliseconds() / 3600000) %
      24
    );
  };
  let savedTime: string | null = null;
  try {
    savedTime = localStorage.getItem(TIME_KEY);
  } catch {
    // Storage can be unavailable; fall back to local time and Auto.
  }
  const savedManual =
    savedTime !== null && TIME_HOURS.some((h) => String(h) === savedTime)
      ? Number(savedTime)
      : null;
  let paused = false;
  let sync: () => void = () => {};
  let T = savedManual ?? localHour();
  let goal: number | null = savedManual;
  let auto = !still && savedManual === null;
  const U: Partial<Record<UniformName, WebGLUniformLocation | null>> = {};

  // Keep the page's accent palette in step with the scene clock. Only touch
  // CSS variables when the colour changes noticeably (3+ in an 8-bit channel),
  // except at exact keyframe arrivals.
  const themeRoot = document.documentElement;
  let themeHex = "";
  let themeRgb: readonly [number, number, number] | null = null;
  const applyTheme = (time: number, force = false): void => {
    const [r, g, b] = accentAt(time);
    const hex = `#${hex2(r)}${hex2(g)}${hex2(b)}`;
    if (hex === themeHex) return;
    if (
      !force &&
      themeRgb &&
      Math.max(
        Math.abs(r - themeRgb[0]),
        Math.abs(g - themeRgb[1]),
        Math.abs(b - themeRgb[2]),
      ) < 3
    ) {
      return;
    }
    themeHex = hex;
    themeRgb = [r, g, b];
    themeRoot.style.setProperty("--accent", hex);
    themeRoot.style.setProperty("--line", `${hex}33`);
    themeRoot.style.setProperty("--accent-soft", `${hex}99`);
  };
  applyTheme(T, true);

  const motionBtn =
    document.querySelector<HTMLButtonElement>("[data-motion-toggle]");
  const setPaused = (next: boolean): void => {
    paused = next;
    themeRoot.classList.toggle("motion-paused", paused);
    if (motionBtn) {
      motionBtn.setAttribute("aria-pressed", String(paused));
      motionBtn.title = paused ? "Resume motion" : "Pause motion";
    }
    if (!still) sync();
  };
  if (motionBtn) {
    if (still) {
      motionBtn.disabled = true;
      motionBtn.setAttribute("aria-pressed", "true");
      motionBtn.title = "Motion reduced by system setting";
    } else {
      motionBtn.addEventListener("click", () => setPaused(!paused));
    }
  }

  let draw: (ms?: number) => void = () => {};
  let ready = false;
  let drawnFrames = 0;
  let active = false;
  let raf = 0;
  let intersecting = true;
  let covered = false;
  let lastDrawMs = -Infinity;

  // Water ripples: up to five slots on desktop, two on phones.
  const RIP_SLOTS = 5;
  const rippleData = new Float32Array(RIP_SLOTS * 4);
  for (let i = 0; i < RIP_SLOTS; i++) rippleData[i * 4 + 3] = -1e6;
  let ripNext = 0;

  // Hover stroke: a ring buffer of points along the pointer path plus a soft
  // local ripple field around the cursor. The wake buffer is off on phones.
  const WAKE_SLOTS = 16;
  const wakeData = new Float32Array(WAKE_SLOTS * 4);
  for (let i = 0; i < WAKE_SLOTS; i++) wakeData[i * 4 + 3] = -1e6;
  let wakeNext = 0;
  let hoverX = 0;
  let hoverY = 0;
  let hoverAmt = 0;
  let hoverTarget = 0;

  // Scroll camera: eased towards the gate and darkens the water as the hero leaves.
  const scrollCam = !!document.querySelector("#work");
  const hero = document.querySelector<HTMLElement>(".hero");
  const coverNodes = Array.from(
    document.querySelectorAll<HTMLElement>(
      "section, .closing-band, .closing-panel, .site-footer",
    ),
  );
  let heroHeight = 0;
  let docHeight = 0;
  let coverIntervals: CoverInterval[] = [];
  let coverTail = 0;
  let scrollYCache = 0;
  let cam = 0;
  let dark = 0;
  let camTarget = 0;
  let darkTarget = 0;
  let lastMs: number | null = null;
  let shaderMs = 0;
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
    const p = Math.min(
      1,
      Math.max(0, scrollYCache / Math.max(1, heroHeight * 0.9)),
    );
    camTarget = smoothstep(0, 1, p);
    darkTarget = smoothstep(0.15, 1, p);
  };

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
        "oct",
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
        drawnFrames++;
        if (ms !== undefined) shaderMs = ms;
        if (auto) {
          T = (T + (calm ? 0.0007 : 0.0025)) % 24;
          applyTheme(T);
        } else if (goal !== null) {
          const d = ((goal - T + 36) % 24) - 12;
          T = (T + d * 0.035 + 24) % 24;
          // Once close, lock the exact palette stop while the scene settles.
          applyTheme(Math.abs(d) < 0.15 ? goal : T, Math.abs(d) < 0.15);
        } else {
          applyTheme(T);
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
        if (!still && !paused) {
          const ease = 1 - Math.exp(-dt * 5.5);
          cam += (camTarget - cam) * ease;
          dark += (darkTarget - dark) * ease;
          hoverAmt += (hoverTarget - hoverAmt) * (1 - Math.exp(-dt * 6.5));
        }
        gl.uniform1f(U.cam ?? null, still ? 0 : cam);
        gl.uniform1f(U.dark ?? null, still ? 0 : dark);
        gl.uniform1f(U.hoverAmt ?? null, still || phone ? 0 : hoverAmt);
        gl.uniform2f(U.hover ?? null, hoverX, hoverY);
        gl.uniform1f(U.wakeCount ?? null, still ? 0 : wakeSlots);
        gl.uniform4fv(U.wake ?? null, wakeData);
        const asp = bufW / bufH;
        const pos = (p: number): [number, number] => [
          asp * (asp < 1 ? 0.05 + 0.4 * p : -0.05 + 0.5 * p),
          Math.sin(p * Math.PI) * (asp < 1 ? 0.27 : 0.42) - 0.04,
        ];
        const sp = (T - 5.5) / 13.5;
        const mp = ((T - 17.5 + 24) % 24) / 13;
        gl.uniform2fv(U.sun ?? null, sp > 0 && sp < 1 ? pos(sp) : [9, 9]);
        gl.uniform2fv(U.moon ?? null, mp < 1 ? pos(mp) : [9, 9]);
        gl.uniform2f(U.R ?? null, bufW, bufH);
        gl.uniform1f(U.t ?? null, shaderMs / 1000);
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
        gl.uniform1f(U.birdCount ?? null, birdSlots);
        gl.uniform1f(U.ripCount ?? null, rippleSlots);
        gl.uniform4fv(U.rip ?? null, rippleData);
        gl.uniform1f(U.oct ?? null, octaves);
        gl.drawArrays(4, 0, 3);
      };
    }
  } else {
    root?.setAttribute("data-scene", "fallback");
    canvas.hidden = true;
  }

  // Layout reads happen only on init, width/orientation changes, and font or
  // content load; the draw loop and scroll handler use these cached values.
  const measureAndResize = (): void => {
    scrollYCache = window.scrollY;
    cssW = Math.max(1, window.innerWidth);
    const measuredH = canvas.clientHeight || window.innerHeight;
    cssH = Math.max(1, measuredH);
    docHeight = Math.max(
      document.documentElement.scrollHeight,
      Math.round(measuredH),
    );
    heroHeight = hero?.offsetHeight ?? Math.round(cssH * 0.88);
    coverIntervals = buildCoverIntervals(coverNodes, scrollYCache);
    coverTail = coverIntervals.length
      ? coverIntervals.reduce(
          (max, [, bottom]) => Math.max(max, bottom),
          -Infinity,
        )
      : Infinity;
    const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1 : 1.5);
    bufW = Math.max(1, Math.floor(cssW * dpr));
    bufH = Math.max(1, Math.floor(cssH * dpr));
    if (gl && ready && (canvas.width !== bufW || canvas.height !== bufH)) {
      canvas.width = bufW;
      canvas.height = bufH;
      gl.viewport(0, 0, bufW, bufH);
    }
    updateScroll();
  };

  measureAndResize();
  cam = camTarget;
  dark = darkTarget;

  const isCoveredNow = (): boolean => {
    if (cssW <= 0 || cssH <= 0) return true;
    for (const y of [1, cssH / 2, cssH - 1]) {
      let docY = scrollYCache + y;
      if (docY < 0) docY = 0;
      else if (docY > docHeight - 1) docY = Math.max(0, docHeight - 1);
      if (!coveredAt(docY, coverIntervals, coverTail)) return false;
    }
    return true;
  };

  const saveTime = (value: string | null): void => {
    try {
      if (value === null) localStorage.removeItem(TIME_KEY);
      else localStorage.setItem(TIME_KEY, value);
    } catch {
      // Storage can be unavailable; the choice still applies for this page.
    }
  };
  const btns = [
    ...document.querySelectorAll<HTMLButtonElement>(".time button"),
  ];
  const A = document.querySelector<HTMLButtonElement>("#auto");
  btns.forEach((b) => {
    if (b === A) b.setAttribute("aria-pressed", String(auto));
    else {
      const manual =
        !auto &&
        savedManual !== null &&
        Number(b.dataset.h) === savedManual;
      b.setAttribute("aria-pressed", String(manual));
    }
  });
  btns.forEach((b) => {
    b.onclick = () => {
      if (b === A) {
        if (!still) {
          auto = !auto;
          saveTime(auto ? "auto" : null);
        }
      } else {
        auto = false;
        goal = Number(b.dataset.h);
        saveTime(b.dataset.h ?? null);
        if (still || !ready || !active) {
          T = goal;
          if (ready && still) draw(0);
          else if (ready && paused) draw();
          else applyTheme(T, true);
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

  const frame = (ms: number): void => {
    raf = 0;
    if (!active) return;
    // Phones render at up to 30fps; desktop keeps every frame.
    if (!phone || ms - lastDrawMs >= 1000 / 30 - 2) {
      lastDrawMs = ms;
      draw(ms);
    }
    raf = requestAnimationFrame(frame);
  };

  const shouldRun = (): boolean =>
    !still && !paused && !document.hidden && intersecting && !covered;

  sync = (): void => {
    if (still) return;
    const next = shouldRun();
    if (next === active) return;
    active = next;
    if (active) {
      const now = performance.now();
      lastDrawMs = now;
      draw(now);
      if (!raf) raf = requestAnimationFrame(frame);
    } else {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      lastMs = null;
      // Do not keep a stale hover ring when drawing resumes later.
      hoverAmt = 0;
      hoverTarget = 0;
    }
  };

  if (still) {
    draw(0);
  } else {
    covered = isCoveredNow();
    if (shouldRun()) {
      active = true;
      lastDrawMs = performance.now();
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

  // Clicks/taps drop a large ripple; pointer strokes leave a soft wake trail.
  if (!still) {
    const seaPoint = (x: number, y: number): [number, number] | null => {
      const W = cssW;
      const H = cssH;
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
      const count = rippleSlots;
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
      const count = wakeSlots;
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
        if (phone) {
          hoverTarget = 0;
          return;
        }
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
      scrollYCache = window.scrollY;
      updateScroll();
      if (!still) {
        const next = isCoveredNow();
        if (next !== covered) {
          covered = next;
          sync();
        }
      }
    },
    { passive: true },
  );

  const onViewportResize = (): void => {
    const nextWidth = window.innerWidth;
    const nextPortrait = orientationQuery.matches;
    const nextPhone = phoneQuery.matches;
    if (
      nextWidth === viewportWidth &&
      nextPortrait === portrait &&
      nextPhone === phone
    ) {
      // Toolbar collapse only changes height; the 100lvh canvas and buffer stay put.
      return;
    }
    viewportWidth = nextWidth;
    portrait = nextPortrait;
    phone = nextPhone;
    octaves = phone ? 3 : 5;
    rippleSlots = phone ? 2 : 5;
    wakeSlots = phone ? 0 : 16;
    birdSlots = phone ? 3 : 5;
    hoverAmt = 0;
    hoverTarget = 0;
    measureAndResize();
    if (still) {
      draw(0);
    } else {
      const next = isCoveredNow();
      if (next !== covered) {
        covered = next;
        sync();
      }
    }
  };
  window.addEventListener("resize", onViewportResize, { passive: true });
  window.addEventListener("orientationchange", onViewportResize, {
    passive: true,
  });
  orientationQuery.addEventListener("change", onViewportResize);

  const refreshContentLayout = (): void => {
    measureAndResize();
    if (still) {
      draw(0);
    } else {
      const next = isCoveredNow();
      if (next !== covered) {
        covered = next;
        sync();
      }
    }
  };
  window.addEventListener("load", refreshContentLayout, { once: true });
  if (document.fonts?.ready) {
    void document.fonts.ready.then(refreshContentLayout);
  }

  // Opt-in device frame meter: open the site with ?fps on the phone.
  if (new URLSearchParams(location.search).has("fps")) {
    const meter = document.createElement("div");
    meter.className = "scene-fps";
    meter.setAttribute("aria-hidden", "true");
    meter.style.cssText =
      "position:fixed;top:8px;left:8px;z-index:101;padding:4px 8px;border:1px solid var(--line);border-radius:4px;background:#060b15cc;color:var(--accent);font:12px/1.4 ui-monospace,monospace;pointer-events:none;white-space:pre";
    document.body.append(meter);
    let ticks = 0;
    let since = performance.now();
    drawnFrames = 0;
    const tick = (now: number): void => {
      ticks++;
      if (now - since >= 500) {
        const drawFps = Math.round((drawnFrames * 1000) / (now - since));
        const rafFps = Math.round((ticks * 1000) / (now - since));
        const scale = Math.min(window.devicePixelRatio || 1, phone ? 1 : 1.5);
        meter.textContent = `${drawFps} fps scene · ${rafFps} rAF\n${phone ? "phone" : "desktop"} ${bufW}×${bufH} @${scale.toFixed(2)}x`;
        drawnFrames = 0;
        ticks = 0;
        since = now;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
