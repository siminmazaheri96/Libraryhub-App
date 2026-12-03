import { useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Calendar, Clock, ExternalLink, Palette, Globe, Hash, Heart, Library, Mic, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { getBook, relatedBooks } from "@/data/books";
import { fmtDate, useI18n } from "@/lib/i18n";
import { MAX_LOANS, useStore, type Format } from "@/lib/store";
import { cn, money } from "@/lib/utils";
import { BookCover } from "@/components/BookCover";
import { BookCard } from "@/components/BookCard";
import { StarRating } from "@/components/StarRating";
import { AudioPlayer } from "@/components/AudioPlayer";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function BookDetailPage() {
  const { id } = useParams({ from: "/books/$id" });
  const { t, locale } = useI18n();
  const store = useStore();
  const book = getBook(id);
  const formats = book ? (Object.keys(book.prices) as Format[]).filter((f) => book.prices[f] != null) : [];
  const [format, setFormat] = useState<Format | undefined>(formats[0]);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");

  if (!book) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <EmptyState title={t.book.notFound} action={<Button asChild className="rounded-full"><Link to="/books">{t.nav.books}</Link></Button>} />
      </div>
    );
  }

  const fmt = format && formats.includes(format) ? format : formats[0];
  const wished = store.wishlist.includes(book.id);
  const loan = store.loans.find((l) => l.id === book.id);
  const reviews = [...(store.reviews[book.id] ?? []), ...book.reviews];
  const formatLabel: Record<Format, string> = { physical: t.book.physical, digital: t.book.digital, audio: t.book.audio };

  const onBorrow = () => {
    if (store.loans.length >= MAX_LOANS) return toast.error(t.book.borrowLimit);
    if (store.borrow(book.id)) toast.success(t.nav.borrowed, { description: book.title });
  };

  const onReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || !text.trim()) return toast.error(t.common.required);
    store.addReview(book.id, { user: store.user?.name ?? "Guest", rating, text: text.trim(), date: new Date().toISOString().slice(0, 10) });
    setRating(0);
    setText("");
    toast.success(t.book.thanks);
  };

  const meta = [
    { icon: Hash, label: t.book.code, value: book.id },
    book.year ? { icon: Calendar, label: t.book.year, value: String(book.year) } : null,
    { icon: Globe, label: t.books.language, value: t.lang[book.language] },
    book.pages ? { icon: BookOpen, label: t.book.pages, value: String(book.pages) } : null,
    book.duration ? { icon: Clock, label: t.book.duration, value: book.duration } : null,
    book.narrator ? { icon: Mic, label: t.book.narrator, value: book.narrator } : null,
    book.designer ? { icon: Palette, label: t.book.design, value: book.designer } : null,
  ].filter(Boolean) as { icon: typeof Hash; label: string; value: string }[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link to={book.type === "audio" ? "/audiobooks" : "/books"} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:rotate-180" /> {book.type === "audio" ? t.nav.audiobooks : t.nav.books}
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
        <div className="mx-auto w-full max-w-[320px]">
          <div className="relative rounded-2xl bg-hero p-6">
            <BookCover book={book} size="lg" />
          </div>
          {book.type === "audio" && <div className="mt-4"><AudioPlayer book={book} compact /></div>}
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-secondary px-3 py-1">{t.genre[book.genre]}</span>
            <span className="rounded-full bg-secondary px-3 py-1">{t.age[book.age]}</span>
            <span className="rounded-full bg-accent px-3 py-1 text-accent-foreground">{t.type[book.type]}</span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold sm:text-5xl" dir="auto">{book.title}</h1>
          {book.originalTitle && <p className="mt-1 text-2xl text-muted-foreground" dir="rtl" lang="fa" style={{ fontFamily: "Vazirmatn, sans-serif" }}>{book.originalTitle}</p>}
          <p className="mt-2 text-lg text-muted-foreground">{t.book.by} <span className="text-foreground">{book.author}</span></p>
          <div className="mt-3 flex items-center gap-2">
            <StarRating value={book.rating} size={18} />
            <span className="font-semibold">{book.rating}</span>
            <span className="text-sm text-muted-foreground">({book.ratingsCount.toLocaleString()} {t.book.ratings})</span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed" dir="auto">{book.description}</p>
          <a
            href={`https://openlibrary.org/search?${new URLSearchParams({ title: (book.coverQuery ?? book).title, author: (book.coverQuery ?? book).author })}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            Open Library <ExternalLink className="size-3.5" />
          </a>

          <dl className="mt-6 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
            {meta.map((m) => (
              <div key={m.label} className="rounded-xl border bg-card p-3">
                <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><m.icon className="size-3.5" /> {m.label}</dt>
                <dd className="mt-1 line-clamp-2 font-medium" title={m.value}>{m.value}</dd>
              </div>
            ))}
          </dl>

          {/* Purchase / borrow card */}
          <div className="mt-8 max-w-2xl rounded-2xl border bg-card p-5 shadow-soft">
            <p className="text-sm font-medium text-muted-foreground">{t.book.choose}</p>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
              {formats.map((f) => (
                <button
                  key={f}
                  role="radio"
                  aria-checked={fmt === f}
                  onClick={() => setFormat(f)}
                  className={cn("rounded-xl border px-4 py-2.5 text-start transition", fmt === f ? "border-primary bg-primary/5 ring-2 ring-primary/30" : "hover:border-foreground/30")}
                >
                  <span className="block text-xs text-muted-foreground">{formatLabel[f]}</span>
                  <span className="font-display text-lg font-semibold" dir="ltr">{money(book.prices[f]!)}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                size="lg"
                className="rounded-full"
                onClick={() => {
                  if (!fmt) return;
                  store.addToCart(book.id, fmt);
                  toast.success(t.book.added, { description: `${book.title} · ${formatLabel[fmt]}` });
                }}
              >
                <ShoppingBag /> {t.book.addToCart}
              </Button>
              {loan ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 text-sm">
                  <Library className="size-4" /> {t.book.borrowed} {fmtDate(loan.dueAt, locale)}
                </span>
              ) : store.user ? (
                <Button size="lg" variant="outline" className="rounded-full" onClick={onBorrow}><Library /> {t.book.borrow}</Button>
              ) : (
                <Button asChild size="lg" variant="outline" className="rounded-full"><Link to="/login"><Library /> {t.book.loginToBorrow}</Link></Button>
              )}
              <Button size="lg" variant="ghost" className="rounded-full" aria-pressed={wished} onClick={() => store.toggleWishlist(book.id)}>
                <Heart className={cn(wished && "fill-destructive text-destructive")} /> {wished ? t.book.wishlisted : t.book.wishlist}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="text-2xl font-semibold">{t.book.reviews} <span className="text-muted-foreground">({reviews.length})</span></h2>
          {reviews.length === 0 ? (
            <p className="mt-4 text-muted-foreground">{t.book.noReviews}</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {reviews.map((r, i) => (
                <li key={i} className="rounded-xl border bg-card p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-accent font-semibold text-accent-foreground">{r.user[0]}</span>
                    <div className="flex-1">
                      <p className="font-medium">{r.user}</p>
                      <p className="text-xs text-muted-foreground">{fmtDate(r.date, locale)}</p>
                    </div>
                    <StarRating value={r.rating} />
                  </div>
                  <p className="mt-3" dir="auto">{r.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <form onSubmit={onReview} className="h-fit rounded-2xl border bg-card p-5">
          <h3 className="text-lg font-semibold">{t.book.writeReview}</h3>
          <p className="mt-3 text-sm text-muted-foreground">{t.book.yourRating}</p>
          <StarRating value={rating} onChange={setRating} size={26} className="mt-1" />
          <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={t.book.reviewPlaceholder} className="mt-4 min-h-28 bg-background" />
          <Button type="submit" className="mt-4 w-full rounded-full">{t.book.submit}</Button>
        </form>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-semibold">{t.book.related}</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {relatedBooks(book).map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </section>
    </div>
  );
}
