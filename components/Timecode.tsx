"use client";

import { useEffect, useState } from "react";

function format(ms: number) {
  const totalFrames = Math.floor((ms / 1000) * 24);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

export default function Timecode({
  label,
  className,
  light = true,
}: {
  label: string;
  className?: string;
  light?: boolean;
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      setElapsed(now - start);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={`flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] ${
        light ? "text-paper/80" : "text-ink/70"
      } ${className ?? ""}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass-soft opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass-soft" />
      </span>
      <span>REC</span>
      <span className="tabular-nums">{format(elapsed)}</span>
      <span className="text-brass-soft/90">·</span>
      <span>{label}</span>
    </div>
  );
}
