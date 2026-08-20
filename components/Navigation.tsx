"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { getAllTrips } from "@/lib/data";

export default function Navigation() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (Math.abs(y - lastY.current) < 8) return;
      setHidden(y > lastY.current && y > 200);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const trips = getAllTrips();

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid ? "bg-ink/85 backdrop-blur-md border-b border-ink-line" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-6 py-5 md:px-10">
          <Link href="/" data-cursor="HOME" className="group flex flex-col leading-none">
            <span className="font-display text-lg italic tracking-tight text-paper">
              Sekeluarga
            </span>
            <span className="font-mono text-[9px] tracking-[0.28em] text-mist">
              FAMILY MEMORY ARCHIVE
            </span>
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            <Link
              href="/#memories"
              data-cursor="OPEN"
              className="font-mono text-[11px] tracking-[0.22em] text-paper/80 transition-colors hover:text-brass-soft"
            >
              MEMORIES
            </Link>
            <Link
              href="/about"
              data-cursor="OPEN"
              className="font-mono text-[11px] tracking-[0.22em] text-paper/80 transition-colors hover:text-brass-soft"
            >
              ABOUT
            </Link>
          </nav>

          <button
            type="button"
            data-cursor="MENU"
            onClick={() => setMenuOpen(true)}
            className="font-mono text-[11px] tracking-[0.22em] text-paper/90 md:hidden"
            aria-label="Open menu"
          >
            MENU
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] flex flex-col bg-ink"
          >
            <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between px-6 py-5 md:px-10">
              <span className="font-display text-lg italic text-paper">Sekeluarga</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="font-mono text-[11px] tracking-[0.22em] text-paper/90"
                aria-label="Close menu"
              >
                CLOSE
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-2 px-6 md:px-10">
              {[
                { href: "/#memories", label: "Memories" },
                { href: "/about", label: "About" },
              ].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: "easeOut" }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-[15vw] italic leading-[1.05] text-paper sm:text-6xl"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="border-t border-ink-line px-6 pb-8 pt-6 md:px-10">
              <p className="mb-4 font-mono text-[10px] tracking-[0.22em] text-mist">
                RECENT TRIPS
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {trips.map((trip) => (
                  <Link
                    key={trip.slug}
                    href={`/trips/${trip.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="font-mono text-[11px] tracking-[0.1em] text-paper/70 hover:text-brass-soft"
                  >
                    {trip.title.toUpperCase()} — {trip.year}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
