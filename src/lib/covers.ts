import { useEffect, useState } from "react";
import type { Book } from "@/data/books";

/**
 * Real book covers from Open Library (https://openlibrary.org/dev/docs/api/covers).
 * Lookup order: embedded image (from `npm run fetch-images`) → ISBN cover → title/author search.
 * Results are cached in memory and localStorage.
 */

// Optional embedded images (data: URIs) written by scripts/fetch-images.mjs
const embedded = Object.values(
  import.meta.glob<Record<string, string>>("../data/images.local.json", { eager: true, import: "default" }),
)[0] ?? {};

export const localImage = (key: string): string | undefined => embedded[key];

const CACHE_KEY = "lh-covers-v1";
let cache: Record<string, string | null> = {};
try {
  cache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
} catch {
  /* ignore */
}
const pending = new Map<string, Promise<string | null>>();

const persist = () => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    /* ignore */
  }
};

const probe = (url: string) =>
  new Promise<boolean>((res) => {
    const img = new Image();
    img.onload = () => res(img.naturalWidth > 10);
    img.onerror = () => res(false);
    img.src = url;
  });

async function lookup(book: Book): Promise<string | null> {
  if (book.isbn) {
    const url = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`;
    if (await probe(url)) return url;
  }
  const q = book.coverQuery ?? { title: book.title, author: book.author };
  const params = new URLSearchParams({ title: q.title, author: q.author, limit: "5", fields: "cover_i" });
  const res = await fetch(`https://openlibrary.org/search.json?${params}`);
  if (!res.ok) throw new Error("search failed");
  const data: { docs: { cover_i?: number }[] } = await res.json();
  const id = data.docs.find((d) => d.cover_i)?.cover_i;
  return id ? `https://covers.openlibrary.org/b/id/${id}-L.jpg` : null;
}

export function coverFor(book: Book): Promise<string | null> {
  if (book.id in cache) return Promise.resolve(cache[book.id]);
  let p = pending.get(book.id);
  if (!p) {
    p = lookup(book)
      .then((url) => {
        cache[book.id] = url;
        persist();
        return url;
      })
      .catch(() => null); // offline / blocked: don't cache, fall back to generated cover
    pending.set(book.id, p);
  }
  return p;
}

export function useCover(book: Book) {
  const local = book.cover ?? localImage(`cover:${book.id}`);
  const [url, setUrl] = useState<string | null>(local ?? cache[book.id] ?? null);
  useEffect(() => {
    if (local) return;
    let alive = true;
    coverFor(book).then((u) => alive && setUrl(u));
    return () => {
      alive = false;
    };
  }, [book.id, local]);
  return url;
}

/* ---------- Hero photos: real library interiors from Wikipedia / Wikimedia Commons ---------- */

export interface HeroPhoto {
  src: string;
  place: string;
  link: string;
}

const HERO_ARTICLES = [
  ["Long_Room", "Long Room, Trinity College Dublin"],
  ["George_Peabody_Library", "George Peabody Library, Baltimore"],
  ["Real_Gabinete_Português_de_Leitura", "Real Gabinete Português de Leitura, Rio de Janeiro"],
  ["Biblioteca_Angelica", "Biblioteca Angelica, Roma"],
  ["Admont_Abbey_Library", "Admont Abbey Library, Austria"],
] as const;

export function useHeroPhotos() {
  const locals = HERO_ARTICLES.map(([a, place]) => {
    const src = localImage(`hero:${a}`);
    return src ? { src, place, link: `https://en.wikipedia.org/wiki/${a}` } : null;
  }).filter(Boolean) as HeroPhoto[];
  const [photos, setPhotos] = useState<HeroPhoto[]>(locals);

  useEffect(() => {
    if (locals.length) return;
    let alive = true;
    Promise.all(
      HERO_ARTICLES.map(async ([article, place]) => {
        try {
          const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article)}`);
          if (!r.ok) return null;
          const d = await r.json();
          const o = d.originalimage as { source: string; width: number } | undefined;
          const th = d.thumbnail as { source: string } | undefined;
          let src = o && o.width <= 2600 ? o.source : th?.source.replace(/\/\d+px-/, "/1920px-");
          if (!src || !(await probe(src))) src = o?.source;
          return src ? { src, place, link: `https://en.wikipedia.org/wiki/${article}` } : null;
        } catch {
          return null;
        }
      }),
    ).then((list) => alive && setPhotos(list.filter(Boolean) as HeroPhoto[]));
    return () => {
      alive = false;
    };
  }, []);

  return photos;
}

export const HERO_SOURCES = HERO_ARTICLES;
