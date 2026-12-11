import { useState } from "react";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { Discord, Lock } from "./Icons";
import { links } from "../data";

export default function DiscordCard() {
  const [ok, setOk] = useState(false);

  return (
    <section className="relative mx-auto max-w-5xl px-5 py-24">
      <Reveal>
        <Tilt max={5} scale={1.01}>
          <div className="glass relative rounded-[2.4rem] p-8 md:p-14">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#7a7cff]/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#5fe3ff]/20 blur-3xl" />

            <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr]">
              <div
                className="pulse mx-auto flex h-32 w-32 items-center justify-center rounded-[2rem] border border-white/25 bg-gradient-to-br from-[#7a7cff]/50 to-[#5fe3ff]/20 text-white"
                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,.5), 0 0 60px rgba(122,124,255,.5)" }}
              >
                <Discord className="h-16 w-16" />
              </div>

              <div className="text-center md:text-right">
                <div className="glass mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold text-ice">
                  <Lock className="h-4 w-4" /> مخصص لصنّاع المحتوى فقط
                </div>
                <h2 className="font-ar text-5xl md:text-6xl">
                  سيرفر <span className="ice-text">الصاعدين</span>
                </h2>
                <p className="mt-3 text-lg leading-loose text-frost/80">
                  مجتمع لصنّاع المحتوى اللي يبون يطلعون ويطوّرون نفسهم. نتبادل الخبرات والأفكار ونشجّع بعض.
                </p>
                <p className="mt-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base font-semibold text-frost">
                  ⚠️ انتبه: السيرفر ما يدخله إلا <b className="text-ice">صنّاع المحتوى</b>. لو إنت مو صانع محتوى لا تتعب نفسك، بيتم طردك 😅
                </p>

                <label className="mt-5 flex cursor-pointer items-center justify-center gap-3 text-frost md:justify-start">
                  <input
                    type="checkbox"
                    checked={ok}
                    onChange={(e) => setOk(e.target.checked)}
                    className="h-5 w-5 accent-[#9fdcff]"
                  />
                  <span>أؤكد إني صانع محتوى وأبي أدخل السيرفر</span>
                </label>

                <div className="mt-5 flex justify-center md:justify-start">
                  <a
                    href={ok ? links.discord : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!ok}
                    onClick={(e) => !ok && e.preventDefault()}
                    className={`glass glass-btn text-lg ${ok ? "" : "pointer-events-auto opacity-45"}`}
                    style={!ok ? { cursor: "not-allowed" } : { background: "linear-gradient(135deg, rgba(122,124,255,.55), rgba(95,227,255,.25))" }}
                  >
                    <Discord className="h-6 w-6" />
                    {ok ? "ادخل السيرفر" : "أكّد أول عشان تدخل"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Tilt>
      </Reveal>
    </section>
  );
}
