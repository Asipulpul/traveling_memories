import Link from "next/link";
import Image from "next/image";
import { Trip } from "@/lib/types";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

export default function TripClosing({ trip }: { trip: Trip }) {
  return (
    <section className="relative flex h-[90svh] w-full flex-col justify-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Image
          src={trip.favoriteMoment.image}
          alt={trip.title}
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      </div>

      <div className="relative z-10 px-6 pb-20 md:px-10 md:pb-28">
        <RevealText
          as="h2"
          text={trip.closingLine}
          className="text-balance font-display text-[9vw] italic leading-[1.05] text-paper sm:text-5xl md:text-6xl"
        />

        <Reveal delay={0.3} className="mt-12">
          <Link
            href="/#memories"
            data-cursor="BACK"
            className="group inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-paper/80 transition-colors hover:text-brass-soft"
          >
            <span className="transition-transform duration-500 group-hover:-translate-x-2">
              ←
            </span>
            BACK TO MEMORIES
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
