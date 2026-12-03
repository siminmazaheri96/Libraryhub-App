import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({ value, onChange, size = 14, className }: { value: number; onChange?: (v: number) => void; size?: number; className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-0.5", className)} role={onChange ? "radiogroup" : "img"} aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = value >= i - 0.25;
        const star = <Star style={{ width: size, height: size }} className={cn(filled ? "fill-gold text-gold" : "text-muted-foreground/40")} />;
        return onChange ? (
          <button key={i} type="button" aria-label={`${i}`} onClick={() => onChange(i)} className="transition-transform hover:scale-125">
            {star}
          </button>
        ) : (
          <span key={i}>{star}</span>
        );
      })}
    </div>
  );
}
