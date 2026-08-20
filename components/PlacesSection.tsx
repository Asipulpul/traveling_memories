"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Place } from "@/lib/types";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

export default function PlacesSection({ places }: { places: Place[] }) {
  const [active, setActive] = useState(0);
  const current = places[active];

  return (
    <section className="px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1680px]">
        <Reveal className="mb-14 md:mb-20">
          <span className="mb-4 flex items-center gap-4">
            <span className="hairline-solid w-10" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-mist">
              PLACES WE WENT
            </span>
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col">
            {places.map((place, i) => (
              <button
                key={place.id}
                type="button"
                data-cursor="VIEW"
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group flex items-baseline justify-between border-b border-ink-line py-6 text-left transition-colors first:pt-0 md:py-8 ${
                  active === i ? "text-brass-soft" : "text-paper"
                }`}
              >
                <RevealText
                  as="h3"
                  text={place.name}
                  className="font-display text-[11vw] italic leading-none sm:text-6xl md:text-7xl"
                />
                <span className="font-mono text-[11px] tracking-[0.15em] text-mist">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-soft md:aspect-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                {current.note && (
                  <p className="absolute bottom-0 left-0 p-6 font-mono text-xs tracking-[0.05em] text-paper/90 md:p-8">
                    {current.note}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
