import Link from "next/link";
import Image from "next/image";
import { getTripsByYear } from "@/lib/data";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

export default function MemoryTimeline() {
  const groups = getTripsByYear();

  return (
    <section id="memories" className="scroll-mt-24 px-6 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1680px]">
        <Reveal className="mb-14 md:mb-20">
          <span className="mb-4 flex items-center gap-4">
            <span className="hairline-solid w-10" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-mist">
              MEMORY TIMELINE
            </span>
          </span>
          <RevealText
            as="h2"
            text="Every trip we kept."
            className="font-display text-[11vw] italic leading-[0.95] text-paper sm:text-6xl md:text-7xl"
          />
        </Reveal>

        {groups.map(([year, trips]) => (
          <div
            key={year}
            className="grid grid-cols-1 gap-6 border-t border-ink-line py-12 md:grid-cols-[220px_1fr] md:gap-16 md:py-16"
          >
            <div className="md:sticky md:top-32 md:self-start">
              <span className="font-display text-6xl italic text-mist/25 md:text-8xl">
                {year}
              </span>
            </div>

            <div className="flex flex-col">
              {trips.map((trip, i) => (
                <div key={trip.slug}>
                  <Link
                    href={`/trips/${trip.slug}`}
                    data-cursor="VIEW"
                    className="group/row relative flex flex-col gap-4 border-b border-ink-line py-7 first:pt-0 md:flex-row md:items-center md:justify-between md:gap-8"
                  >
                    <div className="flex items-baseline gap-5 md:gap-8">
                      <span className="font-mono text-[11px] text-mist/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-4xl italic text-paper transition-all duration-500 ease-out group-hover/row:translate-x-2 group-hover/row:text-brass-soft sm:text-5xl md:text-6xl">
                        {trip.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-6 pl-12 md:pl-0">
                      <span className="font-mono text-[11px] tracking-[0.12em] text-mist">
                        {trip.dateLabel}
                      </span>

                      <div className="relative h-16 w-24 shrink-0 overflow-hidden opacity-0 -translate-x-3 scale-95 transition-all duration-500 ease-out group-hover/row:translate-x-0 group-hover/row:scale-100 group-hover/row:opacity-100 md:h-20 md:w-32">
                        <Image
                          src={trip.coverImage}
                          alt={trip.title}
                          fill
                          sizes="150px"
                          className="object-cover"
                        />
                      </div>

                      <span className="hidden font-mono text-lg text-paper/60 transition-transform duration-500 group-hover/row:translate-x-1 group-hover/row:text-brass-soft md:inline">
                        →
                      </span>
                    </div>
                  </Link>

                  {i < trips.length - 1 && (
                    <div className="flex justify-center py-1 text-mist/30">
                      <span className="font-mono text-xs">↓</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
