import { useEffect, useRef } from "react";

// A two-channel phosphor oscilloscope in XY mode. The pointer retunes the
// frequency ratio, so the Lissajous figure is something you play, not watch.
export default function Scope({ onTune }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1;
    const target = { a: 3, b: 2 };
    const cur = { a: 3, b: 2 };
    let phase = 0;
    let raf = 0;
    let visible = true;
    let lastTune = "";

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#17153A";
      ctx.fillRect(0, 0, w, h);
    };

    const trace = (a, b, d, rx, ry, color, width, alpha, steps) => {
      const cx = w * 0.5, cy = h * 0.5;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const x = cx + rx * Math.sin(a * t + d);
        const y = cy + ry * Math.sin(b * t);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = width;
      ctx.stroke();
    };

    const frame = () => {
      cur.a += (target.a - cur.a) * 0.04;
      cur.b += (target.b - cur.b) * 0.04;
      phase += 0.006;

      // Phosphor persistence: fade the last frames instead of clearing them.
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = reduce ? "#17153A" : "rgba(23,21,58,0.16)";
      ctx.fillRect(0, 0, w, h);

      const rx = Math.min(w * 0.44, h * 0.62);
      const ry = h * 0.36;
      const steps = 1400;
      ctx.globalCompositeOperation = "lighter";
      ctx.lineJoin = "round";
      // Channel B: a quieter magenta figure a fifth away.
      trace(cur.b * 1.5, cur.a, -phase * 0.7, rx * 0.92, ry * 0.92, "#FF4F8B", 1, 0.32, steps);
      // Channel A: wide halo, then the bright beam.
      trace(cur.a, cur.b, phase, rx, ry, "#FFB23E", 7, 0.06, steps);
      trace(cur.a, cur.b, phase, rx, ry, "#FFB23E", 1.6, 0.85, steps);
      ctx.globalAlpha = 1;

      const tune = `${cur.a.toFixed(1)} : ${cur.b.toFixed(1)}`;
      if (tune !== lastTune) { lastTune = tune; onTune?.(tune); }

      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
      target.a = 1 + px * 6;
      target.b = 1 + (1 - py) * 4;
      if (reduce) { cur.a = target.a; cur.b = target.b; frame(); }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce) start();
    });

    const onVis = () => { if (!document.hidden && visible && !reduce) start(); };

    resize();
    if (reduce) { cur.a = target.a; cur.b = target.b; frame(); } else start();
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [onTune]);

  return <canvas ref={canvasRef} className="scope" aria-hidden="true" />;
}
