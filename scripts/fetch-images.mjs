// Downloads real book covers (Open Library) and hero photos (Wikimedia Commons)
// and embeds them as data: URIs in src/data/images.local.json, so the app works
// offline and `npm run build:single` produces one file with every photo inside.
// Usage: npm run fetch-images
import { readFile, writeFile } from "node:fs/promises";

const src = await readFile(new URL("../src/data/books.ts", import.meta.url), "utf8");
const covers = await readFile(new URL("../src/lib/covers.ts", import.meta.url), "utf8");

const books = [...src.matchAll(/\{ id: "(LH-\d+)", title: "([^"]+)".*?author: "([^"]+)"(.*?)\n/g)].map(([, id, title, author, rest]) => {
  const cq = rest.match(/coverQuery: \{ title: "([^"]+)", author: "([^"]+)" \}/);
  const isbn = rest.match(/isbn: "(\d+)"/)?.[1];
  return { id, title: cq?.[1] ?? title, author: cq?.[2] ?? author, isbn };
});
const heroes = [...covers.matchAll(/\["([^"]+)", "([^"]+)"\]/g)].map((m) => m[1]);

const UA = { "User-Agent": "LibraryHub-demo/1.0 (fetch-images script)" };
const toData = async (url) => {
  const r = await fetch(url, { headers: UA, redirect: "follow" });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length < 1000) throw new Error(`empty image ${url}`);
  return `data:${r.headers.get("content-type") || "image/jpeg"};base64,${buf.toString("base64")}`;
};

const out = {};
for (const b of books) {
  try {
    let url;
    if (b.isbn) {
      const u = `https://covers.openlibrary.org/b/isbn/${b.isbn}-L.jpg?default=false`;
      if ((await fetch(u, { method: "HEAD", headers: UA })).ok) url = u;
    }
    if (!url) {
      const q = new URLSearchParams({ title: b.title, author: b.author, limit: "5", fields: "cover_i" });
      const d = await (await fetch(`https://openlibrary.org/search.json?${q}`, { headers: UA })).json();
      const id = d.docs.find((x) => x.cover_i)?.cover_i;
      if (id) url = `https://covers.openlibrary.org/b/id/${id}-L.jpg`;
    }
    if (!url) throw new Error("no cover found");
    out[`cover:${b.id}`] = await toData(url);
    console.log("✓ cover", b.id, b.title);
  } catch (e) {
    console.warn("✗ cover", b.id, b.title, e.message);
  }
}
for (const a of heroes) {
  try {
    const d = await (await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(a)}`, { headers: UA })).json();
    const thumb = d.thumbnail?.source?.replace(/\/\d+px-/, "/1600px-");
    let data;
    try { data = await toData(thumb); } catch { data = await toData(d.originalimage.source); }
    out[`hero:${a}`] = data;
    console.log("✓ photo", a);
  } catch (e) {
    console.warn("✗ photo", a, e.message);
  }
}
await writeFile(new URL("../src/data/images.local.json", import.meta.url), JSON.stringify(out));
console.log(`Saved ${Object.keys(out).length} images to src/data/images.local.json`);
