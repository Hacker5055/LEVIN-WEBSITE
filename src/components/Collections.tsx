import { useEffect, useRef, useState } from "react";
import Tilt from "./Tilt";
import Reveal from "./Reveal";
import { characters, games, animes, type Item } from "../data";
import { Arrow } from "./Icons";

export function SectionTitle({ en, title, sub }: { en: string; title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <div className="font-display text-xs tracking-[0.5em] text-ice/70 md:text-sm" dir="ltr">
        — {en} —
      </div>
      <h2 className="font-ar mt-3 text-5xl md:text-7xl">
        <span className="ice-text">{title}</span>
      </h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-lg text-frost/70">{sub}</p>}
      <div className="frost-line mx-auto mt-6 w-56" />
    </Reveal>
  );
}

function MediaCard({ item, ratio = "3/4", i = 0 }: { item: Item; ratio?: string; i?: number }) {
  return (
    <Reveal delay={i * 90}>
      <Tilt className="group relative rounded-[1.6rem]">
        <div className="glass rounded-[1.6rem] p-2.5" style={{ transform: "translateZ(0)" }}>
          <div className="relative overflow-hidden rounded-[1.2rem]" style={{ aspectRatio: ratio }}>
            <img
              src={item.img}
              alt={item.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-[#050a14]/30 to-transparent" />
            <span className="glass absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-ice">{item.tag}</span>

            <div className="absolute inset-x-0 bottom-0 p-4" style={{ transform: "translateZ(40px)" }}>
              <div className="font-ar text-2xl leading-tight text-white md:text-3xl">{item.name}</div>
              {item.en && (
                <div className="font-display mt-0.5 text-[11px] tracking-wider text-ice/80" dir="ltr">
                  {item.en}
                </div>
              )}
              <div className="mt-2 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-frost backdrop-blur">
                من: {item.from}
              </div>
              <p className="mt-0 max-h-0 overflow-hidden text-sm leading-relaxed text-frost/85 opacity-0 transition-all duration-500 group-hover:mt-2 group-hover:max-h-24 group-hover:opacity-100">
                {item.note}
              </p>
            </div>
          </div>
        </div>
      </Tilt>
    </Reveal>
  );
}

export function Characters() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24">
      <SectionTitle en="FAVORITE CHARACTERS" title="شخصياتي المفضلة" sub="الشخصيات اللي سكنت قلبي، ومعها اسم العمل اللي طلعت منه." />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
        {characters.map((c, i) => (
          <MediaCard key={c.name} item={c} i={i} ratio="3/4.3" />
        ))}
      </div>
    </section>
  );
}

export function Games() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24">
      <SectionTitle en="FAVORITE GAMES" title="ألعابي المفضلة" sub="ألعاب ضيّعت فيها ساعات عمري وما ندمت." />
      <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {games.map((g, i) => (
          <MediaCard key={g.name} item={g} i={i} ratio="3/4.2" />
        ))}
      </div>
    </section>
  );
}

export function AnimeCarousel() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [w, setW] = useState(250);
  const n = animes.length;
  const step = 360 / n;
  const drag = useRef<{ x: number; id: number } | null>(null);

  useEffect(() => {
    const onR = () => setW(window.innerWidth < 640 ? 170 : window.innerWidth < 1024 ? 210 : 250);
    onR();
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((v) => v + 1), 4200);
    return () => clearInterval(t);
  }, [paused]);

  const R = (w / 2 / Math.tan(Math.PI / n)) * 1.5;
  const h = w * 1.5;
  const active = ((idx % n) + n) % n;
  const cur = animes[active];

  return (
    <section className="relative overflow-hidden py-24">
      <SectionTitle en="FAVORITE ANIME" title="انمياتي المفضلة" sub="اسحب أو اضغط على الأسهم وتفرّج على القائمة بشكل 3D." />

      <div
        className="relative mx-auto select-none"
        style={{ height: h + 90, perspective: 1500, touchAction: "pan-y" }}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => {
          setPaused(false);
          drag.current = null;
        }}
        onPointerDown={(e) => (drag.current = { x: e.clientX, id: e.pointerId })}
        onPointerUp={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 40) setIdx((v) => v + (dx > 0 ? -1 : 1));
          drag.current = null;
        }}
      >
        <div
          className="carousel3d absolute left-1/2 top-8"
          style={{
            width: w,
            height: h,
            marginLeft: -w / 2,
            transform: `translateZ(${-R}px) rotateY(${-idx * step}deg)`,
          }}
        >
          {animes.map((a, i) => {
            const isActive = i === active;
            return (
              <div
                key={a.name}
                className="absolute inset-0"
                style={{ transform: `rotateY(${i * step}deg) translateZ(${R}px)` }}
                onClick={() => {
                  // rotate to this item by shortest path
                  let diff = i - active;
                  if (diff > n / 2) diff -= n;
                  if (diff < -n / 2) diff += n;
                  setIdx((v) => v + diff);
                }}
              >
                <div
                  className="h-full w-full overflow-hidden rounded-[1.4rem] border border-white/20 bg-white/10 p-2 transition-all duration-700"
                  style={{
                    opacity: isActive ? 1 : 0.55,
                    boxShadow: isActive
                      ? "0 0 60px rgba(159,220,255,.45), inset 0 1px 0 rgba(255,255,255,.5)"
                      : "0 20px 45px -15px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,.2)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <img src={a.img} alt={a.name} draggable={false} className="h-full w-full rounded-[1.1rem] object-cover" />
                </div>
                {/* reflection */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-full mt-2 overflow-hidden rounded-[1.4rem] opacity-25"
                  style={{
                    height: h * 0.3,
                    transform: "scaleY(-1)",
                    WebkitMaskImage: "linear-gradient(to top, #000, transparent 80%)",
                    maskImage: "linear-gradient(to top, #000, transparent 80%)",
                  }}
                >
                  <img src={a.img} alt="" className="h-full w-full object-cover object-bottom" style={{ height: h }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-4 flex max-w-xl items-center justify-center gap-4 px-5">
        <button onClick={() => setIdx((v) => v - 1)} className="glass glass-btn !p-3" aria-label="السابق">
          <Arrow className="h-5 w-5 rotate-180" />
        </button>
        <div className="glass min-w-0 flex-1 rounded-3xl px-6 py-4 text-center" key={active}>
          <div className="font-display text-[11px] tracking-widest text-ice/80" dir="ltr">
            {cur.en}
          </div>
          <div className="font-ar mt-1 text-3xl text-white md:text-4xl">{cur.name}</div>
          <p className="mt-1 text-sm text-frost/75">{cur.note}</p>
          <span className="mt-2 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-ice">{cur.tag}</span>
        </div>
        <button onClick={() => setIdx((v) => v + 1)} className="glass glass-btn !p-3" aria-label="التالي">
          <Arrow className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {animes.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? "w-8 bg-ice" : "w-3 bg-white/25"}`} />
        ))}
      </div>
    </section>
  );
}
