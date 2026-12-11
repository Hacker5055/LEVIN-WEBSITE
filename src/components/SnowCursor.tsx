import { useEffect, useRef } from "react";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  max: number;
  kind: 0 | 1 | 2; // 0 ambient, 1 trail, 2 burst
  rot: number;
  vr: number;
  glyph: boolean;
};

export default function SnowCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const parts: P[] = [];
    const mouse = { x: -999, y: -999, px: -999, py: -999, active: false };
    let wind = 0;
    let raf = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ambient = (initial = false): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -10,
      vx: (Math.random() - 0.5) * 0.4,
      vy: 0.4 + Math.random() * 1.2,
      r: 0.8 + Math.random() * 2.6,
      life: 0,
      max: Infinity,
      kind: 0,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.02,
      glyph: false,
    });

    const count = Math.round(Math.min(150, (w * h) / 11000));
    for (let i = 0; i < count; i++) parts.push(ambient(true));

    const spawn = (x: number, y: number, kind: 1 | 2, speed: number) => {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * speed;
      parts.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - (kind === 2 ? 1 : 0),
        r: kind === 2 ? 4 + Math.random() * 9 : 3 + Math.random() * 7,
        life: 0,
        max: kind === 2 ? 60 + Math.random() * 40 : 50 + Math.random() * 40,
        kind,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.15,
        glyph: Math.random() > 0.35,
      });
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      const dx = mouse.x - mouse.px;
      const dy = mouse.y - mouse.py;
      const d = Math.hypot(dx, dy);
      if (mouse.px > -900 && d > 6) {
        const n = Math.min(3, Math.ceil(d / 25));
        for (let i = 0; i < n; i++) spawn(mouse.x - dx * (i / n), mouse.y - dy * (i / n), 1, 1.4);
      }
      wind = Math.max(-1.2, Math.min(1.2, dx * 0.04));
      mouse.px = mouse.x;
      mouse.py = mouse.y;
    };
    const onDown = (e: PointerEvent) => {
      for (let i = 0; i < 26; i++) spawn(e.clientX, e.clientY, 2, 6);
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.px = -999;
    };

    const drawFlake = (p: P, alpha: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = alpha;
      if (p.glyph) {
        ctx.font = `${p.r * 2.4}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#e6f6ff";
        ctx.shadowColor = "#7fd0ff";
        ctx.shadowBlur = 10;
        ctx.fillText("❄", 0, 0);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "#9fdcff";
        ctx.shadowBlur = p.kind === 0 ? 4 : 10;
        ctx.fill();
      }
      ctx.restore();
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      wind *= 0.96;
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        if (p.kind === 0) {
          p.x += p.vx + wind * (p.r * 0.5) + Math.sin((p.y + p.rot * 100) * 0.01) * 0.3;
          p.y += p.vy;
          // repel from cursor softly
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 14000) {
              const f = (1 - d2 / 14000) * 2.2;
              p.x += (dx / Math.sqrt(d2 + 1)) * f;
              p.y += (dy / Math.sqrt(d2 + 1)) * f;
            }
          }
          if (p.y > h + 10 || p.x < -20 || p.x > w + 20) {
            Object.assign(p, ambient());
          }
          drawFlake(p, 0.35 + p.r / 5);
        } else {
          p.life++;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.97;
          p.vy = p.vy * 0.97 + 0.04;
          p.rot += p.vr;
          const a = 1 - p.life / p.max;
          if (a <= 0) {
            parts.splice(i, 1);
            continue;
          }
          drawFlake(p, a);
        }
      }
      // cursor glow
      if (mouse.active) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 60);
        g.addColorStop(0, "rgba(159,220,255,0.22)");
        g.addColorStop(1, "rgba(159,220,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 60, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[60]" aria-hidden />;
}
