import Image from "next/image";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

export default function FavoriteMoment({
  quote,
  image,
}: {
  quote: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 py-32 md:py-48">
      <div className="absolute inset-0">
        <Image src={image} alt="Favorite moment" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/78" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="mb-8 inline-flex items-center gap-4">
            <span className="hairline-solid w-8" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-brass-soft">
              FAVORITE MOMENT
            </span>
            <span className="hairline-solid w-8" />
          </span>
        </Reveal>
        <RevealText
          as="h2"
          text={quote}
          className="text-balance font-display text-3xl italic leading-[1.2] text-paper sm:text-4xl md:text-5xl"
        />
      </div>
    </section>
  );
}
