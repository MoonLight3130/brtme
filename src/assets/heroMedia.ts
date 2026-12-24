/**
 * Hero background media, stored as base64 text chunks under public/ so the
 * repository stays text-only (the push route used for this repo cannot upload
 * binary files). At runtime the chunks are fetched, decoded and exposed as
 * Blob URLs. To replace with real binary files later, drop
 * `public/videos/br-technology-hero-loop.mp4` and
 * `public/images/br-technology-hero-poster.webp` into the repo with normal
 * Git, point Hero.tsx at those paths, and delete the `.b64.*.txt` chunks.
 */
const chunkUrls = (base: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `${base}.${String(i + 1).padStart(2, '0')}.txt`);

export const HERO_VIDEO_CHUNKS = chunkUrls('/videos/br-technology-hero-loop.mp4.b64', 8);
export const HERO_POSTER_CHUNKS = chunkUrls('/images/br-technology-hero-poster.webp.b64', 2);

async function decodeChunks(urls: string[], type: string): Promise<string> {
  const parts = await Promise.all(
    urls.map(async (url) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to load ${url}: ${res.status}`);
      return (await res.text()).replace(/\s+/g, '');
    }),
  );
  const binary = atob(parts.join(''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type }));
}

export const loadHeroPoster = (): Promise<string> => decodeChunks(HERO_POSTER_CHUNKS, 'image/webp');
export const loadHeroVideo = (): Promise<string> => decodeChunks(HERO_VIDEO_CHUNKS, 'video/mp4');
