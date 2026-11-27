export type VideoTestimonial = {
  youtubeId: string;
  /** Owner-supplied only; the card shows no attribution line until it is filled in. */
  name?: string;
  country?: string;
  descriptor?: string;
};

/** Owner-supplied only. The section stays hidden until entries are added. */
export const videoTestimonials: VideoTestimonial[] = [
  { youtubeId: "Z3skSkrFOEs", name: "ZARA BROOKE", country: "UK" },
  { youtubeId: "gga7ZDBQcCE", name: "Arto Kuvaja", country: "Finland" },
];

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1]! : null;
}
