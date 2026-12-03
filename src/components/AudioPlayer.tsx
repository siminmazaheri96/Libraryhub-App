import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, RotateCw, Volume2 } from "lucide-react";
import type { Book } from "@/data/books";
import { useI18n } from "@/lib/i18n";
import { BookCover } from "./BookCover";

const PREVIEW_SECONDS = 180;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// UI-only preview player (simulated progress). Wire to an <audio> element when real files exist.
export function AudioPlayer({ book, compact }: { book: Book; compact?: boolean }) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setPos((p) => (p >= PREVIEW_SECONDS ? (setPlaying(false), 0) : p + 1)), 1000);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-soft">
      {!compact && <BookCover book={book} size="sm" className="w-14 shrink-0" />}
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{t.book.preview}</p>
        <p className="truncate font-semibold">{book.title}</p>
        <div className="mt-2 flex items-center gap-2" dir="ltr">
          <span className="w-9 text-[11px] tabular-nums text-muted-foreground">{fmt(pos)}</span>
          <input
            type="range"
            min={0}
            max={PREVIEW_SECONDS}
            value={pos}
            onChange={(e) => setPos(+e.target.value)}
            className="h-1 flex-1 cursor-pointer accent-primary"
            aria-label="seek"
          />
          <span className="w-9 text-[11px] tabular-nums text-muted-foreground">{fmt(PREVIEW_SECONDS)}</span>
        </div>
        {playing && (
          <div className="mt-2 flex h-4 items-end gap-0.5" aria-hidden>
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="w-1 animate-pulse rounded-full bg-primary/60" style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${i * 60}ms` }} />
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center gap-1" dir="ltr">
        <button onClick={() => setPos((p) => Math.max(0, p - 15))} className="rounded-full p-2 hover:bg-muted" aria-label="-15s"><RotateCcw className="size-4" /></button>
        <button onClick={() => setPlaying((p) => !p)} className="rounded-full bg-primary p-3 text-primary-foreground shadow-soft transition hover:scale-105" aria-label={playing ? "pause" : "play"}>
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
        <button onClick={() => setPos((p) => Math.min(PREVIEW_SECONDS, p + 15))} className="rounded-full p-2 hover:bg-muted" aria-label="+15s"><RotateCw className="size-4" /></button>
        {!compact && <Volume2 className="ms-1 hidden size-4 text-muted-foreground sm:block" />}
      </div>
    </div>
  );
}
