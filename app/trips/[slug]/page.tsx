import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllTrips, getTripBySlug } from "@/lib/data";
import TripHero from "@/components/TripHero";
import StorySection from "@/components/StorySection";
import PhotoStory from "@/components/PhotoStory";
import VideoMoments from "@/components/VideoMoments";
import PlacesSection from "@/components/PlacesSection";
import PeopleSection from "@/components/PeopleSection";
import FavoriteMoment from "@/components/FavoriteMoment";
import TripClosing from "@/components/TripClosing";

export function generateStaticParams() {
  return getAllTrips().map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTripBySlug(slug);
  if (!trip) return {};
  return {
    title: `${trip.title} — Sekeluarga`,
    description: trip.tagline,
  };
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);

  if (!trip || !trip.published) notFound();

  return (
    <main>
      <TripHero trip={trip} />
      <StorySection tagline={trip.tagline} paragraphs={trip.storyParagraphs} />
      <PhotoStory photos={trip.photos} />
      <VideoMoments videos={trip.videos} />
      <PlacesSection places={trip.places} />
      <PeopleSection people={trip.participants} />
      <FavoriteMoment quote={trip.favoriteMoment.quote} image={trip.favoriteMoment.image} />
      <TripClosing trip={trip} />
    </main>
  );
}
