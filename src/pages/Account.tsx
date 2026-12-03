import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { BookMarked, Heart, Library, LogOut, Minus, Package, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { BOOKS, getBook } from "@/data/books";
import { fmtDate, useI18n } from "@/lib/i18n";
import { MAX_LOANS, priceOf, shippingFor, useStore, type Format } from "@/lib/store";
import { cn, money } from "@/lib/utils";
import { BookCover } from "@/components/BookCover";
import { EmptyState, PageHeader } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CartPage() {
  const { t } = useI18n();
  const { cart, setQty, removeFromCart, checkout } = useStore();
  const label: Record<Format, string> = { physical: t.book.physical, digital: t.book.digital, audio: t.book.audio };
  const subtotal = cart.reduce((n, c) => n + priceOf(c) * c.qty, 0);
  const shipping = shippingFor(cart);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <PageHeader title={t.cart.title} />
        <EmptyState icon={<ShoppingBag className="size-6" />} title={t.cart.empty} text={t.cart.emptyText} action={<Button asChild className="rounded-full"><Link to="/shop">{t.nav.shop}</Link></Button>} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={t.cart.title} />
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-3">
          {cart.map((c) => {
            const b = getBook(c.id)!;
            return (
              <li key={c.id + c.format} className="flex gap-4 rounded-2xl border bg-card p-4">
                <Link to="/books/$id" params={{ id: b.id }} className="w-16 shrink-0"><BookCover book={b} size="sm" /></Link>
                <div className="min-w-0 flex-1">
                  <Link to="/books/$id" params={{ id: b.id }} className="font-semibold hover:text-primary">{b.title}</Link>
                  <p className="text-sm text-muted-foreground">{b.author} · {label[c.format]}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center rounded-full border" dir="ltr">
                      <button className="p-2 disabled:opacity-40" disabled={c.qty <= 1} onClick={() => setQty(c.id, c.format, c.qty - 1)} aria-label="-"><Minus className="size-3.5" /></button>
                      <span className="w-6 text-center text-sm tabular-nums">{c.qty}</span>
                      <button className="p-2" onClick={() => setQty(c.id, c.format, c.qty + 1)} aria-label="+"><Plus className="size-3.5" /></button>
                    </div>
                    <button onClick={() => removeFromCart(c.id, c.format)} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive">
                      <Trash2 className="size-4" /> {t.common.remove}
                    </button>
                  </div>
                </div>
                <p className="font-display text-lg font-semibold" dir="ltr">{money(priceOf(c) * c.qty)}</p>
              </li>
            );
          })}
        </ul>
        <aside className="h-fit rounded-2xl border bg-card p-6 shadow-soft lg:sticky lg:top-24">
          <dl className="space-y-3 text-sm">
            <Row k={t.cart.subtotal} v={money(subtotal)} />
            <Row k={t.cart.shipping} v={shipping === 0 ? t.cart.free : money(shipping)} />
            <div className="border-t pt-3"><Row k={t.cart.total} v={money(subtotal + shipping)} big /></div>
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">{t.cart.freeOver}</p>
          <Button
            size="lg"
            className="mt-5 w-full rounded-full"
            onClick={() => {
              const o = checkout();
              if (o) toast.success(t.cart.success, { description: o.id });
            }}
          >
            {t.cart.checkout}
          </Button>
        </aside>
      </div>
    </div>
  );
}

function Row({ k, v, big }: { k: string; v: string; big?: boolean }) {
  return (
    <div className={cn("flex justify-between", big && "text-lg font-semibold")}>
      <dt className={big ? "" : "text-muted-foreground"}>{k}</dt>
      <dd dir="ltr">{v}</dd>
    </div>
  );
}

export function BorrowedPage() {
  const { t, locale } = useI18n();
  const { loans, returnLoan, renewLoan, user } = useStore();
  const today = new Date(new Date().toISOString().slice(0, 10)).getTime();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={t.borrowed.title} sub={t.borrowed.sub}>
        <span className="rounded-full border bg-card px-4 py-2 text-sm" dir="ltr">{loans.length} / {MAX_LOANS}</span>
      </PageHeader>
      {loans.length === 0 ? (
        <EmptyState
          icon={<Library className="size-6" />}
          title={t.borrowed.empty}
          text={t.borrowed.emptyText}
          action={<Button asChild className="rounded-full">{user ? <Link to="/books">{t.home.cta}</Link> : <Link to="/login">{t.nav.login}</Link>}</Button>}
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {loans.map((l) => {
            const b = getBook(l.id)!;
            const days = Math.round((new Date(l.dueAt).getTime() - today) / 86_400_000);
            const pct = Math.max(0, Math.min(100, (days / 21) * 100));
            return (
              <li key={l.id} className="flex gap-4 rounded-2xl border bg-card p-4">
                <Link to="/books/$id" params={{ id: b.id }} className="w-20 shrink-0"><BookCover book={b} size="sm" /></Link>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] text-muted-foreground">{b.id}</span>
                  <p className="truncate font-semibold">{b.title}</p>
                  <p className="text-sm text-muted-foreground">{t.borrowed.due}: {fmtDate(l.dueAt, locale)}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className={cn("h-full rounded-full", days < 0 ? "bg-destructive" : days <= 3 ? "bg-gold" : "bg-primary")} style={{ width: `${days < 0 ? 100 : pct}%` }} />
                  </div>
                  <p className={cn("mt-1 text-xs", days < 0 ? "text-destructive" : "text-muted-foreground")}>
                    {days < 0 ? t.borrowed.overdue : `${days} ${t.borrowed.daysLeft}`}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="rounded-full" onClick={() => { renewLoan(l.id); toast.success(t.borrowed.renewed); }}>{t.borrowed.renew}</Button>
                    <Button size="sm" variant="ghost" className="rounded-full" onClick={() => { returnLoan(l.id); toast.success(t.borrowed.returned); }}>{t.borrowed.return}</Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function LoginPage() {
  const { t } = useI18n();
  const { login } = useStore();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (mode === "register" && !form.name.trim()) er.name = t.common.required;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = t.auth.invalidEmail;
    if (form.password.length < 6) er.password = t.auth.shortPassword;
    setErr(er);
    if (Object.keys(er).length) return;
    login(form.name.trim() || form.email.split("@")[0], form.email);
    navigate({ to: "/profile" });
  };

  const field = (k: keyof typeof form, label: string, type = "text") => (
    <div className="space-y-1.5">
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-invalid={!!err[k]} className="h-11 bg-background" />
      {err[k] && <p className="text-xs text-destructive">{err[k]}</p>}
    </div>
  );

  return (
    <div className="bg-hero">
      <div className="mx-auto flex max-w-7xl justify-center px-4 py-16 sm:px-6">
        <form onSubmit={submit} className="w-full max-w-md rounded-3xl border bg-card p-8 shadow-soft" noValidate>
          <span className="inline-flex rounded-xl bg-primary p-2 text-primary-foreground"><BookMarked className="size-6" /></span>
          <h1 className="mt-4 text-3xl font-semibold">{mode === "login" ? t.auth.welcome : t.auth.join}</h1>
          <p className="mt-1 text-muted-foreground">{t.auth.sub}</p>
          <div className="mt-6 space-y-4">
            {mode === "register" && field("name", t.auth.name)}
            {field("email", t.auth.email, "email")}
            {field("password", t.auth.password, "password")}
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full rounded-full">{mode === "login" ? t.auth.login : t.auth.register}</Button>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {mode === "login" ? t.auth.noAccount : t.auth.hasAccount}{" "}
            <button type="button" className="font-medium text-primary hover:underline" onClick={() => { setMode(mode === "login" ? "register" : "login"); setErr({}); }}>
              {mode === "login" ? t.auth.register : t.auth.login}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export function ProfilePage() {
  const { t, locale } = useI18n();
  const { user, loans, wishlist, orders, logout } = useStore();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <EmptyState title={t.profile.title} text={t.auth.sub} action={<Button asChild className="rounded-full"><Link to="/login">{t.nav.login}</Link></Button>} />
      </div>
    );
  }

  const stats = [
    { icon: Library, label: t.profile.loans, n: loans.length, to: "/borrowed" as const },
    { icon: Heart, label: t.profile.wishlist, n: wishlist.length, to: "/wishlist" as const },
    { icon: Package, label: t.profile.orders, n: orders.length, to: "/profile" as const },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        {/* Member card */}
        <div className="relative h-fit overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground shadow-book">
          <div className="absolute -end-12 -top-12 size-48 rounded-full bg-gold/30" />
          <div className="relative flex items-center gap-2">
            <BookMarked className="size-5" /> <span className="font-display text-lg font-semibold" dir="ltr">LibraryHub</span>
          </div>
          <p className="relative mt-10 text-xs uppercase tracking-[0.2em] opacity-70">{t.profile.memberSince}</p>
          <p className="relative font-mono text-2xl tracking-wider" dir="ltr">{user.card}</p>
          <div className="relative mt-6 flex items-end justify-between">
            <div>
              <p className="font-display text-xl font-semibold">{user.name}</p>
              <p className="text-sm opacity-70">{user.email}</p>
            </div>
            <span className="flex size-12 items-center justify-center rounded-full bg-primary-foreground/15 text-xl font-semibold uppercase">{user.name[0]}</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-3xl font-semibold">{t.profile.title}</h1>
            <Button variant="outline" className="rounded-full" onClick={() => { logout(); navigate({ to: "/" }); }}><LogOut /> {t.profile.logout}</Button>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <Link key={s.label} to={s.to} className="rounded-2xl border bg-card p-5 transition hover:shadow-soft">
                <s.icon className="size-5 text-primary" />
                <p className="mt-3 font-display text-3xl font-semibold">{s.n}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </Link>
            ))}
          </div>
          <h2 className="mt-10 text-xl font-semibold">{t.profile.history}</h2>
          {orders.length === 0 ? (
            <p className="mt-3 text-muted-foreground">{t.profile.noOrders}</p>
          ) : (
            <ul className="mt-3 divide-y rounded-2xl border bg-card">
              {orders.map((o) => (
                <li key={o.id} className="flex items-center gap-4 p-4">
                  <div className="flex -space-x-3 rtl:space-x-reverse" dir="ltr">
                    {o.items.slice(0, 3).map((i) => {
                      const b = BOOKS.find((x) => x.id === i.id);
                      return b ? <BookCover key={i.id + i.format} book={b} size="sm" className="w-9 ring-2 ring-card" /> : null;
                    })}
                  </div>
                  <div className="flex-1">
                    <p className="font-mono text-sm">{o.id}</p>
                    <p className="text-xs text-muted-foreground">{fmtDate(o.date, locale)} · {o.items.reduce((n, i) => n + i.qty, 0)} {t.profile.items}</p>
                  </div>
                  <p className="font-semibold" dir="ltr">{money(o.total)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
