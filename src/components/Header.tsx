import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookMarked, Globe, Heart, Menu, Moon, ShoppingBag, Sun, User, X } from "lucide-react";
import { useI18n, LOCALE_LABELS, type Locale } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useStore } from "@/lib/store";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function Header() {
  const { t, locale, setLocale } = useI18n();
  const { theme, toggle } = useTheme();
  const { cart, wishlist, user } = useStore();
  const [open, setOpen] = useState(false);
  const cartCount = cart.reduce((n, c) => n + c.qty, 0);

  const links = [
    { to: "/", label: t.nav.home },
    { to: "/books", label: t.nav.books },
    { to: "/audiobooks", label: t.nav.audiobooks },
    { to: "/shop", label: t.nav.shop },
    { to: "/borrowed", label: t.nav.borrowed },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact },
  ] as const;

  const iconBtn = "relative rounded-full p-2 text-foreground/80 transition hover:bg-muted hover:text-foreground";

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <button className={`${iconBtn} lg:hidden`} onClick={() => setOpen(!open)} aria-label={t.common.menu}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <Link to="/" className="flex items-center gap-2">
          <span className="rounded-lg bg-primary p-1.5 text-primary-foreground"><BookMarked className="size-5" /></span>
          <span className="font-display text-xl font-semibold" dir="ltr">LibraryHub</span>
        </Link>
        <nav className="ms-6 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger className={`${iconBtn} flex items-center gap-1`} aria-label={t.common.language}>
              <Globe className="size-5" />
              <span className="hidden text-xs font-medium uppercase sm:inline">{locale}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {(Object.keys(LOCALE_LABELS) as Locale[]).map((l) => (
                <DropdownMenuItem key={l} onClick={() => setLocale(l)} className={l === locale ? "font-semibold" : ""}>
                  {LOCALE_LABELS[l]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <button className={iconBtn} onClick={toggle} aria-label={t.common.theme}>
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <Link to="/wishlist" className={`${iconBtn} hidden sm:block`} aria-label={t.nav.wishlist}>
            <Heart className="size-5" />
            {wishlist.length > 0 && <Badge n={wishlist.length} />}
          </Link>
          <Link to="/cart" className={iconBtn} aria-label={t.nav.cart}>
            <ShoppingBag className="size-5" />
            {cartCount > 0 && <Badge n={cartCount} />}
          </Link>
          <Link to={user ? "/profile" : "/login"} className={iconBtn} aria-label={user ? t.nav.profile : t.nav.login}>
            {user ? (
              <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-semibold uppercase text-primary-foreground">{user.name[0]}</span>
            ) : (
              <User className="size-5" />
            )}
          </Link>
        </div>
      </div>
      {open && (
        <nav className="border-t bg-background px-4 py-3 lg:hidden animate-in slide-in-from-top-2">
          {[...links, { to: "/wishlist", label: t.nav.wishlist } as const].map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} activeOptions={{ exact: l.to === "/" }} className="block rounded-lg px-3 py-2.5 text-foreground/80 data-[status=active]:bg-secondary data-[status=active]:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function Badge({ n }: { n: number }) {
  return <span className="absolute -end-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-foreground dark:text-primary-foreground">{n}</span>;
}
