import { Calendar, Facebook, Flame, Instagram } from "lucide-react";
import { FACEBOOK_URL, INSTAGRAM_URL, lineup2026 } from "./data";

export default function Lineup2026() {
  return (
    <section id="lineup" className="py-24 px-5 relative">
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-5xl mx-auto relative">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-px w-8 bg-primary" />
          <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-primary">
            Lineup 2026 · Hot Edition
          </span>
        </div>
        <h2 className="font-display text-5xl sm:text-7xl uppercase italic tracking-tight">
          Artistët
        </h2>
        <p className="text-muted-foreground mt-3 max-w-md">
          Konfirmimet e para — më shumë së shpejti.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 gap-4 sm:gap-6">
          {lineup2026.map((artist) => (
            <figure
              key={artist.name}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
            >
              <img
                src={artist.image}
                alt={`${artist.name} — ChilliFestë 2026`}
                loading="lazy"
                decoding="async"
                className="w-full h-auto group-hover:scale-[1.02] transition duration-500"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-background via-background/90 to-transparent">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-primary font-bold">
                  <Calendar size={12} aria-hidden />
                  {artist.date}
                </div>
                <div className="font-display text-2xl sm:text-3xl mt-0.5 italic">
                  {artist.name}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-border bg-card/60 p-6 sm:p-8 text-center">
          <div className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/50 px-3 py-1 rounded-full mb-4">
            <Flame size={12} className="text-primary" aria-hidden />
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
              Më shumë së shpejti
            </span>
          </div>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto">
            Ndiq lajmet e para në Instagram dhe Facebook.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:scale-105 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Instagram size={16} aria-hidden /> @chillifeste
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/50 text-foreground px-5 py-2.5 text-sm font-semibold hover:bg-primary/10 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Facebook size={16} aria-hidden /> chillifeste
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
