"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { Photo } from "@/lib/types";

export default function Lightbox({
  photos,
  index,
  onClose,
  onNavigate,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const isOpen = index !== null;
  const current = isOpen ? photos[index] : null;

  const goNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % photos.length);
  }, [index, photos.length, onNavigate]);

  const goPrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + photos.length) % photos.length);
  }, [index, photos.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose, goNext, goPrev]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -80) goNext();
    else if (info.offset.x > 80) goPrev();
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] flex flex-col bg-ink/97 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-6 py-5 md:px-10">
            <span className="font-mono text-[11px] tracking-[0.2em] text-mist">
              {String(index! + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              data-cursor="CLOSE"
              className="font-mono text-[11px] tracking-[0.2em] text-paper/90 hover:text-brass-soft"
            >
              CLOSE ✕
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 md:px-16">
            <button
              type="button"
              onClick={goPrev}
              data-cursor="PREV"
              className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-2xl text-paper/50 transition-colors hover:text-brass-soft md:left-6 md:block"
              aria-label="Previous photo"
            >
              ←
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={handleDragEnd}
                className="relative flex h-full max-h-[78vh] w-full max-w-4xl items-center justify-center"
              >
                <div className="relative h-full max-h-[78vh] w-full">
                  <Image
                    src={current.url}
                    alt={current.caption || "Family memory"}
                    fill
                    sizes="90vw"
                    className="object-contain"
                    draggable={false}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={goNext}
              data-cursor="NEXT"
              className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-2xl text-paper/50 transition-colors hover:text-brass-soft md:right-6 md:block"
              aria-label="Next photo"
            >
              →
            </button>
          </div>

          {current.caption && (
            <div className="px-6 pb-8 text-center md:px-10">
              <p className="font-display text-lg italic text-paper/90">
                {current.caption}
              </p>
            </div>
          )}

          <div className="flex items-center justify-center gap-6 pb-6 md:hidden">
            <button
              type="button"
              onClick={goPrev}
              className="font-mono text-xs tracking-[0.2em] text-paper/70"
            >
              ← PREV
            </button>
            <button
              type="button"
              onClick={goNext}
              className="font-mono text-xs tracking-[0.2em] text-paper/70"
            >
              NEXT →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
