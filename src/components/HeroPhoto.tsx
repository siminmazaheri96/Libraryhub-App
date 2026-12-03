import { BOOKS } from "@/data/books";

/**
 * "Live" hero background: a slowly drifting wall of real book covers,
 * tilted like a shop window, with soft light and floating dust.
 */
const ROWS = 4;

export function HeroPhoto() {
  const covers = BOOKS.filter((b) => b.cover);
  const rows = Array.from({ length: ROWS }, (_, r) => {
    const shift = (r * 5) % covers.length;
    return [...covers.slice(shift), ...covers.slice(0, shift)];
  });

  return (
    <div className="absolute inset-0 overflow-hidden bg-[oklch(0.22_0.03_160)]" aria-hidden dir="ltr">
      <div className="absolute -inset-x-40 -top-24 bottom-0 flex rotate-[-8deg] flex-col gap-5 opacity-90">
        {rows.map((row, r) => (
          <div key={r} className="flex w-max gap-5" style={{ animation: `cover-drift ${70 + r * 12}s linear infinite ${r % 2 ? "reverse" : ""}` }}>
            {[...row, ...row].map((b, i) => (
              <img key={`${b.id}-${i}`} src={b.cover} alt="" loading="eager" className="h-56 w-auto rounded-md shadow-book" />
            ))}
          </div>
        ))}
      </div>
      {/* readability overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.18_0.03_160/0.95)] via-[oklch(0.2_0.03_160/0.75)] to-[oklch(0.2_0.03_160/0.25)] rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,oklch(0.9_0.08_80/0.25),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 18 }).map((_, k) => (
          <span
            key={k}
            className="mote absolute size-1 rounded-full bg-amber-100/80 blur-[1px]"
            style={{ left: `${(k * 53) % 100}%`, top: `${40 + ((k * 31) % 55)}%`, animationDuration: `${9 + (k % 6) * 2}s`, animationDelay: `${(k * 0.7) % 8}s` }}
          />
        ))}
      </div>
    </div>
  );
}
