"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Photo } from "@/lib/types";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

const offsetClasses = [
  "md:mt-0",
  "md:mt-16",
  "md:mt-6",
  "md:mt-24",
];

export default function PhotoStory({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sorted = [...photos].sort((a, b) => a.order - b.order);

  return (
    <section className="px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1680px]">
        <Reveal className="mb-14 md:mb-20">
          <span className="mb-4 flex items-center gap-4">
            <span className="hairline-solid w-10" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-mist">
              PHOTO STORY
            </span>
          </span>
          <RevealText
            as="h2"
            text="Frames from along the way."
            className="font-display text-[10vw] italic leading-[0.95] text-paper sm:text-5xl md:text-6xl"
          />
        </Reveal>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {sorted.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              data-cursor="VIEW"
              onClick={() => setOpenIndex(i)}
              className={`group mb-6 block w-full break-inside-avoid text-left ${
                offsetClasses[i % offsetClasses.length]
              }`}
            >
              <Reveal delay={(i % 3) * 0.08} y={40}>
                <div
                  className="relative w-full overflow-hidden bg-ink-soft"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.07 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.caption || "Family memory"}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {photo.caption && (
                    <p className="absolute inset-x-0 bottom-0 translate-y-2 p-4 font-mono text-[11px] tracking-[0.05em] text-paper opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {photo.caption}
                    </p>
                  )}
                </div>
              </Reveal>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        photos={sorted}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  );
}
