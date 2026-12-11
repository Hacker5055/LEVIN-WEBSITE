import { useEffect, useRef } from "react";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  max: number;
  kind: 0 | 1; // 0 ambient forest mote, 1 sniper shot spark
  rot: number;
};

type ShotRing = { x: number; y: number; r: number; life: number; max: number };

export default function SnowCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let h = 0;
    const parts: P[] = [];
    const rings: ShotRing[] = [];
    const mouse = { x: -999, y: -999, active: false, recoil: 0 };
    let raf = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
    };
    resize();

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      kick();
    };
    const onDown = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      mouse.recoil = 1;
      rings.push({ x: e.clientX, y: e.clientY, r: 8, life: 0, max: 20 });
      for (let i = 0; i < 8; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 2.5 + Math.random() * 4.5;
        parts.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          r: 1.5 + Math.random() * 2,
          life: 0,
          max: 16 + Math.random() * 10,
          kind: 1,
          rot: a,
        });
      }
      kick();
    };
    const onLeave = () => {
      mouse.active = false;
      kick();
    };

    const drawSniper = (x: number, y: number, recoil: number) => {
      const gap = 7 + recoil * 8;
      const len = 13 + recoil * 4;
      const rad = 16 + recoil * 7;
      ctx.save();
      ctx.translate(x, y);
      // outer scope ring
      ctx.strokeStyle = recoil > 0.2 ? "rgba(255,95,109,0.9)" : "rgba(159,220,255,0.75)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.stroke();
      // crosshair ticks
      ctx.beginPath();
      ctx.moveTo(-gap - len, 0);
      ctx.lineTo(-gap, 0);
      ctx.moveTo(gap, 0);
      ctx.lineTo(gap + len, 0);
      ctx.moveTo(0, -gap - len);
      ctx.lineTo(0, -gap);
      ctx.moveTo(0, gap);
      ctx.lineTo(0, gap + len);
      ctx.stroke();
      // center laser dot
      ctx.fillStyle = recoil > 0.2 ? "#ff5f6d" : "#ff4d5a";
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      mouse.recoil *= 0.8;
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.9;
        p.vy *= 0.9;
        const a = 1 - p.life / p.max;
        if (a <= 0) {
          parts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = a;
        ctx.strokeStyle = "#ffd6a0";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 1.8, p.y - p.vy * 1.8);
        ctx.stroke();
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.life++;
        r.r += 2.6;
        const a = 1 - r.life / r.max;
        if (a <= 0) {
          rings.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = a * 0.85;
        ctx.strokeStyle = "#ff5f6d";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (mouse.active) drawSniper(mouse.x, mouse.y, mouse.recoil);
      if (parts.length > 0 || rings.length > 0 || mouse.recoil > 0.03) {
        raf = requestAnimationFrame(loop);
      }
    };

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
