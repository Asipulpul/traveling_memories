import type { Metadata } from "next";
import Image from "next/image";
import { family, getAllTrips } from "@/lib/data";
import Reveal from "@/components/Reveal";
import RevealText from "@/components/RevealText";
import Timecode from "@/components/Timecode";

export const metadata: Metadata = {
  title: "About — Sekeluarga",
  description: "The people behind the memories.",
};

export default function AboutPage() {
  const trips = getAllTrips();
  const totalYears = new Set(trips.map((t) => t.year)).size;

  return (
    <main>
      <section className="relative flex h-[70svh] min-h-[560px] w-full items-end overflow-hidden bg-ink px-6 pb-16 pt-32 md:px-10">
        <div className="absolute inset-0 opacity-70">
          <Image
            src={family[0].photo}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/40" />
        </div>

        <div className="relative z-10 max-w-4xl">
          <span className="mb-6 flex items-center gap-4">
            <span className="hairline-solid w-10" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-mist">ABOUT</span>
          </span>
          <RevealText
            as="h1"
            text="The people behind the memories."
            className="text-balance font-display text-[10vw] italic leading-[1] text-paper sm:text-6xl md:text-7xl"
          />
        </div>
      </section>

      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-14 md:grid-cols-[1fr_1.2fr] md:gap-24">
          <Reveal>
            <p className="text-balance font-display text-2xl italic leading-relaxed text-paper/90 md:text-3xl">
              This is our little archive of places, random plans, long
              drives, good food and memories worth keeping.
            </p>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-paper/60 md:text-base">
              No two gatherings look the same — sometimes it&rsquo;s eleven
              of us crammed into a van, sometimes it&rsquo;s three
              generations around one table. This site exists so none of it
              gets lost between group chats.
            </p>
            <div className="mt-10">
              <Timecode label={`${totalYears} YEARS RUNNING`} />
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {family.map((person, i) => (
              <Reveal key={person.id} delay={(i % 6) * 0.05} y={20}>
                <div className="group">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-soft grayscale transition-all duration-700 group-hover:grayscale-0">
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      sizes="(min-width: 640px) 25vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 font-display text-base italic text-paper">
                    {person.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] tracking-[0.06em] text-mist">
                    {person.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
