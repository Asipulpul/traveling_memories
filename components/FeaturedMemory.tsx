"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Trip } from "@/lib/types";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

export default function FeaturedMemory({ trip }: { trip: Trip }) {
  return (
    <section className="relative px-6 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32">
      <div className="mx-auto max-w-[1680px]">
        <Reveal>
          <div className="mb-10 flex items-center gap-4 md:mb-14">
            <span className="hairline-solid w-10" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-mist">
              FEATURED MEMORY
            </span>
          </div>
        </Reveal>

        <Link
          href={`/trips/${trip.slug}`}
          data-cursor="VIEW"
          className="group relative block"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[16/8.5]">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={trip.coverImage}
                alt={trip.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/10 opacity-90 transition-opacity duration-700 group-hover:opacity-70" />

            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-paper">
                EXPLORE MEMORY
                <span className="transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-12">
              <RevealText
                as="h2"
                text={trip.title}
                className="font-display text-[15vw] italic leading-[0.9] text-paper sm:text-[9vw] md:text-[6.5vw]"
              />
              <div className="font-mono text-xs tracking-[0.15em] text-paper/80 md:text-right">
                <p>{trip.dateLabel}</p>
                <p className="mt-1 text-mist">{trip.location.toUpperCase()}, {trip.country.toUpperCase()}</p>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
