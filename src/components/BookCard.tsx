import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Book } from "@/data/books";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { BookCover } from "./BookCover";
import { StarRating } from "./StarRating";

export function BookCard({ book, layout = "grid" }: { book: Book; layout?: "grid" | "list" }) {
  const { t } = useI18n();
  const { wishlist, toggleWishlist } = useStore();
  const wished = wishlist.includes(book.id);

  const heart = (
    <button
      onClick={(e) => { e.preventDefault(); toggleWishlist(book.id); }}
      aria-label={t.book.wishlist}
      aria-pressed={wished}
      className="rounded-full bg-background/90 p-2 shadow-soft transition hover:scale-110"
    >
      <Heart className={cn("size-4", wished ? "fill-destructive text-destructive" : "text-foreground")} />
    </button>
  );

  if (layout === "list") {
    return (
      <Link to="/books/$id" params={{ id: book.id }} className="group flex gap-4 rounded-xl border bg-card p-4 transition hover:shadow-soft">
        <BookCover book={book} size="sm" className="w-20 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <span className="font-mono text-[11px] text-muted-foreground">{book.id}</span>
              <h3 className="truncate text-lg font-semibold group-hover:text-primary">{book.title}</h3>
              <p className="text-sm text-muted-foreground">{book.author}</p>
            </div>
            {heart}
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{book.description}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <StarRating value={book.rating} />
            <span className="text-muted-foreground">{book.rating}</span>
            <span className="rounded-full bg-secondary px-2 py-0.5">{t.genre[book.genre]}</span>
            <span className="rounded-full bg-secondary px-2 py-0.5">{t.age[book.age]}</span>
            <span className="rounded-full bg-accent px-2 py-0.5 text-accent-foreground">{t.type[book.type]}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to="/books/$id" params={{ id: book.id }} className="group block">
      <div className="relative transition duration-300 group-hover:-translate-y-1.5">
        <BookCover book={book} />
        <div className="absolute end-2 top-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition">{heart}</div>
      </div>
      <div className="mt-3 space-y-0.5">
        <span className="font-mono text-[11px] text-muted-foreground">{book.id}</span>
        <h3 className="line-clamp-1 font-semibold leading-snug group-hover:text-primary">{book.title}</h3>
        <p className="line-clamp-1 text-sm text-muted-foreground">{book.author}</p>
        <div className="flex items-center gap-1.5 pt-0.5">
          <StarRating value={book.rating} size={12} />
          <span className="text-xs text-muted-foreground">{book.rating}</span>
        </div>
      </div>
    </Link>
  );
}

export function BookCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[2/3] rounded-md bg-muted" />
      <div className="mt-3 h-3 w-1/3 rounded bg-muted" />
      <div className="mt-2 h-4 w-3/4 rounded bg-muted" />
      <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
    </div>
  );
}
