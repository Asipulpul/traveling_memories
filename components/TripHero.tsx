"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Trip } from "@/lib/types";
import Timecode from "./Timecode";

export default function TripHero({ trip }: { trip: Trip }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.24]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink">
      <motion.div style={{ scale: imageScale, y: imageY }} className="absolute inset-0">
        <Image
          src={trip.coverImage}
          alt={trip.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/25 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pb-14"
      >
        <div className="flex items-center justify-between">
          <Link
            href="/#memories"
            data-cursor="BACK"
            className="font-mono text-[10px] tracking-[0.24em] text-paper/75 hover:text-brass-soft"
          >
            ← BACK TO MEMORIES
          </Link>
          <span className="font-mono text-[10px] tracking-[0.28em] text-paper/70">
            {trip.location.toUpperCase()}, {trip.country.toUpperCase()}
          </span>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.2em] text-brass-soft">
            {trip.dateLabel}
          </p>
          <h1 className="font-display text-[17vw] italic leading-[0.88] text-paper sm:text-[11vw] lg:text-[8.5vw]">
            {trip.title}
          </h1>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {trip.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-[10px] tracking-[0.18em] text-mist">
                  {stat.label.toUpperCase()}
                </p>
                <p className="font-display text-xl italic text-paper">{stat.value}</p>
              </div>
            ))}
          </div>
          <Timecode label={trip.timecodeLabel} />
        </div>
      </motion.div>
    </section>
  );
}
