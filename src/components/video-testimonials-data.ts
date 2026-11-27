export type VideoTestimonial = {
  youtubeId: string;
  name: string;
  country: string;
  descriptor: string;
};

/** Owner-supplied only. The section stays hidden until entries are added. */
export const videoTestimonials: VideoTestimonial[] = [];

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1]! : null;
}
