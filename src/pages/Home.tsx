import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Baby, Headphones, Library, Mail, Search, Sparkles, Users, Smile, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { BOOKS, GENRES, type AgeGroup } from "@/data/books";
import { useI18n } from "@/lib/i18n";
import { BookCard } from "@/components/BookCard";
import { BookCover } from "@/components/BookCover";
import { AudioPlayer } from "@/components/AudioPlayer";
import { HeroPhoto } from "@/components/HeroPhoto";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AGE_ICONS: Record<AgeGroup, typeof Baby> = { children: Baby, teen: Smile, youngAdult: GraduationCap, adult: Users };

export function HomePage() {
  const { t } = useI18n();
  const featured = BOOKS.filter((b) => b.featured);
  const newest = [...BOOKS].sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 5);
  const popular = [...BOOKS].sort((a, b) => b.rating - a.rating || b.ratingsCount - a.ratingsCount).slice(0, 5);
  const audio = BOOKS.filter((b) => b.type === "audio" && b.featured);
  const fan = [featured[0], featured[5] ?? featured[1], featured[2]];
  const [email, setEmail] = useState("");
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  return (
    <>
      {/* Hero with live photo */}
      <section className="relative -mt-16 overflow-hidden pt-16 text-white">
        <HeroPhoto />
        <div className="relative mx-auto grid min-h-[560px] max-w-7xl items-center gap-12 px-4 pb-28 pt-14 sm:px-6 md:min-h-[640px] lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">
              <Sparkles className="size-4 text-gold" /> {t.home.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] drop-shadow-lg sm:text-6xl">{t.home.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">{t.home.sub}</p>
            <form
              className="mt-8 flex max-w-xl gap-2 rounded-full bg-white/95 p-1.5 shadow-book"
              onSubmit={(e) => {
                e.preventDefault();
                navigate({ to: "/books", search: { q: q.trim() || undefined } });
              }}
            >
              <div className="relative flex-1">
                <Search className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t.books.search}
                  aria-label={t.books.search}
                  className="h-11 w-full rounded-full bg-transparent ps-11 pe-3 text-base text-neutral-900 outline-none placeholder:text-neutral-500"
                />
              </div>
              <Button type="submit" size="lg" className="h-11 rounded-full">{t.home.cta}</Button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/audiobooks" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm backdrop-blur transition hover:bg-white/20">
                <Headphones className="size-4" /> {t.home.cta2}
              </Link>
            </div>
            <dl className="mt-10 flex gap-10">
              {[
                [`${BOOKS.length * 120}+`, t.home.stats.titles],
                ["3", t.home.stats.languages],
                ["8.4k", t.home.stats.readers],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-semibold" dir="ltr">{n}</dt>
                  <dd className="text-sm text-white/75">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto hidden h-[420px] w-full max-w-md sm:block" dir="ltr">
            {fan.map((b, i) => (
              <Link
                key={b.id}
                to="/books/$id"
                params={{ id: b.id }}
                className="absolute top-1/2 w-48 transition duration-500 hover:z-10 hover:-translate-y-[55%]"
                style={{ left: `${8 + i * 26}%`, transform: `translateY(-50%) rotate(${(i - 1) * 8}deg)`, zIndex: i === 1 ? 2 : 1 }}
              >
                <BookCover book={b} size="md" className="ring-1 ring-white/20" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Featured */}
        <Section title={t.home.featured} sub={t.home.featuredSub} to="/books">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {featured.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </Section>

        {/* New arrivals + popular */}
        <Section title={t.home.newArrivals} to="/books" search={{ sort: "newest" }}>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {newest.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </Section>
      </div>

      {/* Audio spotlight */}
      <section className="mt-20 bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <Headphones className="size-10 opacity-80" />
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{t.home.audioTitle}</h2>
            <p className="mt-3 max-w-md opacity-80">{t.home.audioSub}</p>
            <Button asChild size="lg" variant="secondary" className="mt-6 rounded-full">
              <Link to="/audiobooks">{t.home.cta2} <ArrowRight className="rtl:rotate-180" /></Link>
            </Button>
          </div>
          <div className="space-y-4 text-foreground">
            {audio.slice(0, 3).map((b) => <AudioPlayer key={b.id} book={b} />)}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Section title={t.home.popular} to="/books" search={{ sort: "popular" }}>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {popular.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </Section>

        {/* Genres */}
        <Section title={t.home.byGenre}>
          <div className="flex flex-wrap gap-3">
            {GENRES.map((g) => (
              <Link key={g} to="/books" search={{ genre: g }} className="inline-flex items-center gap-2 rounded-full border bg-card px-5 py-2.5 transition hover:border-primary hover:text-primary">
                <Library className="size-4" /> {t.genre[g]}
                <span className="text-xs text-muted-foreground">{BOOKS.filter((b) => b.genre === g).length}</span>
              </Link>
            ))}
          </div>
        </Section>

        {/* Newsletter */}
        <section className="mt-20 overflow-hidden rounded-3xl border bg-hero bg-card p-8 sm:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">{t.home.newsletter}</h2>
              <p className="mt-2 text-muted-foreground">{t.home.newsletterSub}</p>
            </div>
            <form
              className="flex w-full max-w-md gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error(t.auth.invalidEmail);
                toast.success(t.home.subscribed);
                setEmail("");
              }}
            >
              <div className="relative flex-1">
                <Mail className="absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.home.email} className="h-11 rounded-full bg-card ps-11" />
              </div>
              <Button type="submit" size="lg" className="h-11 rounded-full">{t.home.subscribe}</Button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}

function Section({ title, sub, to, search, children }: { title: string; sub?: string; to?: "/books"; search?: { sort?: "newest" | "popular" }; children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <section className="mt-20">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
          {sub && <p className="mt-1 text-muted-foreground">{sub}</p>}
        </div>
        {to && (
          <Link to={to} search={search ?? {}} className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline">
            {t.common.seeAll} <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
