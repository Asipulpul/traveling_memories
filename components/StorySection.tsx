import Reveal from "./Reveal";
import RevealText from "./RevealText";

export default function StorySection({
  tagline,
  paragraphs,
}: {
  tagline: string;
  paragraphs: string[];
}) {
  return (
    <section className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-4xl">
        <RevealText
          as="h2"
          text={tagline}
          className="text-balance font-display text-[9vw] italic leading-[1.05] text-paper sm:text-5xl md:text-6xl"
        />

        <div className="mt-14 flex flex-col gap-8 md:mt-20 md:gap-10">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className="max-w-2xl text-lg leading-relaxed text-paper/80 md:text-xl">
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
