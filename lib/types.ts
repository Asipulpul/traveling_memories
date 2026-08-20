export interface Person {
  id: string;
  name: string;
  role?: string;
  photo: string;
}

export interface Place {
  id: string;
  name: string;
  note?: string;
  latitude?: number;
  longitude?: number;
  image: string;
}

export interface Photo {
  id: string;
  url: string;
  caption?: string;
  location?: string;
  width: number;
  height: number;
  size: "sm" | "md" | "lg";
  order: number;
}

export interface Video {
  id: string;
  url?: string;
  poster: string;
  caption?: string;
  order: number;
}

export interface Trip {
  id: string;
  slug: string;
  title: string;
  location: string;
  country: string;
  year: number;
  startDate: string;
  endDate: string;
  dateLabel: string;
  coverImage: string;
  heroVideo?: string;
  tagline: string;
  storyParagraphs: string[];
  stats: { label: string; value: string }[];
  participants: Person[];
  places: Place[];
  photos: Photo[];
  videos: Video[];
  favoriteMoment: {
    quote: string;
    image: string;
  };
  closingLine: string;
  timecodeLabel: string;
  published: boolean;
}
