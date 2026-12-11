import Tilt from "./Tilt";
import Reveal from "./Reveal";
import { SectionTitle } from "./Collections";
import { Ushanka } from "./Icons";

const stats = [
  { k: "0", v: "مشاهدات صاعدة", icon: "📉" },
  { k: "100%", v: "مو طايق نفسه", icon: "😮‍💨" },
  { k: "∞", v: "ثلج وبرد", icon: "❄️" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-5 py-24">
      <SectionTitle en="ABOUT ME" title="نبذة عني" />

      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* Visual with 3 poses */}
        <Reveal className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-[620px]">
            <div
              className="absolute inset-[8%] rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(159,220,255,.55), rgba(106,167,255,.15) 60%, transparent 75%)" }}
            />
            <Tilt max={8} scale={1.02} className="relative">
              <img
                src="img/me/cut3.webp"
                alt="ليفن بثلاث وضعيات"
                loading="lazy"
                className="relative w-full"
                style={{ filter: "drop-shadow(0 0 26px rgba(159,220,255,.55)) drop-shadow(0 0 2px rgba(255,255,255,.6))" }}
              />
            </Tilt>
            <div className="glass floaty absolute -bottom-2 right-2 rounded-2xl p-3" style={{ ["--r" as string]: "6deg" }}>
              <Ushanka className="h-14 w-14" />
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <Reveal className="order-2 lg:order-1" delay={150}>
          <Tilt max={4} scale={1.01} className="glass rounded-[2rem] p-7 md:p-10">
            <div className="font-display text-xs tracking-[0.4em] text-ice/70" dir="ltr">
              WHO IS LEVIN?
            </div>
            <h3 className="font-ar mt-2 text-4xl text-white md:text-5xl">
              أنا <span className="ice-text">ليفن</span> 👋
            </h3>
            <p className="mt-5 text-lg leading-loose text-frost/85 md:text-xl">
              صانع محتوى <b className="text-ice">غير صاعد</b>، ومو طايق نفسي بصراحة 😂 بس كل يوم أصحى وأقول
              «يالله نسوي شي جديد»، يمكن يوم من الأيام يطلع لنا حظ.
            </p>
            <p className="mt-3 text-lg leading-loose text-frost/70">
              أحب الشتا والبرد، وأعشق أجواء الصيد والقبعة الروسية، وبين لعبة وأنمي أسوي محتوى على قدّي. لو
              عجبك اللي أسويه، تابعني وادعمني، وإن ما عجبك.. عادي، أنا أول واحد ما عجبني 😅
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.v} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
                  <div className="text-xl">{s.icon}</div>
                  <div className="font-display text-2xl text-ice md:text-3xl">{s.k}</div>
                  <div className="text-xs text-frost/70 md:text-sm">{s.v}</div>
                </div>
              ))}
            </div>
          </Tilt>
        </Reveal>
      </div>

      {/* Moments */}
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {[
          { src: "img/me/pic1.jpg", cap: "Absolute Cinema 🎬", sub: "وجهي لما أشوف محتوى ممتاز" },
          { src: "img/me/pic4.jpg", cap: "وسط الغابة 🌲", sub: "هنا أفكر وين رحت بحياتي" },
        ].map((p, i) => (
          <Reveal key={p.src} delay={i * 150}>
            <Tilt className="group">
              <div className="glass rounded-[2rem] p-3">
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <img src={p.src} alt={p.cap} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a14]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5" style={{ transform: "translateZ(30px)" }}>
                    <div className="font-ar text-3xl text-white">{p.cap}</div>
                    <div className="text-sm text-frost/75">{p.sub}</div>
                  </div>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
