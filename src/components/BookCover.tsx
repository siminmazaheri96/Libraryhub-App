import { useState } from "react";
import { Headphones } from "lucide-react";
import type { Book } from "@/data/books";
import { useCover } from "@/lib/covers";
import { cn } from "@/lib/utils";

// Real cover photo (Open Library) on top of a generated typographic cover,
// which stays visible while the photo loads or if it is unavailable.
export function BookCover({ book, className, size = "md" }: { book: Book; className?: string; size?: "sm" | "md" | "lg" }) {
  const h = book.hue;
  const url = useCover(book);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const showImg = !!url && !failed;

  return (
    <div
      className={cn("relative aspect-[2/3] overflow-hidden rounded-md bg-muted shadow-book", className)}
      style={{ background: `linear-gradient(155deg, oklch(0.62 0.12 ${h}) 0%, oklch(0.38 0.09 ${h + 20}) 100%)` }}
      role="img"
      aria-label={`${book.title} — ${book.author}`}
    >
      <div className={cn("absolute inset-0 transition-opacity duration-500", showImg && loaded && "opacity-0")} aria-hidden>
        <div className="absolute inset-y-0 start-0 w-2 bg-foreground/15" />
        <div className="absolute inset-3 rounded-sm border border-primary-foreground/25" />
        <div className="absolute -end-10 -top-10 size-32 rounded-full opacity-40" style={{ background: `oklch(0.85 0.1 ${h + 40})` }} />
        <div className="relative flex h-full flex-col justify-between p-4 ps-5" style={{ color: "oklch(0.98 0.01 85)" }}>
          <span className="text-[10px] uppercase tracking-[0.2em] opacity-80">{book.id}</span>
          <div>
            <p className={cn("font-display font-semibold leading-tight", size === "lg" ? "text-2xl" : size === "sm" ? "text-xs" : "text-base")}>{book.title}</p>
            <p className={cn("mt-1 opacity-80", size === "sm" ? "text-[9px]" : "text-xs")}>{book.author}</p>
          </div>
        </div>
      </div>

      {showImg && (
        <img
          src={url!}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={(e) => (e.currentTarget.naturalWidth > 10 ? setLoaded(true) : setFailed(true))}
          onError={() => setFailed(true)}
          className={cn("absolute inset-0 size-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
        />
      )}
      {/* spine shading for a printed-book feel */}
      {showImg && loaded && <div className="pointer-events-none absolute inset-y-0 start-0 w-3 bg-gradient-to-r from-black/25 to-transparent rtl:bg-gradient-to-l" />}

      {book.type === "audio" && (
        <div className="absolute bottom-2 end-2 rounded-full bg-background/90 p-1.5 text-foreground shadow-soft">
          <Headphones className="size-3.5" />
        </div>
      )}
    </div>
  );
}
