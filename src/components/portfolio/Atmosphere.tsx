import { useEffect, useRef, useState } from "react";
import { ShieldCheck, TerminalSquare } from "lucide-react";

export function Atmosphere() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = getComputedStyle(document.documentElement);
    const green = colors.getPropertyValue("--primary").trim();
    let frame = 0;
    let timer = 0;
    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = green;
      ctx.fillStyle = green;
      ctx.globalAlpha = 0.13;
      for (let x = 0; x < width; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.font = "10px monospace";
      for (let i = 0; i < 22; i++) {
        const x = (i * 137 + 40) % width;
        const y = (i * 71 + timer * 0.15) % height;
        ctx.globalAlpha = 0.08;
        ctx.fillText(i % 2 ? "01011001" : "10100110", x, y);
      }
      const points = Array.from({ length: width < 700 ? 12 : 24 }, (_, i) => ({
        x: ((i * 163 + 60) % width) + Math.sin(timer / 150 + i) * 12,
        y: ((i * 97 + 65) % height) + Math.cos(timer / 180 + i) * 14,
      }));
      points.forEach((point, i) => {
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
        ctx.fill();
        points.slice(i + 1).forEach((other) => {
          if (Math.hypot(point.x - other.x, point.y - other.y) < 180) {
            ctx.globalAlpha = 0.12;
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        });
      });
      timer++;
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="hero-background" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
const lines = [
  "Initializing Kunal's Portfolio...",
  "Loading System Modules...",
  "Checking Network Status...",
  "Windows Infrastructure: Active",
  "Network Connectivity: Online",
  "Security Monitoring: Learning",
  "System Status: Operational",
  "Welcome to My Portfolio!",
];
export function Terminal() {
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(1000);
      return;
    }
    const interval = window.setInterval(
      () =>
        setTyped((n) => {
          if (n >= 500) window.clearInterval(interval);
          return n + 2;
        }),
      25,
    );
    return () => window.clearInterval(interval);
  }, []);
  let remaining = typed;
  return (
    <div className="terminal">
      <div className="terminal-top">
        <i className="terminal-light" />
        <i className="terminal-light" />
        <i className="terminal-light" />
        <span className="mx-auto">kunal@portfolio: ~</span>
        <TerminalSquare size={13} />
      </div>
      <div className="terminal-body">
        <div className="terminal-banner">
          KUNAL OS [Version 1.0.2026]
          <br />
          <span className="text-muted-foreground">A little curiosity. A lot of possibilities.</span>
        </div>
        {lines.map((line, i) => {
          const visible = line.slice(0, Math.max(0, remaining));
          remaining -= line.length;
          return (
            <div key={line} className={i > 2 ? "text-primary" : "text-muted-foreground"}>
              <span className="text-primary">{visible ? "> " : ""}</span>
              {visible}
            </div>
          );
        })}
        <div className="text-primary">
          {typed > 300 ? "kunal@portfolio:~$ " : ""}
          <span className="cursor" />
        </div>
      </div>
      <div className="terminal-footer">
        <span className="flex items-center gap-2">
          <ShieldCheck size={12} /> SYSTEM OPERATIONAL
        </span>
        <span>UTF-8 · BASH</span>
      </div>
    </div>
  );
}
export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      const start = performance.now();
      const update = (now: number) => {
        const progress = Math.min((now - start) / 1100, 1);
        setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(update);
      };
      frame = requestAnimationFrame(update);
      observer.disconnect();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
