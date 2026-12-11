import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { SectionTitle } from "./Collections";
import { YouTube, TikTok, Instagram, Arrow } from "./Icons";
import { links } from "../data";

const items = [
  {
    name: "يوتيوب",
    en: "YouTube",
    handle: "@levan_7x",
    desc: "فيديوهاتي الطويلة وكل جديد أنزله.",
    href: links.youtube,
    Icon: YouTube,
    glow: "rgba(255,255,255,.35)",
  },
  {
    name: "تيك توك",
    en: "TikTok",
    handle: "@laevn36",
    desc: "مقاطع قصيرة وضحك وقطع من حياتي.",
    href: links.tiktok,
    Icon: TikTok,
    glow: "rgba(120,230,255,.45)",
  },
  {
    name: "انستقرام",
    en: "Instagram",
    handle: "@levan_36x",
    desc: "صور وستوريات ومتابعة يومياتي.",
    href: links.instagram,
    Icon: Instagram,
    glow: "rgba(170,160,255,.45)",
  },
];

export default function Socials() {
  return (
    <section id="socials" className="relative mx-auto max-w-6xl px-5 py-24">
      <SectionTitle en="FOLLOW ME" title="تابعني" sub="حساباتي كلها هنا.. اضغط وتعال سلّم علي." />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((s, i) => (
          <Reveal key={s.en} delay={i * 120}>
            <Tilt max={12}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass group block rounded-[2rem] p-7 text-center no-underline"
              >
                <div
                  className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[1.6rem] border border-white/20 bg-white/10 text-white transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6"
                  style={{ boxShadow: `0 0 50px ${s.glow}, inset 0 1px 0 rgba(255,255,255,.5)`, transform: "translateZ(50px)" }}
                >
                  <s.Icon className="h-12 w-12" />
                </div>
                <div className="font-ar text-4xl text-white">{s.name}</div>
                <div className="font-display text-xs tracking-[0.3em] text-ice/70" dir="ltr">
                  {s.en}
                </div>
                <div className="mt-3 inline-block rounded-full bg-white/10 px-4 py-1 font-bold text-ice" dir="ltr">
                  {s.handle}
                </div>
                <p className="mt-3 text-frost/70">{s.desc}</p>
                <div className="mt-5 inline-flex items-center gap-2 font-bold text-ice transition-all group-hover:gap-4">
                  افتح الحساب <Arrow className="h-5 w-5" />
                </div>
              </a>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
