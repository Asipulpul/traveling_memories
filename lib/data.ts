import { Trip } from "./types";

function img(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

const FAMILY: { id: string; name: string; role: string; seed: string }[] = [
  {
    id: "ayah",
    name: "Pak Broto",
    role: "The one with the itinerary",
    seed: "keluarga-01",
  },
  {
    id: "ibu",
    name: "Bu Sari",
    role: "Keeper of the snacks",
    seed: "keluarga-02",
  },
  {
    id: "oma",
    name: "Oma Tuti",
    role: "Has seen more of Java than all of us",
    seed: "keluarga-03",
  },
  {
    id: "opa",
    name: "Opa Hardjo",
    role: "Still beats everyone at cards",
    seed: "keluarga-04",
  },
  {
    id: "kakak",
    name: "Rangga",
    role: "Self-appointed photographer",
    seed: "keluarga-05",
  },
  {
    id: "adik1",
    name: "Nadia",
    role: "Finds the best food, always",
    seed: "keluarga-06",
  },
  {
    id: "adik2",
    name: "Bima",
    role: "Last one out of the pool",
    seed: "keluarga-07",
  },
  {
    id: "sepupu1",
    name: "Tante Wulan",
    role: "Brings the playlist",
    seed: "keluarga-08",
  },
  {
    id: "sepupu2",
    name: "Om Yusuf",
    role: "Grills everything, questions nothing",
    seed: "keluarga-09",
  },
  {
    id: "sepupu3",
    name: "Keisha",
    role: "Youngest, loudest, best napper",
    seed: "keluarga-10",
  },
];

function people(ids: string[]) {
  return FAMILY.filter((f) => ids.includes(f.id)).map((f) => ({
    id: f.id,
    name: f.name,
    role: f.role,
    photo: img(f.seed, 400, 500),
  }));
}

export const trips: Trip[] = [
  {
    id: "Bogor-2026",
    slug: "bogor-2026",
    title: "Bogor",
    location: "Bogor",
    country: "Indonesia",
    year: 2026,
    startDate: "2026-08-15",
    endDate: "2026-08-16",
    dateLabel: "15 — 16 AUGUST 2026",
    coverImage: img("bandung-cover", 1600, 2000),
    heroVideo: undefined,
    tagline:
      "Three generations, one rented van, and absolutely no proper plan.",
    storyParagraphs: [
      "It started as Ibu's idea — 'just a small trip before Bima goes back to school' — and somehow turned into eleven of us packed into a van meant for eight, arguing about the aircon the entire way up.",
      "Nobody remembers whose idea it was to stop at every rest area. Everybody agrees it was worth it.",
      "By the second night, Opa had won four rounds of cards, Oma had adopted a stray cat behind the villa, and we'd stopped checking the itinerary altogether.",
    ],
    stats: [
      { label: "Family", value: "11 of us" },
      { label: "Duration", value: "3 days" },
      { label: "Cities", value: "1" },
      { label: "Memories", value: "Countless" },
    ],
    participants: people([
      "ayah",
      "ibu",
      "oma",
      "opa",
      "kakak",
      "adik1",
      "adik2",
      "sepupu1",
      "sepupu2",
      "sepupu3",
    ]),
    places: [
      {
        id: "braga",
        name: "Braga",
        note: "Coffee and old colonial facades",
        image: img("braga", 1200, 1500),
      },
      {
        id: "lembang",
        name: "Lembang",
        note: "Cold mornings, hot bandrek",
        image: img("lembang", 1200, 1500),
      },
      {
        id: "dago",
        name: "Dago",
        note: "The view Oma wouldn't stop photographing",
        image: img("dago", 1200, 1500),
      },
      {
        id: "ciwidey",
        name: "Ciwidey",
        note: "Strawberry picking, mostly eaten before payment",
        image: img("ciwidey", 1200, 1500),
      },
    ],
    photos: [
      {
        id: "b1",
        url: img("bandung-1", 1400, 1866),
        caption: "Loading the van, 5:40am",
        width: 1400,
        height: 1866,
        size: "lg",
        order: 1,
      },
      {
        id: "b2",
        url: img("bandung-2", 1000, 1250),
        caption: "Braga, first coffee",
        width: 1000,
        height: 1250,
        size: "sm",
        order: 2,
      },
      {
        id: "b3",
        url: img("bandung-3", 1000, 1333),
        caption: "Opa refusing to smile for the camera",
        width: 1000,
        height: 1333,
        size: "sm",
        order: 3,
      },
      {
        id: "b4",
        url: img("bandung-4", 1600, 1067),
        caption: "Tea plantations, Lembang",
        width: 1600,
        height: 1067,
        size: "lg",
        order: 4,
      },
      {
        id: "b5",
        url: img("bandung-5", 1000, 1250),
        caption: "The cat Oma adopted",
        width: 1000,
        height: 1250,
        size: "sm",
        order: 5,
      },
      {
        id: "b6",
        url: img("bandung-6", 1400, 1866),
        caption: "Dago at golden hour",
        width: 1400,
        height: 1866,
        size: "lg",
        order: 6,
      },
      {
        id: "b7",
        url: img("bandung-7", 1000, 1250),
        caption: "Strawberry fields, Ciwidey",
        width: 1000,
        height: 1250,
        size: "sm",
        order: 7,
      },
      {
        id: "b8",
        url: img("bandung-8", 1600, 1067),
        caption: "Dinner, too much food as usual",
        width: 1600,
        height: 1067,
        size: "lg",
        order: 8,
      },
    ],
    videos: [
      {
        id: "bv1",
        url: undefined,
        poster: img("bandung-video-1", 1920, 1080),
        caption: "The van ride up, in one very shaky take",
        order: 1,
      },
    ],
    favoriteMoment: {
      quote:
        "That night on the villa porch, cards until 1am, was probably the best part of the trip.",
      image: img("bandung-favorite", 1800, 1200),
    },
    closingLine: "Until the next gathering.",
    timecodeLabel: "REEL 04 · BDG",
    published: true,
  },
  // {
  //   id: "yogyakarta-2026",
  //   slug: "yogyakarta-2026",
  //   title: "Yogyakarta",
  //   location: "Yogyakarta",
  //   country: "Indonesia",
  //   year: 2026,
  //   startDate: "2026-06-14",
  //   endDate: "2026-06-16",
  //   dateLabel: "14 — 16 JUNE 2026",
  //   coverImage: img("yogya-cover", 1600, 2000),
  //   tagline: "A homecoming for Oma, and a first time for everyone else.",
  //   storyParagraphs: [
  //     "Oma grew up two streets from Malioboro. She hadn't been back in almost twenty years, and she narrated the entire trip like a tour guide who kept getting emotional.",
  //     "We ate more than we planned, walked less than we should have, and watched the sunrise at Borobudur half asleep and completely silent for once.",
  //   ],
  //   stats: [
  //     { label: "Family", value: "9 of us" },
  //     { label: "Duration", value: "3 days" },
  //     { label: "Temples", value: "2" },
  //     { label: "Memories", value: "Countless" },
  //   ],
  //   participants: people(["ayah", "ibu", "oma", "opa", "kakak", "adik1", "sepupu1", "sepupu3"]),
  //   places: [
  //     { id: "malioboro", name: "Malioboro", note: "Oma's old neighborhood", image: img("malioboro", 1200, 1500) },
  //     { id: "borobudur", name: "Borobudur", note: "Sunrise, mostly in silence", image: img("borobudur", 1200, 1500) },
  //     { id: "prambanan", name: "Prambanan", note: "Sunset on the other end of the day", image: img("prambanan", 1200, 1500) },
  //   ],
  //   photos: [
  //     { id: "y1", url: img("yogya-1", 1400, 1866), caption: "Sunrise at Borobudur", width: 1400, height: 1866, size: "lg", order: 1 },
  //     { id: "y2", url: img("yogya-2", 1000, 1250), caption: "Oma, home again", width: 1000, height: 1250, size: "sm", order: 2 },
  //     { id: "y3", url: img("yogya-3", 1600, 1067), caption: "Malioboro after dark", width: 1600, height: 1067, size: "lg", order: 3 },
  //     { id: "y4", url: img("yogya-4", 1000, 1333), caption: "Gudeg, three servings each", width: 1000, height: 1333, size: "sm", order: 4 },
  //     { id: "y5", url: img("yogya-5", 1400, 1866), caption: "Prambanan, last light", width: 1400, height: 1866, size: "lg", order: 5 },
  //   ],
  //   videos: [],
  //   favoriteMoment: {
  //     quote: "Watching Oma point out her old house, still standing, still the same blue.",
  //     image: img("yogya-favorite", 1800, 1200),
  //   },
  //   closingLine: "Some places are forgotten. Some become memories again.",
  //   timecodeLabel: "REEL 03 · YIA",
  //   published: true,
  // },
  // {
  //   id: "bogor-2026",
  //   slug: "bogor-2026",
  //   title: "Bogor",
  //   location: "Bogor",
  //   country: "Indonesia",
  //   year: 2026,
  //   startDate: "2026-03-02",
  //   endDate: "2026-03-03",
  //   dateLabel: "02 — 03 MARCH 2026",
  //   coverImage: img("bogor-cover", 1600, 2000),
  //   tagline: "A rainy weekend that turned out fine anyway.",
  //   storyParagraphs: [
  //     "The forecast said rain the entire weekend. It was right. We went anyway, spent most of it under the botanical garden's oldest trees, and didn't mind one bit.",
  //   ],
  //   stats: [
  //     { label: "Family", value: "7 of us" },
  //     { label: "Duration", value: "2 days" },
  //     { label: "Umbrellas lost", value: "3" },
  //     { label: "Regrets", value: "0" },
  //   ],
  //   participants: people(["ayah", "ibu", "kakak", "adik2", "sepupu2"]),
  //   places: [
  //     { id: "kebunraya", name: "Kebun Raya", note: "Rain or shine", image: img("kebunraya", 1200, 1500) },
  //     { id: "puncak-pass", name: "Puncak Pass", note: "A detour on the way home", image: img("puncakpass", 1200, 1500) },
  //   ],
  //   photos: [
  //     { id: "bg1", url: img("bogor-1", 1400, 1866), caption: "Under the canopy, waiting out the rain", width: 1400, height: 1866, size: "lg", order: 1 },
  //     { id: "bg2", url: img("bogor-2", 1000, 1250), caption: "Shared umbrella, not enough umbrella", width: 1000, height: 1250, size: "sm", order: 2 },
  //     { id: "bg3", url: img("bogor-3", 1600, 1067), caption: "Tea on the way home", width: 1600, height: 1067, size: "lg", order: 3 },
  //   ],
  //   videos: [],
  //   favoriteMoment: {
  //     quote: "Running for the car in the last downpour, soaked, laughing the whole way.",
  //     image: img("bogor-favorite", 1800, 1200),
  //   },
  //   closingLine: "Until the next one.",
  //   timecodeLabel: "REEL 02 · BGR",
  //   published: true,
  // },
  // {
  //   id: "puncak-2025",
  //   slug: "puncak-2025",
  //   title: "Puncak",
  //   location: "Puncak",
  //   country: "Indonesia",
  //   year: 2025,
  //   startDate: "2025-12-21",
  //   endDate: "2025-12-22",
  //   dateLabel: "21 — 22 DECEMBER 2025",
  //   coverImage: img("puncak-cover", 1600, 2000),
  //   tagline: "The one that started all of this.",
  //   storyParagraphs: [
  //     "The first proper gathering in years — everyone finally in the same place, the same weekend, no excuses left. We didn't take enough photos. We're making up for it ever since.",
  //   ],
  //   stats: [
  //     { label: "Family", value: "12 of us" },
  //     { label: "Duration", value: "2 days" },
  //     { label: "Years since last time", value: "4" },
  //     { label: "Memories", value: "The first of many" },
  //   ],
  //   participants: people(["ayah", "ibu", "oma", "opa", "kakak", "adik1", "adik2", "sepupu1", "sepupu2", "sepupu3"]),
  //   places: [
  //     { id: "puncak-tea", name: "Tea Gardens", note: "Where it all began", image: img("puncaktea", 1200, 1500) },
  //   ],
  //   photos: [
  //     { id: "p1", url: img("puncak-1", 1400, 1866), caption: "The whole family, finally together", width: 1400, height: 1866, size: "lg", order: 1 },
  //     { id: "p2", url: img("puncak-2", 1000, 1250), caption: "Tea gardens at dusk", width: 1000, height: 1250, size: "sm", order: 2 },
  //     { id: "p3", url: img("puncak-3", 1600, 1067), caption: "New Year countdown rehearsal", width: 1600, height: 1067, size: "lg", order: 3 },
  //   ],
  //   videos: [],
  //   favoriteMoment: {
  //     quote: "Twelve of us around one table again, like no time had passed at all.",
  //     image: img("puncak-favorite", 1800, 1200),
  //   },
  //   closingLine: "Until the next one.",
  //   timecodeLabel: "REEL 01 · PNC",
  //   published: true,
  // },
];

export function getAllTrips() {
  return [...trips].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  );
}

export function getFeaturedTrip() {
  return getAllTrips()[0];
}

export function getTripBySlug(slug: string) {
  return trips.find((t) => t.slug === slug);
}

export function getTripsByYear() {
  const byYear = new Map<number, Trip[]>();
  for (const trip of getAllTrips()) {
    const list = byYear.get(trip.year) ?? [];
    list.push(trip);
    byYear.set(trip.year, list);
  }
  return [...byYear.entries()].sort((a, b) => b[0] - a[0]);
}

export const family = FAMILY.map((f) => ({
  id: f.id,
  name: f.name,
  role: f.role,
  photo: img(f.seed, 500, 620),
}));
