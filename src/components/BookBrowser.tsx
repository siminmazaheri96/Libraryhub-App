import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, List, Search, X } from "lucide-react";
import { BOOKS, GENRES, AGES, LANGS, type Book } from "@/data/books";
import { useI18n } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookCard, BookCardSkeleton } from "./BookCard";
import { EmptyState } from "./EmptyState";

export interface Filters {
  q?: string;
  genre?: string;
  age?: string;
  lang?: string;
  type?: string;
  sort?: "newest" | "popular";
}

export function filterBooks(books: Book[], f: Filters) {
  const q = (f.q ?? "").trim().toLowerCase();
  const res = books.filter(
    (b) =>
      (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.id.toLowerCase().includes(q)) &&
      (!f.genre || b.genre === f.genre) &&
      (!f.age || b.age === f.age) &&
      (!f.lang || b.language === f.lang) &&
      (!f.type || b.type === f.type),
  );
  if (f.sort === "popular") res.sort((a, b) => b.rating - a.rating || b.ratingsCount - a.ratingsCount);
  else if (f.sort === "newest") res.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  return res;
}

export function BookBrowser({ initial, lockType }: { initial: Filters; lockType?: "book" | "audio" }) {
  const { t } = useI18n();
  const [f, setF] = useState<Filters>({ sort: "newest", ...initial, type: lockType ?? initial.type });
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 450); // simulated fetch
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    setF((p) => ({ ...p, ...initial }));
  }, [initial.age, initial.genre, initial.sort]);

  const results = useMemo(() => filterBooks(BOOKS, f), [f]);
  const upd = (k: keyof Filters, v: string) => setF((p) => ({ ...p, [k]: v || undefined }));

  const sel = "h-10 rounded-full border bg-card px-4 text-sm outline-none focus:ring-2 focus:ring-ring";

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b bg-background/90 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="relative">
          <Search className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={f.q ?? ""} onChange={(e) => upd("q", e.target.value)} placeholder={t.books.search} className="h-11 rounded-full bg-card ps-11" />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select aria-label={t.books.genre} className={sel} value={f.genre ?? ""} onChange={(e) => upd("genre", e.target.value)}>
            <option value="">{t.books.genre}: {t.books.all}</option>
            {GENRES.map((g) => <option key={g} value={g}>{t.genre[g]}</option>)}
          </select>
          <select aria-label={t.books.age} className={sel} value={f.age ?? ""} onChange={(e) => upd("age", e.target.value)}>
            <option value="">{t.books.age}: {t.books.all}</option>
            {AGES.map((a) => <option key={a} value={a}>{t.age[a]}</option>)}
          </select>
          <select aria-label={t.books.language} className={sel} value={f.lang ?? ""} onChange={(e) => upd("lang", e.target.value)}>
            <option value="">{t.books.language}: {t.books.all}</option>
            {LANGS.map((l) => <option key={l} value={l}>{t.lang[l]}</option>)}
          </select>
          {!lockType && (
            <select aria-label={t.books.type} className={sel} value={f.type ?? ""} onChange={(e) => upd("type", e.target.value)}>
              <option value="">{t.type.all}</option>
              <option value="book">{t.type.book}</option>
              <option value="audio">{t.type.audio}</option>
            </select>
          )}
          <div className="flex rounded-full border bg-card p-1">
            {(["newest", "popular"] as const).map((s) => (
              <button key={s} onClick={() => upd("sort", s)} className={`rounded-full px-3 py-1 text-sm transition ${f.sort === s ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                {t.books[s]}
              </button>
            ))}
          </div>
          <div className="ms-auto flex items-center gap-1">
            <span className="me-2 text-sm text-muted-foreground">{results.length} {t.books.results}</span>
            <button onClick={() => setLayout("grid")} aria-label={t.books.grid} className={`rounded-full p-2 ${layout === "grid" ? "bg-secondary" : ""}`}><LayoutGrid className="size-4" /></button>
            <button onClick={() => setLayout("list")} aria-label={t.books.list} className={`rounded-full p-2 ${layout === "list" ? "bg-secondary" : ""}`}><List className="size-4" /></button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => <BookCardSkeleton key={i} />)}
        </div>
      ) : results.length === 0 ? (
        <EmptyState
          title={t.books.emptyTitle}
          text={t.books.emptyText}
          action={<Button variant="outline" className="rounded-full" onClick={() => setF({ sort: "newest", type: lockType })}><X /> {t.books.clear}</Button>}
        />
      ) : layout === "grid" ? (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {results.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((b) => <BookCard key={b.id} book={b} layout="list" />)}
        </div>
      )}
    </div>
  );
}
