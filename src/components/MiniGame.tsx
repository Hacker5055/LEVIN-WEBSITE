import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { SectionTitle } from "./Collections";
import { Crosshair } from "./Icons";

type Target = {
  kind: "normal" | "gold" | "friend";
  x: number;
  y: number;
  vx: number;
  base: number;
  amp: number;
  ph: number;
  r: number;
  t: number;
};
type Part = { x: number; y: number; vx: number; vy: number; life: number; rot: number; s: number };
type Pop = { x: number; y: number; text: string; life: number; color: string };

const TOTAL_TIME = 40;
const MAX_AMMO = 6;

export default function MiniGame() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bg = useRef<HTMLCanvasElement | null>(null);
  const kickGame = useRef<() => void>(() => {});
  const size = useRef({ w: 800, h: 460 });

  const [phase, setPhase] = useState<"idle" | "playing" | "over">("idle");
  const [ui, setUi] = useState({ score: 0, time: TOTAL_TIME, combo: 0, ammo: MAX_AMMO, reloading: false });
  const [best, setBest] = useState(() => Number(localStorage.getItem("levin_best") || 0));
  const [result, setResult] = useState({ score: 0, acc: 0, hits: 0, newBest: false });

  const g = useRef({
    phase: "idle" as "idle" | "playing" | "over",
    targets: [] as Target[],
    parts: [] as Part[],
    pops: [] as Pop[],
    snow: [] as { x: number; y: number; v: number; r: number }[],
    eyes: [] as { x: number; y: number; s: number; ph: number; sp: number }[],
    mouse: { x: 400, y: 230, inside: false },
    score: 0,
    time: TOTAL_TIME,
    combo: 0,
    ammo: MAX_AMMO,
    reload: 0,
    shake: 0,
    flash: 0,
    spawn: 0,
    hits: 0,
    shots: 0,
    elapsed: 0,
    lastSec: TOTAL_TIME,
  });

  const sync = useCallback(() => {
    const s = g.current;
    setUi({ score: s.score, time: Math.ceil(s.time), combo: s.combo, ammo: s.ammo, reloading: s.reload > 0 });
  }, []);

  const buildBg = useCallback(() => {
    const { w, h } = size.current;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d")!;
    const sky = x.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#05070e");
    sky.addColorStop(0.55, "#0d1220");
    sky.addColorStop(1, "#182032");
    x.fillStyle = sky;
    x.fillRect(0, 0, w, h);
    // moon
    const mg = x.createRadialGradient(w * 0.78, h * 0.18, 0, w * 0.78, h * 0.18, 95);
    mg.addColorStop(0, "rgba(245,248,255,.92)");
    mg.addColorStop(0.28, "rgba(180,200,235,.4)");
    mg.addColorStop(1, "rgba(120,150,200,0)");
    x.fillStyle = mg;
    x.beginPath();
    x.arc(w * 0.78, h * 0.18, 95, 0, 7);
    x.fill();
    // stars
    x.fillStyle = "rgba(255,255,255,.55)";
    for (let i = 0; i < 45; i++) x.fillRect(Math.random() * w, Math.random() * h * 0.45, 1.4, 1.4);
    // far misty forest layer
    x.fillStyle = "#101726";
    for (let i = 0; i < Math.floor(w / 28); i++) {
      const tx = i * 28 + Math.random() * 14;
      const th = 110 + Math.random() * 90;
      const by = h * 0.88;
      x.fillRect(tx - 4, by - th, 8, th);
      x.beginPath();
      x.moveTo(tx, by - th - 25);
      x.lineTo(tx + 24, by - th * 0.35);
      x.lineTo(tx - 24, by - th * 0.35);
      x.fill();
    }
    // forest fog band
    const fog = x.createLinearGradient(0, h * 0.55, 0, h * 0.9);
    fog.addColorStop(0, "rgba(180,200,230,0)");
    fog.addColorStop(0.6, "rgba(160,185,220,0.1)");
    fog.addColorStop(1, "rgba(10,14,22,0)");
    x.fillStyle = fog;
    x.fillRect(0, h * 0.55, w, h * 0.35);
    // foreground tall dark trees
    x.fillStyle = "#060910";
    for (let i = 0; i < Math.floor(w / 54); i++) {
      const px = i * 54 + 12 + Math.random() * 24;
      const ph = 150 + Math.random() * 120;
      const by = h * 0.9;
      x.fillRect(px - 6, by - ph * 0.75, 12, ph * 0.75);
      for (let k = 0; k < 3; k++) {
        const ty = by - ph * (0.45 + k * 0.22);
        const tw = 38 - k * 7;
        x.beginPath();
        x.moveTo(px, ty - 48);
        x.lineTo(px + tw, ty);
        x.lineTo(px - tw, ty);
        x.fill();
      }
    }
    // dark forest ground
    const gr = x.createLinearGradient(0, h * 0.86, 0, h);
    gr.addColorStop(0, "#0b111c");
    gr.addColorStop(1, "#04060b");
    x.fillStyle = gr;
    x.fillRect(0, h * 0.86, w, h * 0.14);
    bg.current = c;
    // blinking white eyes hidden among the trees
    g.current.eyes = Array.from({ length: 7 }, (_, i) => ({
      x: ((i + 0.5) / 7) * w + (Math.random() - 0.5) * 40,
      y: h * (0.52 + Math.random() * 0.28),
      s: 4 + Math.random() * 2.5,
      ph: Math.random() * 6.28,
      sp: 0.0018 + Math.random() * 0.0016,
    }));
  }, []);

  // resize
  useEffect(() => {
    const el = wrap.current!;
    const cv = canvas.current!;
    const apply = () => {
      const w = Math.max(300, Math.floor(el.clientWidth));
      const h = Math.max(340, Math.min(560, Math.floor(w * (w < 600 ? 0.95 : 0.56))));
      size.current = { w, h };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + "px";
      cv.style.height = h + "px";
      cv.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildBg();
      g.current.snow = Array.from({ length: 28 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        v: 0.2 + Math.random() * 0.5,
        r: 0.8 + Math.random() * 1.4,
      }));
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [buildBg]);

  const start = useCallback(() => {
    const s = g.current;
    Object.assign(s, {
      phase: "playing",
      targets: [],
      parts: [],
      pops: [],
      score: 0,
      time: TOTAL_TIME,
      combo: 0,
      ammo: MAX_AMMO,
      reload: 0,
      shake: 0,
      flash: 0,
      spawn: 0.3,
      hits: 0,
      shots: 0,
      elapsed: 0,
      lastSec: TOTAL_TIME,
    });
    setPhase("playing");
    sync();
    kickGame.current();
  }, [sync]);

  const finish = useCallback(() => {
    const s = g.current;
    s.phase = "over";
    const prev = Number(localStorage.getItem("levin_best") || 0);
    const nb = s.score > prev;
    if (nb) {
      localStorage.setItem("levin_best", String(s.score));
      setBest(s.score);
    }
    setResult({ score: s.score, acc: s.shots ? Math.round((s.hits / s.shots) * 100) : 0, hits: s.hits, newBest: nb });
    setPhase("over");
    sync();
  }, [sync]);

  // main loop
  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    let raf = 0;
    let last = performance.now();

    const burst = (x: number, y: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283;
        const sp = 1 + Math.random() * 5;
        g.current.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, life: 1, rot: Math.random() * 6, s: 3 + Math.random() * 6 });
      }
    };

    const spawnTarget = () => {
      const { w, h } = size.current;
      const s = g.current;
      const roll = Math.random();
      const kind: Target["kind"] = roll < 0.14 ? "friend" : roll < 0.3 ? "gold" : "normal";
      const dir = Math.random() > 0.5 ? 1 : -1;
      const diff = 1 + Math.min(1.2, s.elapsed / 30);
      const r = kind === "gold" ? 20 : kind === "friend" ? 28 : 28 + Math.random() * 12;
      const sp = (kind === "gold" ? 4.2 : 1.8 + Math.random() * 1.6) * diff;
      s.targets.push({
        kind,
        x: dir === 1 ? -r - 10 : w + r + 10,
        y: 0,
        vx: sp * dir,
        base: 70 + Math.random() * (h * 0.86 - 190),
        amp: 10 + Math.random() * 40,
        ph: Math.random() * 6,
        r,
        t: 0,
      });
    };

    const drawTarget = (t: Target) => {
      ctx.save();
      ctx.translate(t.x, t.y);
      if (t.kind === "friend") {
        // Flying crow
        const dir = t.vx >= 0 ? 1 : -1;
        const flap = Math.sin(t.t * 11) * t.r * 0.55;
        ctx.scale(dir, 1);
        // wings
        ctx.fillStyle = "#161a24";
        ctx.strokeStyle = "rgba(210,225,255,0.45)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-4, 0);
        ctx.quadraticCurveTo(-t.r * 0.55, -t.r * 0.9 + flap, -t.r * 1.05, -flap * 0.7);
        ctx.quadraticCurveTo(-t.r * 0.4, 4, -2, 4);
        ctx.fill();
        ctx.stroke();
        // body
        ctx.beginPath();
        ctx.ellipse(0, 2, t.r * 0.55, t.r * 0.34, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // head
        ctx.beginPath();
        ctx.arc(t.r * 0.45, -t.r * 0.16, t.r * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // beak
        ctx.fillStyle = "#8a94a6";
        ctx.beginPath();
        ctx.moveTo(t.r * 0.68, -t.r * 0.22);
        ctx.lineTo(t.r * 0.98, -t.r * 0.12);
        ctx.lineTo(t.r * 0.68, -t.r * 0.05);
        ctx.closePath();
        ctx.fill();
        // white eye
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(t.r * 0.52, -t.r * 0.2, 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (t.kind === "gold") {
        const gg = ctx.createRadialGradient(0, 0, 2, 0, 0, t.r);
        gg.addColorStop(0, "#fff7c2");
        gg.addColorStop(0.6, "#ffd24a");
        gg.addColorStop(1, "#c98a00");
        ctx.shadowColor = "#ffd24a";
        ctx.shadowBlur = 22;
        ctx.fillStyle = gg;
        ctx.beginPath();
        ctx.arc(0, 0, t.r, 0, 7);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#7a4d00";
        ctx.font = `bold ${t.r * 1.2}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("★", 0, 1);
      } else {
        const cols = ["#eaf6ff", "#5fa8ff", "#eaf6ff", "#1d3b7a", "#9fdcff"];
        ctx.shadowColor = "#9fdcff";
        ctx.shadowBlur = 16;
        for (let i = 0; i < cols.length; i++) {
          ctx.fillStyle = cols[i];
          ctx.beginPath();
          ctx.arc(0, 0, t.r * (1 - i * 0.2), 0, 7);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      ctx.restore();
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = g.current;
      const { w, h } = size.current;

      // update
      if (s.phase === "playing") {
        s.time -= dt;
        s.elapsed += dt;
        s.spawn -= dt;
        if (s.spawn <= 0) {
          spawnTarget();
          s.spawn = Math.max(0.4, 1.0 - s.elapsed * 0.012) * (0.7 + Math.random() * 0.6);
        }
        if (s.reload > 0) {
          s.reload -= dt;
          if (s.reload <= 0) {
            s.reload = 0;
            s.ammo = MAX_AMMO;
            sync();
          }
        }
        if (Math.ceil(s.time) !== s.lastSec) {
          s.lastSec = Math.ceil(s.time);
          sync();
        }
        if (s.time <= 0) {
          s.time = 0;
          finish();
        }
      }
      if (s.phase !== "over") {
        s.targets.forEach((t) => {
          t.t += dt;
          t.x += t.vx * dt * 60;
          t.y = t.base + Math.sin(t.t * 2 + t.ph) * t.amp;
        });
        s.targets = s.targets.filter((t) => t.x > -80 && t.x < w + 80);
      }
      s.parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.life -= dt * 1.6;
        p.rot += 0.2;
      });
      s.parts = s.parts.filter((p) => p.life > 0);
      s.pops.forEach((p) => {
        p.y -= 40 * dt;
        p.life -= dt * 1.3;
      });
      s.pops = s.pops.filter((p) => p.life > 0);
      s.snow.forEach((f) => {
        f.y += f.v;
        f.x += Math.sin(f.y * 0.02) * 0.3;
        if (f.y > h) {
          f.y = -5;
          f.x = Math.random() * w;
        }
      });
      s.shake *= 0.85;
      s.flash *= 0.8;

      // draw
      ctx.save();
      if (s.shake > 0.3) ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
      if (bg.current) ctx.drawImage(bg.current, 0, 0, w, h);
      // glowing white eyes blinking among the trees
      s.eyes.forEach((eye) => {
        const wave = Math.sin(now * eye.sp + eye.ph);
        const open = Math.max(0, Math.min(1, (wave + 0.15) * 1.4));
        if (open <= 0.04) return;
        ctx.save();
        ctx.globalAlpha = 0.35 + open * 0.65;
        ctx.fillStyle = "#ffffff";
        const gap = eye.s * 2.3;
        const eh = eye.s * 0.65 * open;
        ctx.beginPath();
        ctx.ellipse(eye.x - gap * 0.5, eye.y, eye.s, eh, -0.15, 0, Math.PI * 2);
        ctx.ellipse(eye.x + gap * 0.5, eye.y, eye.s, eh, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      ctx.fillStyle = "rgba(210,230,255,.45)";
      s.snow.forEach((f) => {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 7);
        ctx.fill();
      });
      s.targets.forEach(drawTarget);
      s.parts.forEach((p) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = "#cfeeff";
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.lineTo(p.s * 0.5, 0);
        ctx.lineTo(0, p.s);
        ctx.lineTo(-p.s * 0.5, 0);
        ctx.fill();
        ctx.restore();
      });
      ctx.textAlign = "center";
      s.pops.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.font = "800 24px Cairo, sans-serif";
        ctx.shadowColor = "rgba(0,0,0,.6)";
        ctx.shadowBlur = 6;
        ctx.fillText(p.text, p.x, p.y);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      });
      if (s.flash > 0.05) {
        ctx.fillStyle = `rgba(255,255,255,${s.flash * 0.25})`;
        ctx.fillRect(0, 0, w, h);
      }
      // crosshair
      if (s.mouse.inside && s.phase === "playing") {
        const { x, y } = s.mouse;
        ctx.strokeStyle = s.reload > 0 ? "rgba(255,255,255,.4)" : "#9fdcff";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#9fdcff";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, 7);
        ctx.moveTo(x - 26, y);
        ctx.lineTo(x - 8, y);
        ctx.moveTo(x + 8, y);
        ctx.lineTo(x + 26, y);
        ctx.moveTo(x, y - 26);
        ctx.lineTo(x, y - 8);
        ctx.moveTo(x, y + 8);
        ctx.lineTo(x, y + 26);
        ctx.stroke();
        ctx.shadowBlur = 0;
        if (s.reload > 0) {
          ctx.fillStyle = "#eaf6ff";
          ctx.font = "800 14px Cairo, sans-serif";
          ctx.fillText("تعبئة...", x, y - 34);
        }
      }
      ctx.restore();
      if (g.current.phase === "playing" || g.current.parts.length > 0 || g.current.pops.length > 0) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };
    kickGame.current = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    raf = requestAnimationFrame(loop);

    const pos = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = pos(e);
      g.current.mouse.x = p.x;
      g.current.mouse.y = p.y;
      g.current.mouse.inside = true;
    };
    const onLeave = () => (g.current.mouse.inside = false);
    const reload = () => {
      const s = g.current;
      if (s.phase === "playing" && s.reload <= 0 && s.ammo < MAX_AMMO) {
        s.reload = 1.0;
        sync();
      }
    };
    const onDown = (e: PointerEvent) => {
      const s = g.current;
      if (s.phase !== "playing") return;
      e.preventDefault();
      const { x, y } = pos(e);
      s.mouse.x = x;
      s.mouse.y = y;
      s.mouse.inside = true;
      if (s.reload > 0) return;
      s.ammo--;
      s.shots++;
      s.shake = 7;
      s.flash = 1;
      // hit test (top-most last)
      let hit: Target | null = null;
      let hi = -1;
      for (let i = s.targets.length - 1; i >= 0; i--) {
        const t = s.targets[i];
        if (Math.hypot(t.x - x, t.y - y) <= t.r + 4) {
          hit = t;
          hi = i;
          break;
        }
      }
      if (hit) {
        const d = Math.hypot(hit.x - x, hit.y - y);
        s.targets.splice(hi, 1);
        burst(hit.x, hit.y, 18);
        if (hit.kind === "friend") {
          s.score = Math.max(0, s.score - 20);
          s.combo = 0;
          s.shake = 14;
          s.pops.push({ x: hit.x, y: hit.y, text: "ليش الغراب؟! -20", life: 1, color: "#ff9aa8" });
        } else {
          s.hits++;
          s.combo++;
          const mult = Math.min(5, 1 + Math.floor(s.combo / 3));
          const base = hit.kind === "gold" ? 30 : 10;
          const bull = d < hit.r * 0.3 ? 5 : 0;
          const pts = (base + bull) * mult;
          s.score += pts;
          s.pops.push({
            x: hit.x,
            y: hit.y,
            text: `${bull ? "🎯 " : ""}+${pts}${mult > 1 ? ` ×${mult}` : ""}`,
            life: 1,
            color: hit.kind === "gold" ? "#ffe27a" : "#bfe8ff",
          });
        }
      } else {
        s.combo = 0;
        burst(x, y, 4);
      }
      if (s.ammo <= 0) s.reload = 1.0;
      sync();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "r" || e.key === "R" || e.key === "ق") reload();
    };
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerleave", onLeave);
    cv.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish, sync]);

  const mult = Math.min(5, 1 + Math.floor(ui.combo / 3));

  return (
    <section id="game" className="relative mx-auto max-w-5xl px-5 py-24">
      <SectionTitle en="MINI GAME" title="قنّاص الغابة" sub="لعبة صغيرة تفك بها الملل. صيّد الأهداف وسط الغابة قبل لا ينتهي الوقت!" />

      <Reveal>
        <div className="glass rounded-[2rem] p-3 md:p-4">
          {/* HUD */}
          <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { l: "النقاط", v: ui.score },
              { l: "الوقت", v: `${ui.time}s` },
              { l: "كومبو", v: ui.combo ? `×${mult}` : "—" },
              { l: "أعلى نتيجة", v: best },
            ].map((x) => (
              <div key={x.l} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-center">
                <div className="text-xs text-frost/60">{x.l}</div>
                <div className="font-display text-2xl text-ice">{x.v}</div>
              </div>
            ))}
          </div>

          <div ref={wrap} className="relative overflow-hidden rounded-[1.4rem] border border-white/10">
            <canvas ref={canvas} className="block touch-none" style={{ cursor: phase === "playing" ? "none" : "default" }} />

            {phase !== "playing" && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#050a14]/55 p-4 backdrop-blur-[3px]">
                <div className="glass max-w-md rounded-[2rem] p-7 text-center">
                  {phase === "idle" ? (
                    <>
                      <Crosshair className="mx-auto h-14 w-14 text-ice" />
                      <h3 className="font-ar mt-2 text-4xl">جاهز للصيد؟</h3>
                      <ul className="mt-3 space-y-1 text-right text-frost/80">
                        <li>🎯 اضغط على الأهداف عشان تصيدها</li>
                        <li>⭐ الهدف الذهبي يعطيك ٣٠ نقطة</li>
                        <li>🐦 الغراب لا تصيده! يخصم ٢٠</li>
                        <li>🔫 ٦ طلقات، وتتعبى تلقائي (أو اضغط R)</li>
                        <li>🔥 كل ٣ إصابات متتالية = مضاعف نقاط</li>
                      </ul>
                    </>
                  ) : (
                    <>
                      <div className="text-5xl">{result.newBest ? "🏆" : "🌲"}</div>
                      <h3 className="font-ar mt-1 text-4xl">{result.newBest ? "رقم قياسي جديد!" : "خلص الوقت!"}</h3>
                      <div className="font-display mt-2 text-6xl text-ice">{result.score}</div>
                      <div className="mt-2 text-frost/75">
                        إصابات: {result.hits} · دقتك: {result.acc}%
                      </div>
                      <p className="mt-1 text-sm text-frost/60">
                        {result.score > 400 ? "قنّاص محترف والله 🔥" : result.score > 150 ? "مو بطّال، كمّل!" : "عادي، حتى ليفن يخسر 😂"}
                      </p>
                    </>
                  )}
                  <button onClick={start} className="glass glass-btn mt-5 text-lg">
                    {phase === "idle" ? "ابدأ اللعب" : "العب مرة ثانية"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Ammo */}
          <div className="mt-3 flex items-center justify-center gap-2" aria-label="الذخيرة">
            {Array.from({ length: MAX_AMMO }).map((_, i) => (
              <span
                key={i}
                className="h-7 w-2.5 rounded-t-full transition-all duration-200"
                style={{
                  background: i < ui.ammo ? "linear-gradient(#ffe9a8,#c98a00)" : "rgba(255,255,255,.12)",
                  transform: i < ui.ammo ? "none" : "translateY(4px) scale(.9)",
                  boxShadow: i < ui.ammo ? "0 0 10px rgba(255,210,74,.5)" : "none",
                }}
              />
            ))}
            <span className="mr-3 text-sm text-frost/60">{ui.reloading ? "جاري التعبئة..." : "اضغط R للتعبئة"}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
