import { useEffect, useRef } from "react";

// A ripple tank. Point sources emit circular waves and the screen shows where
// they reinforce and cancel. The pointer is a source; a click or tap drops a new
// one that rings out and fades.
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uT;
uniform vec3 uS[8];
uniform int uN;

vec3 ramp(float x) {
  vec3 night = vec3(0.118, 0.043, 0.169);
  vec3 plum  = vec3(0.231, 0.078, 0.314);
  vec3 mulb  = vec3(0.541, 0.165, 0.420);
  vec3 rose  = vec3(1.000, 0.620, 0.722);
  vec3 lagoon= vec3(0.247, 0.878, 0.773);
  vec3 c = mix(night, plum, smoothstep(0.00, 0.35, x));
  c = mix(c, mulb, smoothstep(0.35, 0.62, x));
  c = mix(c, rose, smoothstep(0.62, 0.86, x));
  c = mix(c, lagoon, smoothstep(0.86, 1.00, x));
  return c;
}

void main() {
  vec2 p = gl_FragCoord.xy;
  float scale = min(uRes.x, uRes.y);
  float sum = 0.0;
  float total = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= uN) break;
    vec2 s = uS[i].xy * uRes;
    float d = length(p - s) / scale;
    float a = uS[i].z;
    sum += a * sin(d * 46.0 - uT * 2.0) / (1.0 + d * 3.0);
    total += a;
  }
  float v = sum / max(total * 0.55, 0.001);
  float x = clamp(v * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = ramp(x * x * (3.0 - 2.0 * x));
  // Bright crests, like light focused by the water surface.
  col += vec3(0.247, 0.878, 0.773) * pow(max(v, 0.0), 5.0) * 0.35;
  // Darken toward the bottom-left, where the name sits.
  vec2 uv = p / uRes;
  col *= mix(0.55, 1.0, smoothstep(0.0, 0.75, length(uv - vec2(0.05, 0.0))));
  gl_FragColor = vec4(col, 1.0);
}`;

export default function Waves({ onSources }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) { canvas.classList.add("waves-fallback"); return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.classList.add("waves-fallback"); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uT = gl.getUniformLocation(prog, "uT");
    const uS = gl.getUniformLocation(prog, "uS");
    const uN = gl.getUniformLocation(prog, "uN");

    const pointer = { x: 0.72, y: 0.62, a: 0, target: 0 };
    let drops = []; // {x, y, born}
    let raf = 0, visible = true, t0 = performance.now(), lastCount = -1;

    const resize = () => {
      // Half resolution: the field is smooth, and this keeps phones cool.
      const s = Math.min(window.devicePixelRatio || 1, 2) * 0.6;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * s));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * s));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (reduce) draw(performance.now());
    };

    const draw = (now) => {
      const t = (now - t0) / 1000;
      const src = [
        0.30 + 0.06 * Math.sin(t * 0.13), 0.55 + 0.05 * Math.cos(t * 0.11), 1.0,
        0.82 + 0.05 * Math.cos(t * 0.09), 0.30 + 0.06 * Math.sin(t * 0.15), 0.9,
      ];
      pointer.a += (pointer.target - pointer.a) * 0.05;
      if (pointer.a > 0.02) src.push(pointer.x, pointer.y, pointer.a);
      drops = drops.filter((d) => now - d.born < 12000);
      for (const d of drops) {
        const age = (now - d.born) / 12000;
        src.push(d.x, d.y, 1.3 * (1 - age));
      }
      const n = Math.min(src.length / 3, 8);
      const arr = new Float32Array(24);
      arr.set(src.slice(0, 24));
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, reduce ? 4.0 : t);
      gl.uniform3fv(uS, arr);
      gl.uniform1i(uN, n);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (n !== lastCount) { lastCount = n; onSources?.(n); }
    };

    const loop = (now) => {
      draw(now);
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const start = () => { if (reduce) return; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };

    const rel = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height, inside: e.clientY >= r.top && e.clientY <= r.bottom };
    };
    let idle = 0;
    const onMove = (e) => {
      const p = rel(e);
      if (!p.inside) { pointer.target = 0; return; }
      pointer.x = p.x; pointer.y = p.y; pointer.target = 0.8;
      clearTimeout(idle);
      idle = setTimeout(() => { pointer.target = 0; }, 2500);
      if (reduce) draw(performance.now());
    };
    const onDown = (e) => {
      if (e.target.closest("a, button")) return;
      const p = rel(e);
      if (!p.inside) return;
      drops.push({ x: p.x, y: p.y, born: performance.now() });
      if (drops.length > 5) drops.shift();
      if (reduce) draw(performance.now());
    };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); });
    const onVis = () => { if (!document.hidden && visible) start(); };
    const hero = canvas.parentElement;

    resize();
    if (reduce) draw(performance.now()); else start();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerdown", onDown);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [onSources]);

  return <canvas ref={ref} className="waves" aria-hidden="true" />;
}
