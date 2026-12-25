const F = `precision highp float;uniform vec2 R;uniform float t,n;uniform vec3 Z,H,S,L;uniform vec2 sun,moon;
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
void main(){vec2 u=vec2(gl_FragCoord.x-.5*R.x,gl_FragCoord.y-.4*R.y)/R.y;vec3 c;
if(u.y>0.)c=scene(u);else{float d=-u.y;vec2 q=vec2(u.x/(d+.06),1./(d+.06));
float w=no(q*vec2(3.,5.)+vec2(t*.2,t*.9))+.5*no(q*vec2(7.,11.)-t*.7)-.75;
vec2 m=vec2(u.x+w*.025*d,d+w*(.008+.09*d));m.y=max(m.y,.001);
c=mix(scene(m),S,clamp(.22+d*1.5,0.,.82));c+=w*.05*H;
vec2 l=n>.5?moon:sun;float col=exp(-abs(u.x-l.x+w*.04)/(.015+d*.16));
c+=L*col*smoothstep(.08,.5,w+.12*sin(q.y*9.+t*2.))*.9;c=mix(c,H,exp(-d*70.)*.5);}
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

type UniformName = "R" | "t" | "n" | "Z" | "H" | "S" | "L" | "sun" | "moon";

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
      if (el.classList.contains("backdrop")) break;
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
      ] as const) {
        U[k] = gl.getUniformLocation(pr, k);
      }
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
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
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

  window.addEventListener("scroll", queueCoverageCheck, { passive: true });
  window.addEventListener("resize", () => {
    if (still) draw(0);
    queueCoverageCheck();
  });
}
