"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Timecode from "./Timecode";

export default function Hero({ image }: { image: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.28]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink">
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0"
      >
        <Image
          src={image}
          alt="A family trip, somewhere along the way"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex h-full flex-col justify-between px-6 pb-10 pt-32 md:px-10 md:pb-14"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.28em] text-paper/70">
            FAMILY MEMORY ARCHIVE
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.28em] text-paper/70 sm:inline">
            EST. 2025
          </span>
        </div>

        <div className="max-w-5xl">
          <h1 className="font-display text-balance text-[13vw] font-light italic leading-[0.95] text-paper sm:text-[9vw] lg:text-[7.5vw]">
            We went somewhere.
          </h1>
          <p className="mt-6 max-w-md font-mono text-[12px] leading-relaxed tracking-[0.04em] text-paper/75 sm:text-sm">
            And somehow, everything became a memory.
          </p>
        </div>

        <div className="flex items-end justify-between">
          <Timecode label="FAM · ARCHIVE" />
          <div className="flex flex-col items-center gap-3 text-paper/70">
            <span className="font-mono text-[10px] tracking-[0.28em]">SCROLL</span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-8 w-px bg-paper/50"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
