"use client";
import { useEffect, useRef } from "react";

export function Mandala({ className = "" }) {
  const big = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const small = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth=".7" aria-hidden="true">
      {big.map((a) => <ellipse key={a} cx="100" cy="38" rx="8" ry="30" transform={`rotate(${a} 100 100)`} />)}
      {small.map((a) => <ellipse key={a} cx="100" cy="68" rx="5" ry="16" transform={`rotate(${a} 100 100)`} />)}
      {small.map((a) => <circle key={"d" + a} cx="100" cy="14" r="2" fill="currentColor" transform={`rotate(${a} 100 100)`} />)}
      <circle cx="100" cy="100" r="96" /><circle cx="100" cy="100" r="72" /><circle cx="100" cy="100" r="40" /><circle cx="100" cy="100" r="8" fill="currentColor" />
    </svg>
  );
}

export function Toran() {
  const items = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    return { x: 20 + i * 36, y: 6 + 48 * t * (1 - t), d: 14 + (i % 2) * 16, i };
  });
  return (
    <svg className="toran" viewBox="0 0 400 80" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <path d="M0 6 Q200 30 400 6" stroke="#c9a24a" strokeWidth="1.5" fill="none" />
      {items.map(({ x, y, d, i }) => (
        <g key={i} className="sway" style={{ animationDelay: `${i * 0.25}s` }}>
          <line x1={x} y1={y} x2={x} y2={y + d} stroke="#c9a24a" strokeWidth=".8" />
          <circle cx={x} cy={y + d + 9} r="9" fill="#f29b1d" />
          <circle cx={x} cy={y + d + 9} r="5" fill="#ffd166" />
          <ellipse cx={x} cy={y + d + 24} rx="3" ry="7" fill="#3f7d3a" />
        </g>
      ))}
    </svg>
  );
}

export function Bell({ side }) {
  return (
    <div className={`bell ${side}`} aria-hidden="true">
      <svg viewBox="0 0 40 90" width="100%">
        <defs><linearGradient id={"g" + side} x1="0" x2="1"><stop offset="0" stopColor="#8a6a22" /><stop offset=".5" stopColor="#f7e08a" /><stop offset="1" stopColor="#8a6a22" /></linearGradient></defs>
        <line x1="20" y1="0" x2="20" y2="22" stroke="#c9a24a" strokeWidth="1.2" />
        <path d="M20 22 C9 22 8 38 8 50 L3 64 H37 L32 50 C32 38 31 22 20 22Z" fill={`url(#g${side})`} />
        <circle cx="20" cy="70" r="4.5" fill="#c9a24a" />
      </svg>
    </div>
  );
}

export function Divider() {
  return (
    <svg className="divider" viewBox="0 0 200 16" aria-hidden="true">
      <line x1="0" y1="8" x2="82" y2="8" stroke="#c9a24a" strokeWidth=".8" />
      <line x1="118" y1="8" x2="200" y2="8" stroke="#c9a24a" strokeWidth=".8" />
      <path d="M100 1 L107 8 L100 15 L93 8Z" fill="#c9a24a" />
      <circle cx="87" cy="8" r="2" fill="#c9a24a" /><circle cx="113" cy="8" r="2" fill="#c9a24a" />
    </svg>
  );
}

export function Sparkles() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, ctx = c.getContext("2d");
    let w, h, raf;
    const size = () => { const r = window.devicePixelRatio || 1; w = c.width = innerWidth * r; h = c.height = innerHeight * r; };
    size(); addEventListener("resize", size);
    const ps = Array.from({ length: 42 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, v: 0.0001 + Math.random() * 0.00035, p: Math.random() * 6 }));
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ps.forEach((p) => {
        p.y -= p.v * 16; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t / 900 + p.p));
        ctx.fillStyle = "#f7e08a"; ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r * (w / 390), 0, 6.3); ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="sparkles" aria-hidden="true" />;
}
