import { Link } from "@tanstack/react-router";
import { BookMarked, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-primary p-1.5 text-primary-foreground"><BookMarked className="size-5" /></span>
            <span className="font-display text-xl font-semibold" dir="ltr">LibraryHub</span>
          </div>
          <p className="mt-3 max-w-sm text-muted-foreground">{t.footer.tagline}</p>
          <div className="mt-4 flex gap-2">
            {[Instagram, Facebook, Twitter, Youtube].map((I, i) => (
              <a key={i} href="#" className="rounded-full border p-2 text-muted-foreground transition hover:text-primary" aria-label="social"><I className="size-4" /></a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/books" className="text-muted-foreground hover:text-foreground">{t.nav.books}</Link>
          <Link to="/audiobooks" className="text-muted-foreground hover:text-foreground">{t.nav.audiobooks}</Link>
          <Link to="/shop" className="text-muted-foreground hover:text-foreground">{t.nav.shop}</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/about" className="text-muted-foreground hover:text-foreground">{t.nav.about}</Link>
          <Link to="/contact" className="text-muted-foreground hover:text-foreground">{t.nav.contact}</Link>
          <Link to="/profile" className="text-muted-foreground hover:text-foreground">{t.nav.profile}</Link>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">© 2026 LibraryHub. {t.footer.rights}</div>
    </footer>
  );
}
