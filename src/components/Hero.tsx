import { useEffect, useRef } from "react";
import { Ushanka, Rifle, Crosshair, Arrow } from "./Icons";

const LETTERS = ["L", "E", "V", "I", "N"];

function Cube({ s, d, className, style }: { s: number; d: number; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={className} style={{ perspective: 600, ...style }}>
      <div className="cube" style={{ ["--s" as string]: `${s}px`, ["--d" as string]: `${d}s` }}>
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

const Pine = ({ x, h, o }: { x: number; h: number; o: number }) => (
  <g transform={`translate(${x} ${600 - h})`} opacity={o}>
    <path d={`M0 0 L${h * 0.22} ${h * 0.45} H${h * 0.1} L${h * 0.3} ${h * 0.8} H${h * 0.12} L${h * 0.34} ${h} H${-h * 0.34} L${-h * 0.12} ${h * 0.8} H${-h * 0.3} L${-h * 0.1} ${h * 0.45} H${-h * 0.22} Z`} fill="#050a14" />
  </g>
);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onScroll = () => {
      el.style.setProperty("--sy", String(Math.min(window.scrollY, 900)));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={root}
      className="relative min-h-screen w-full overflow-hidden"
      style={{ ["--mx" as string]: 0, ["--my" as string]: 0, ["--sy" as string]: 0 }}
    >
      <style>{`
        @keyframes letterIn { 0% { opacity:0; transform: translateZ(-300px) rotateX(-90deg) translateY(80px);} 100% { opacity:1; transform:none; } }
        @keyframes portraitIn { 0% { opacity:0; transform: translateY(80px) scale(.92); } 100% { opacity:1; transform:none; } }
        @keyframes glowPulse { 0%,100% { opacity:.55; transform: scale(1) } 50% { opacity:.9; transform: scale(1.12) } }
        @keyframes orbit { from { transform: rotateX(var(--rx)) rotateY(var(--ry,0deg)) rotateZ(0deg);} to { transform: rotateX(var(--rx)) rotateY(var(--ry,0deg)) rotateZ(360deg);} }
        @keyframes bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(14px) } }
      `}</style>

      {/* Giant outlined word behind */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[8%] flex select-none justify-center font-display"
        style={{
          transform: "translate3d(calc(var(--mx) * -30px), calc(var(--my) * -18px - var(--sy) * 0.15px), 0)",
        }}
        aria-hidden
      >
        <span className="stroke-text text-[34vw] leading-none opacity-40 md:text-[26vw]" dir="ltr">
          LEVIN
        </span>
      </div>

      {/* Orbit rings */}
      <div
        className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2"
        style={{ perspective: 1000, transform: "translate3d(calc(-50% + var(--mx) * 18px), calc(-50% + var(--my) * 12px), 0)" }}
        aria-hidden
      >
        <div className="relative h-[min(92vw,760px)] w-[min(92vw,760px)] preserve-3d">
          <div className="ring3d inset-0" style={{ ["--rx" as string]: "72deg", animation: "orbit 22s linear infinite" }} />
          <div className="ring3d inset-[8%]" style={{ ["--rx" as string]: "72deg", ["--ry" as string]: "35deg", animation: "orbit 30s linear infinite reverse", borderStyle: "dashed" }} />
          <div className="ring3d inset-[18%]" style={{ ["--rx" as string]: "72deg", ["--ry" as string]: "-40deg", animation: "orbit 16s linear infinite" }} />
        </div>
      </div>

      {/* Floating 3D cubes */}
      <Cube s={70} d={20} className="pointer-events-none absolute right-[8%] top-[18%] hidden md:block" style={{ transform: "translate3d(calc(var(--mx) * 50px), calc(var(--my) * 40px), 0)" }} />
      <Cube s={44} d={14} className="pointer-events-none absolute left-[10%] top-[30%] hidden md:block" style={{ transform: "translate3d(calc(var(--mx) * -70px), calc(var(--my) * -30px), 0)" }} />
      <Cube s={96} d={28} className="pointer-events-none absolute left-[6%] bottom-[22%] hidden lg:block" style={{ transform: "translate3d(calc(var(--mx) * -40px), calc(var(--my) * 50px), 0)" }} />
      <Cube s={36} d={12} className="pointer-events-none absolute right-[14%] bottom-[28%] hidden md:block" style={{ transform: "translate3d(calc(var(--mx) * 80px), calc(var(--my) * -40px), 0)" }} />

      {/* Glass ushanka badge */}
      <div
        className="pointer-events-none absolute left-[5%] top-[14%] hidden md:block"
        style={{ transform: "translate3d(calc(var(--mx) * -45px), calc(var(--my) * -25px), 0)" }}
      >
        <div className="glass floaty rounded-[2rem] p-5" style={{ ["--r" as string]: "-8deg" }}>
          <Ushanka className="h-24 w-24 drop-shadow-[0_0_18px_rgba(159,220,255,.6)]" />
        </div>
      </div>

      {/* Glass rifle */}
      <div
        className="pointer-events-none absolute bottom-[26%] right-[3%] hidden lg:block"
        style={{ transform: "translate3d(calc(var(--mx) * 55px), calc(var(--my) * 20px), 0) rotate(-14deg)" }}
      >
        <div className="glass floaty rounded-[2rem] px-6 py-4" style={{ ["--r" as string]: "0deg", animationDelay: "-3s" }}>
          <Rifle className="w-72 drop-shadow-[0_0_14px_rgba(159,220,255,.5)]" />
        </div>
      </div>

      {/* Glow behind portrait */}
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(159,220,255,.55), rgba(106,167,255,.18) 45%, transparent 70%)",
          animation: "glowPulse 5s ease-in-out infinite",
        }}
      />

      {/* Portrait (background removed) */}
      <div
        className="pointer-events-none absolute bottom-[10%] left-1/2 w-[min(88vw,640px)]"
        style={{
          transform: "translate3d(calc(-50% + var(--mx) * 22px), calc(var(--my) * 12px + var(--sy) * -0.08px), 0) rotateY(calc(var(--mx) * 6deg))",
          perspective: 1000,
        }}
      >
        <img
          src="img/me/cut2.webp"
          alt="LEVIN"
          className="w-full select-none"
          draggable={false}
          style={{
            animation: "portraitIn 1.6s cubic-bezier(.2,.8,.2,1) .3s both",
            filter: "drop-shadow(0 0 28px rgba(159,220,255,.55)) drop-shadow(0 0 2px rgba(255,255,255,.7))",
            WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
          }}
        />
      </div>

      {/* Mountains + pines */}
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 w-full" viewBox="0 0 1440 600" preserveAspectRatio="none" style={{ height: "46%" }} aria-hidden>
        <defs>
          <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b3f6b" stopOpacity=".7" />
            <stop offset="1" stopColor="#0a1226" />
          </linearGradient>
          <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#16244a" />
            <stop offset="1" stopColor="#060c1c" />
          </linearGradient>
        </defs>
        <path d="M0 380 L160 250 L260 330 L420 170 L560 320 L700 220 L860 340 L1000 190 L1160 330 L1300 240 L1440 330 V600 H0Z" fill="url(#m1)" />
        <path d="M420 170 l30 40 -22 -8 -20 28 -18 -26z M1000 190 l28 38 -20 -6 -20 26 -16 -24z M700 220 l24 32 -18 -5 -16 22 -14 -20z" fill="#dff3ff" opacity=".55" />
        <path d="M0 470 L120 400 L260 460 L420 380 L600 470 L780 400 L960 470 L1120 390 L1300 460 L1440 410 V600 H0Z" fill="url(#m2)" />
        {[40, 110, 190, 300, 380, 520, 640, 760, 880, 1010, 1100, 1210, 1290, 1390].map((x, i) => (
          <Pine key={x} x={x} h={90 + ((i * 37) % 70)} o={0.9} />
        ))}
        <rect y="560" width="1440" height="40" fill="#050a14" />
      </svg>

      {/* Foreground content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center px-5 pb-10 pt-12 text-center">
        <div className="glass mb-3 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-ice" style={{ animation: "portraitIn 1s ease .1s both" }}>
          <span className="h-2 w-2 animate-pulse rounded-full bg-ice" />
          أهلين فيك، يا الغالي ❄
        </div>

        <h1 className="font-display mt-1 flex select-none justify-center gap-[0.02em] text-[22vw] leading-[0.95] sm:text-[17vw] md:text-[13vw]" dir="ltr" style={{ perspective: 900 }} aria-label="LEVIN">
          {LETTERS.map((l, i) => (
            <span
              key={i}
              className="shimmer inline-block"
              style={{
                animation: `letterIn 1.1s cubic-bezier(.2,.9,.2,1) ${0.15 * i + 0.2}s both, shimmer 5s linear infinite`,
                filter: "drop-shadow(0 8px 22px rgba(106,167,255,.55))",
                transform: `translateZ(${i % 2 ? 30 : 0}px)`,
              }}
            >
              {l}
            </span>
          ))}
        </h1>

        <p className="font-ar mt-2 max-w-2xl text-xl text-frost/90 md:text-3xl" style={{ animation: "portraitIn 1s ease .8s both" }}>
          صانع محتوى <span className="ice-text">سعودي</span> دخل صناعة المحتوى بالخطأ الصدق 😅
        </p>

        <div className="flex-1" />

        <div className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-3" style={{ animation: "portraitIn 1.2s ease 1.4s both" }}>
          <button onClick={() => go("socials")} className="glass glass-btn text-lg">
            تابعني الحين <Arrow className="h-5 w-5" />
          </button>
          <button onClick={() => go("game")} className="glass glass-btn text-lg">
            <Crosshair className="h-6 w-6 text-ice" /> العب وصيّد
          </button>
        </div>

        <button
          onClick={() => go("about")}
          className="relative z-20 mt-8 flex flex-col items-center gap-1 text-sm text-frost/60"
          style={{ animation: "bob 2.4s ease-in-out infinite" }}
          aria-label="انزل تحت"
        >
          <span>انزل تحت</span>
          <span className="h-9 w-5 rounded-full border border-frost/40 p-1">
            <span className="block h-2 w-full rounded-full bg-ice" />
          </span>
        </button>
      </div>
    </section>
  );
}
