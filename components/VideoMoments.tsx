"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Video } from "@/lib/types";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

function VideoCard({ video }: { video: Video }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(containerRef, { amount: 0.6 });
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!videoRef.current) return;
    if (inView && playing) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [inView, playing]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/9] w-full overflow-hidden bg-ink-soft"
    >
      {video.url ? (
        <>
          <video
            ref={videoRef}
            src={video.url}
            poster={video.poster}
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
          <button
            type="button"
            data-cursor={playing ? "PAUSE" : "PLAY"}
            onClick={() => setPlaying((p) => !p)}
            className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors hover:bg-ink/20"
            aria-label={playing ? "Pause video" : "Play video"}
          >
            <span
              className={`flex h-16 w-16 items-center justify-center rounded-full border border-paper/60 font-mono text-[10px] tracking-[0.15em] text-paper backdrop-blur-sm transition-opacity ${
                playing ? "opacity-0" : "opacity-100"
              }`}
            >
              {playing ? "PAUSE" : "PLAY"}
            </span>
          </button>
        </>
      ) : (
        <motion.div
          initial={{ scale: 1 }}
          whileInView={{ scale: 1.08 }}
          viewport={{ once: false, amount: 0.6 }}
          transition={{ duration: 6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={video.poster}
            alt={video.caption || "Video moment"}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

      {video.caption && (
        <p className="absolute bottom-0 left-0 p-6 font-mono text-xs tracking-[0.05em] text-paper/85 md:p-8">
          {video.caption}
        </p>
      )}

      {!video.url && (
        <span className="absolute right-6 top-6 font-mono text-[9px] tracking-[0.2em] text-paper/50">
          FOOTAGE COMING SOON
        </span>
      )}
    </div>
  );
}

export default function VideoMoments({ videos }: { videos: Video[] }) {
  if (videos.length === 0) return null;
  const sorted = [...videos].sort((a, b) => a.order - b.order);

  return (
    <section className="px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1680px]">
        <Reveal className="mb-14 md:mb-20">
          <span className="mb-4 flex items-center gap-4">
            <span className="hairline-solid w-10" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-mist">
              A MOMENT WE REMEMBER
            </span>
          </span>
          <RevealText
            as="h2"
            text="Some things move."
            className="font-display text-[10vw] italic leading-[0.95] text-paper sm:text-5xl md:text-6xl"
          />
        </Reveal>

        <div className="flex flex-col gap-10">
          {sorted.map((video) => (
            <Reveal key={video.id} y={40}>
              <VideoCard video={video} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
