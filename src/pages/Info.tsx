import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, Clock, Headphones, HeartHandshake, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { BOOKS } from "@/data/books";
import { useI18n } from "@/lib/i18n";
import { BookCover } from "@/components/BookCover";
import { EmptyState, PageHeader } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function AboutPage() {
  const { t } = useI18n();
  const icons = [HeartHandshake, Sparkles, Headphones];
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-semibold sm:text-5xl">{t.about.title}</h1>
            <p className="mt-6 text-lg text-muted-foreground">{t.about.p1}</p>
            <p className="mt-4 text-lg text-muted-foreground">{t.about.p2}</p>
          </div>
          <div className="grid grid-cols-4 gap-3" dir="ltr">
            {BOOKS.slice(0, 8).map((b, i) => (
              <div key={b.id} style={{ transform: `translateY(${i % 2 ? 16 : 0}px)` }}>
                <BookCover book={b} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3">
        {t.about.values.map(([title, text], i) => {
          const Icon = icons[i];
          return (
            <div key={title} className="rounded-2xl border bg-card p-6">
              <span className="inline-flex rounded-full bg-accent p-3 text-accent-foreground"><Icon className="size-5" /></span>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function ContactPage() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const info = [
    { icon: MapPin, label: t.contact.address, value: "Via dei Libri 12, 10121 Torino" },
    { icon: Phone, label: t.contact.phone, value: "+39 011 123 4567" },
    { icon: Mail, label: "Email", value: "ciao@libraryhub.example" },
    { icon: Clock, label: t.contact.hours, value: t.contact.hoursText },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader title={t.contact.title} sub={t.contact.sub} />
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <form
          className="space-y-4 rounded-2xl border bg-card p-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (!form.name.trim() || !form.message.trim()) return toast.error(t.common.required);
            if (!/^\S+@\S+\.\S+$/.test(form.email)) return toast.error(t.auth.invalidEmail);
            toast.success(t.contact.sent);
            setForm({ name: "", email: "", message: "" });
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="c-name">{t.contact.name}</Label>
              <Input id="c-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-11 bg-background" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-email">{t.contact.email}</Label>
              <Input id="c-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-11 bg-background" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="c-msg">{t.contact.message}</Label>
            <Textarea id="c-msg" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="min-h-40 bg-background" />
          </div>
          <Button type="submit" size="lg" className="rounded-full"><Send className="rtl:-scale-x-100" /> {t.contact.send}</Button>
        </form>
        <ul className="space-y-3">
          {info.map((i) => (
            <li key={i.label} className="flex items-start gap-3 rounded-2xl border bg-card p-4">
              <span className="rounded-full bg-accent p-2.5 text-accent-foreground"><i.icon className="size-4" /></span>
              <div>
                <p className="text-sm text-muted-foreground">{i.label}</p>
                <p className="font-medium" dir="auto">{i.value}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <EmptyState icon={<BookOpen className="size-6" />} title={t.notFound.title} text={t.notFound.text} action={<Button asChild className="rounded-full"><Link to="/">{t.notFound.home}</Link></Button>} />
    </div>
  );
}
