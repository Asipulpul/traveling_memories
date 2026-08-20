import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink px-6 py-14 md:px-10">
      <div className="mx-auto flex max-w-[1680px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl italic text-paper">Sekeluarga</p>
          <p className="mt-2 max-w-sm font-mono text-[11px] leading-relaxed tracking-[0.05em] text-mist">
            A private archive of places, random plans, long drives, and
            memories worth keeping.
          </p>
        </div>

        <div className="flex gap-10 font-mono text-[11px] tracking-[0.18em] text-paper/70">
          <Link href="/#memories" className="hover:text-brass-soft">
            MEMORIES
          </Link>
          <Link href="/about" className="hover:text-brass-soft">
            ABOUT
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1680px] flex-col gap-2 border-t border-ink-line pt-6 text-[10px] font-mono tracking-[0.15em] text-mist/70 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} SEKELUARGA — PRIVATE FAMILY ARCHIVE</span>
        <span>SHOT ON MEMORY, EDITED WITH LOVE</span>
      </div>
    </footer>
  );
}
