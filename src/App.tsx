import SnowCursor from "./components/SnowCursor";
import Hero from "./components/Hero";
import About from "./components/About";
import { Characters, Games, AnimeCarousel } from "./components/Collections";
import MiniGame from "./components/MiniGame";
import Socials from "./components/Socials";
import DiscordCard from "./components/DiscordCard";
import { Ushanka } from "./components/Icons";

export default function App() {
  return (
    <div className="relative">
      <div className="bg-scene" />
      <div className="aurora a1" />
      <div className="aurora a2" />
      <div className="aurora a3" />
      <div className="grain" />
      <SnowCursor />

      <main>
        <Hero />
        <About />
        <Characters />
        <Games />
        <AnimeCarousel />
        <MiniGame />
        <Socials />
        <DiscordCard />
      </main>

      <footer className="relative mt-10 pb-12 pt-6 text-center">
        <div className="frost-line mx-auto mb-8 w-2/3" />
        <Ushanka className="mx-auto h-14 w-14 opacity-80" />
        <div className="font-display shimmer mt-2 text-4xl" dir="ltr">
          LEVIN
        </div>
        <p className="mt-2 text-frost/55">
          صنع بواسطة{" "}
          <a
            href="https://mr-tivix.ai.studio/#about"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-ice underline underline-offset-4 transition-colors hover:text-white"
          >
            MR TIVIX
          </a>{" "}
          — جميع الحقوق محفوظة لـ ليفن © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
