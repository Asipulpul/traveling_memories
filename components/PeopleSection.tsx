import Image from "next/image";
import { Person } from "@/lib/types";
import Reveal from "./Reveal";
import RevealText from "./RevealText";

export default function PeopleSection({ people }: { people: Person[] }) {
  return (
    <section className="px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1680px]">
        <Reveal className="mb-4">
          <span className="mb-4 flex items-center gap-4">
            <span className="hairline-solid w-10" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-mist">
              THE PEOPLE
            </span>
          </span>
        </Reveal>
        <Reveal className="mb-14 md:mb-20" delay={0.05}>
          <p className="max-w-md text-balance font-display text-2xl italic text-paper/85 md:text-3xl">
            The ones who somehow keep ending up in the same places.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 md:gap-x-6">
          {people.map((person, i) => (
            <Reveal key={person.id} delay={(i % 5) * 0.06} y={24}>
              <div className="group">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-soft grayscale transition-all duration-700 group-hover:grayscale-0">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 font-display text-lg italic text-paper">
                  {person.name}
                </p>
                {person.role && (
                  <p className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-mist">
                    {person.role}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
