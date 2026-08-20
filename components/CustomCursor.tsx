"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const sx = useSpring(cx, { damping: 30, stiffness: 400, mass: 0.4 });
  const sy = useSpring(cy, { damping: 30, stiffness: 400, mass: 0.4 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("cursor-none-desktop");

    const handleMove = (e: MouseEvent) => {
      cx.set(e.clientX);
      cy.set(e.clientY);
      if (raf.current) return;
      raf.current = requestAnimationFrame(() => {
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
        const target = el?.closest<HTMLElement>("[data-cursor]");
        if (target) {
          setActive(true);
          setLabel(target.dataset.cursor || "");
        } else {
          setActive(false);
          setLabel("");
        }
        raf.current = null;
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.body.classList.remove("cursor-none-desktop");
    };
  }, [enabled, cx, cy]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] flex items-center justify-center"
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          width: active ? 84 : 10,
          height: active ? 84 : 10,
          backgroundColor: active ? "rgba(244,239,230,0.06)" : "rgba(244,239,230,1)",
        }}
        transition={{ type: "spring", damping: 26, stiffness: 320 }}
        className="flex items-center justify-center rounded-full border border-paper/70 backdrop-blur-[1px]"
      >
        {active && (
          <span className="font-mono text-[10px] tracking-[0.2em] text-paper">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
