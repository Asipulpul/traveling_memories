import Hero from "@/components/Hero";
import FeaturedMemory from "@/components/FeaturedMemory";
import MemoryTimeline from "@/components/MemoryTimeline";
import { getFeaturedTrip } from "@/lib/data";

export default function Home() {
  const featured = getFeaturedTrip();

  return (
    <main>
      <Hero image={featured.coverImage} />
      <FeaturedMemory trip={featured} />
      <MemoryTimeline />
    </main>
  );
}
