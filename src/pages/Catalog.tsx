import { useMemo, useState } from "react";
import { Link, useSearch } from "@tanstack/react-router";
import { Heart, ShoppingBag, Tag } from "lucide-react";
import { toast } from "sonner";
import { BOOKS, minPrice } from "@/data/books";
import { useI18n } from "@/lib/i18n";
import { useStore, type Format } from "@/lib/store";
import { cn, money } from "@/lib/utils";
import { BookBrowser } from "@/components/BookBrowser";
import { BookCard } from "@/components/BookCard";
import { BookCover } from "@/components/BookCover";
import { EmptyState, PageHeader } from "@/components/EmptyState";
import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";

export function BooksPage() {
  const { t } = useI18n();
  const search = useSearch({ from: "/books" });
  const initial = useMemo(() => search, [search.age, search.genre, search.sort, search.q]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={t.books.title} sub={t.books.sub} />
      <BookBrowser initial={initial} />
    </div>
  );
}

export function AudiobooksPage() {
  const { t } = useI18n();
  const initial = useMemo(() => ({}), []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={t.books.audioTitle} sub={t.books.audioSub} />
      <BookBrowser initial={initial} lockType="audio" />
    </div>
  );
}

export function ShopPage() {
  const { t } = useI18n();
  const { addToCart } = useStore();
  const [tab, setTab] = useState<"all" | "deals">("all");
  const items = BOOKS.filter((b) => tab === "all" || minPrice(b) < 10);
  const label: Record<Format, string> = { physical: t.book.physical, digital: t.book.digital, audio: t.book.audio };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={t.shop.title} sub={t.shop.sub}>
        <div className="flex rounded-full border bg-card p-1">
          {(["all", "deals"] as const).map((k) => (
            <button key={k} onClick={() => setTab(k)} className={cn("rounded-full px-4 py-1.5 text-sm transition", tab === k ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>
              {k === "all" ? t.shop.all : <span className="inline-flex items-center gap-1"><Tag className="size-3.5" />{t.shop.deals}</span>}
            </button>
          ))}
        </div>
      </PageHeader>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((b) => {
          const best = (Object.entries(b.prices) as [Format, number][]).sort((x, y) => x[1] - y[1])[0];
          return (
            <div key={b.id} className="group flex gap-4 rounded-2xl border bg-card p-4 transition hover:shadow-soft">
              <Link to="/books/$id" params={{ id: b.id }} className="w-24 shrink-0 transition group-hover:-translate-y-1">
                <BookCover book={b} size="sm" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link to="/books/$id" params={{ id: b.id }} className="line-clamp-2 font-semibold leading-snug hover:text-primary">{b.title}</Link>
                <p className="truncate text-sm text-muted-foreground">{b.author}</p>
                <div className="mt-1 flex items-center gap-1.5"><StarRating value={b.rating} size={12} /><span className="text-xs text-muted-foreground">{b.rating}</span></div>
                <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                  <div>
                    <p className="text-xs text-muted-foreground">{t.shop.from} · {label[best[0]]}</p>
                    <p className="font-display text-xl font-semibold" dir="ltr">{money(best[1])}</p>
                  </div>
                  <Button
                    size="icon"
                    className="rounded-full"
                    aria-label={t.book.addToCart}
                    onClick={() => {
                      addToCart(b.id, best[0]);
                      toast.success(t.book.added, { description: `${b.title} · ${label[best[0]]}` });
                    }}
                  >
                    <ShoppingBag />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WishlistPage() {
  const { t } = useI18n();
  const { wishlist } = useStore();
  const books = BOOKS.filter((b) => wishlist.includes(b.id));
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={t.wishlist.title} sub={t.wishlist.sub} />
      {books.length === 0 ? (
        <EmptyState
          icon={<Heart className="size-6" />}
          title={t.wishlist.empty}
          text={t.wishlist.emptyText}
          action={<Button asChild className="rounded-full"><Link to="/books">{t.home.cta}</Link></Button>}
        />
      ) : (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {books.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      )}
    </div>
  );
}
