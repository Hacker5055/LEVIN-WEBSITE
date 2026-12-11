import { Ushanka, Rifle, Crosshair, Arrow } from "./Icons";

const LETTERS = ["L", "E", "V", "I", "N"];

const Pine = ({ x, h, o }: { x: number; h: number; o: number }) => (
  <g transform={`translate(${x} ${600 - h})`} opacity={o}>
    <path d={`M0 0 L${h * 0.22} ${h * 0.45} H${h * 0.1} L${h * 0.3} ${h * 0.8} H${h * 0.12} L${h * 0.34} ${h} H${-h * 0.34} L${-h * 0.12} ${h * 0.8} H${-h * 0.3} L${-h * 0.1} ${h * 0.45} H${-h * 0.22} Z`} fill="#050a14" />
  </g>
);

export default function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <style>{`
        @keyframes letterIn { 0% { opacity:0; transform: translateY(30px);} 100% { opacity:1; transform:none; } }
        @keyframes portraitIn { 0% { opacity:0; transform: translateY(40px); } 100% { opacity:1; transform:none; } }
        @keyframes bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(10px) } }
      `}</style>

      {/* Giant outlined word behind */}
      <div className="pointer-events-none absolute inset-x-0 top-[6%] flex select-none justify-center font-display" aria-hidden>
        <span className="stroke-text text-[34vw] leading-none opacity-35 md:text-[26vw]" dir="ltr">
          LEVIN
        </span>
      </div>

      {/* Glass ushanka badge */}
      <div className="pointer-events-none absolute left-[5%] top-[14%] hidden md:block">
        <div className="glass rounded-[2rem] p-5" style={{ transform: "rotate(-8deg)" }}>
          <Ushanka className="h-20 w-20" />
        </div>
      </div>

      {/* Glass rifle */}
      <div className="pointer-events-none absolute bottom-[26%] right-[3%] hidden lg:block" style={{ transform: "rotate(-14deg)" }}>
        <div className="glass rounded-[2rem] px-6 py-4">
          <Rifle className="w-64" />
        </div>
      </div>

      {/* Subtle glow behind portrait */}
      <div
        className="pointer-events-none absolute left-1/2 bottom-[6%] h-[52vmin] w-[52vmin] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(159,220,255,.32), rgba(106,167,255,.08) 48%, transparent 72%)",
        }}
      />

      {/* Portrait lowered so LEVIN and subtitle are clearly readable above */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 w-[min(78vw,460px)] -translate-x-1/2 translate-y-[4%]">
        <img
          src="img/me/hero-char.png"
          alt="LEVIN"
          className="w-full select-none"
          draggable={false}
          style={{
            animation: "portraitIn .9s cubic-bezier(.2,.8,.2,1) .15s both",
            WebkitMaskImage: "linear-gradient(to bottom, #000 76%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, #000 76%, transparent 100%)",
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
          أهلين فيك، يا الغالي 🌲
        </div>

        <h1 className="font-display mt-1 flex select-none justify-center gap-[0.02em] text-[20vw] leading-[0.92] sm:text-[15vw] md:text-[11vw]" dir="ltr" aria-label="LEVIN">
          {LETTERS.map((l, i) => (
            <span
              key={i}
              className="shimmer inline-block"
              style={{
                animation: `letterIn .7s cubic-bezier(.2,.9,.2,1) ${0.08 * i + 0.1}s both`,
              }}
            >
              {l}
            </span>
          ))}
        </h1>

        <p className="font-ar mt-2 max-w-2xl rounded-full bg-[#050811]/60 px-5 py-1.5 text-xl text-frost/95 shadow-lg md:text-2xl" style={{ animation: "portraitIn .7s ease .45s both" }}>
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
