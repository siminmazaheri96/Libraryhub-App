import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Locale = "en" | "it" | "fa";
export const LOCALE_LABELS: Record<Locale, string> = { en: "English", it: "Italiano", fa: "فارسی" };

const en = {
  nav: { home: "Home", books: "Books", audiobooks: "Audiobooks", shop: "Shop", borrowed: "My loans", about: "About", contact: "Contact", wishlist: "Wishlist", cart: "Cart", profile: "Profile", login: "Sign in" },
  common: { menu: "Menu", language: "Language", theme: "Toggle theme", seeAll: "See all", back: "Back", save: "Save", cancel: "Cancel", remove: "Remove", required: "This field is required" },
  footer: { tagline: "A modern library for curious readers and listeners — borrow, buy and discover stories in three languages.", rights: "All rights reserved." },
  home: {
    eyebrow: "Your neighbourhood library, online",
    title: "Every story, one shelf away.",
    sub: "Discover this season’s most beautiful new books and audiobooks. Borrow for free, listen to previews, or take a copy home.",
    cta: "Explore the catalog",
    cta2: "Listen to audiobooks",
    stats: { titles: "titles", languages: "languages", readers: "readers" },
    featured: "Featured picks",
    featuredSub: "Hand-chosen by our librarians this month",
    newArrivals: "New arrivals",
    popular: "Most loved",
    byAge: "Find books by age",
    byGenre: "Browse by genre",
    audioTitle: "Stories you can hear",
    audioSub: "Professional narrators, music interludes and free 3-minute previews.",
    newsletter: "Join our reading circle",
    newsletterSub: "One email a month with new arrivals and events. No spam.",
    email: "Your email",
    subscribe: "Subscribe",
    subscribed: "Thanks! You're on the list.",
  },
  books: {
    title: "Books", sub: "The full catalog of printed and digital books.", audioTitle: "Audiobooks", audioSub: "Listen anywhere — narrated stories for every age.",
    search: "Search by title, author or code…", genre: "Genre", age: "Age", language: "Language", type: "Format", all: "All",
    newest: "Newest", popular: "Popular", results: "results", grid: "Grid view", list: "List view",
    emptyTitle: "No books found", emptyText: "Try a different search or clear the filters.", clear: "Clear filters",
  },
  genre: { fiction: "Fiction", fantasy: "Fantasy", science: "Science", history: "History", mystery: "Mystery", poetry: "Poetry", adventure: "Adventure", biography: "Biography", essays: "Essays" },
  age: { children: "Children", teen: "Teens", youngAdult: "Young adult", adult: "Adult" },
  lang: { en: "English", fa: "Persian", it: "Italian" },
  type: { all: "All formats", book: "Book", audio: "Audiobook" },
  book: {
    wishlist: "Add to wishlist", wishlisted: "In your wishlist", preview: "Free preview", by: "by", pages: "pages", duration: "Duration", narrator: "Narrated by",
    year: "Published", code: "Code", ratings: "ratings", buy: "Buy", choose: "Choose a format", physical: "Hardcover", digital: "eBook", audio: "Audio",
    addToCart: "Add to cart", added: "Added to cart", borrow: "Borrow for free", borrowed: "Borrowed — due", borrowLimit: "You can borrow up to 5 titles at a time.",
    loginToBorrow: "Sign in to borrow", reviews: "Reviews", noReviews: "No reviews yet — be the first!", writeReview: "Write a review", yourRating: "Your rating",
    reviewPlaceholder: "What did you think?", submit: "Publish review", thanks: "Thanks for your review!", related: "You may also like", notFound: "Book not found", design: "Cover design",
  },
  shop: { title: "Shop", sub: "Take a story home — hardcovers, eBooks and audiobooks.", from: "from", deals: "Under €10", all: "All products" },
  cart: {
    title: "Your cart", empty: "Your cart is empty", emptyText: "Find something wonderful to read.", qty: "Qty", subtotal: "Subtotal", shipping: "Shipping",
    free: "Free", total: "Total", checkout: "Checkout", freeOver: "Free shipping on physical orders over €30", success: "Order placed! A confirmation is on its way.",
  },
  borrowed: {
    title: "My loans", sub: "Books and audiobooks you're currently borrowing.", empty: "Nothing borrowed yet", emptyText: "Borrow up to 5 titles for 21 days, for free.",
    due: "Due", daysLeft: "days left", overdue: "Overdue", return: "Return", renew: "Renew +14 days", returned: "Returned. Thank you!", renewed: "Loan renewed",
  },
  wishlist: { title: "Wishlist", sub: "Titles you've saved for later.", empty: "Your wishlist is empty", emptyText: "Tap the heart on any book to save it here." },
  auth: {
    login: "Sign in", register: "Create account", name: "Full name", email: "Email", password: "Password", noAccount: "New here?", hasAccount: "Already a member?",
    welcome: "Welcome back", join: "Join LibraryHub", sub: "Borrow books, save favourites and track your loans.", invalidEmail: "Enter a valid email", shortPassword: "At least 6 characters",
  },
  profile: { title: "My profile", memberSince: "Member card", loans: "Active loans", wishlist: "Wishlist", orders: "Orders", logout: "Sign out", history: "Order history", noOrders: "No orders yet.", items: "items" },
  about: {
    title: "About LibraryHub",
    p1: "LibraryHub started as a small community library and grew into a multilingual home for readers. Our catalog brings together stories in English, Italian and Persian — from picture books to poetry.",
    p2: "Borrowing is always free. When you fall in love with a book, you can buy your own copy and support our programs for young readers.",
    values: [
      ["Open to everyone", "Free membership and loans, in three languages."],
      ["Curated with care", "Every title is chosen by our librarians."],
      ["Read or listen", "Books, eBooks and narrated audiobooks."],
    ],
  },
  contact: {
    title: "Contact us", sub: "Questions, suggestions or a book you'd like us to add? Write to us.", name: "Name", email: "Email", message: "Message", send: "Send message", sent: "Message sent — we'll reply within 2 days.",
    address: "Address", hours: "Opening hours", hoursText: "Mon–Fri 9:00–19:00 · Sat 10:00–14:00", phone: "Phone",
  },
  notFound: { title: "Page not found", text: "This shelf seems to be empty.", home: "Back home" },
};

export type Dict = typeof en;

const it: Dict = {
  nav: { home: "Home", books: "Libri", audiobooks: "Audiolibri", shop: "Negozio", borrowed: "I miei prestiti", about: "Chi siamo", contact: "Contatti", wishlist: "Preferiti", cart: "Carrello", profile: "Profilo", login: "Accedi" },
  common: { menu: "Menu", language: "Lingua", theme: "Cambia tema", seeAll: "Vedi tutti", back: "Indietro", save: "Salva", cancel: "Annulla", remove: "Rimuovi", required: "Campo obbligatorio" },
  footer: { tagline: "Una biblioteca moderna per lettori e ascoltatori curiosi — prendi in prestito, acquista e scopri storie in tre lingue.", rights: "Tutti i diritti riservati." },
  home: {
    eyebrow: "La biblioteca di quartiere, online",
    title: "Ogni storia, a portata di scaffale.",
    sub: "Scopri i nuovi libri e audiolibri più belli della stagione. Prestito gratuito, anteprime audio o una copia tutta tua.",
    cta: "Esplora il catalogo",
    cta2: "Ascolta gli audiolibri",
    stats: { titles: "titoli", languages: "lingue", readers: "lettori" },
    featured: "In evidenza",
    featuredSub: "Scelti a mano dai nostri bibliotecari questo mese",
    newArrivals: "Nuovi arrivi",
    popular: "I più amati",
    byAge: "Libri per età",
    byGenre: "Sfoglia per genere",
    audioTitle: "Storie da ascoltare",
    audioSub: "Narratori professionisti, intermezzi musicali e anteprime gratuite di 3 minuti.",
    newsletter: "Entra nel circolo di lettura",
    newsletterSub: "Una email al mese con novità ed eventi. Niente spam.",
    email: "La tua email",
    subscribe: "Iscriviti",
    subscribed: "Grazie! Sei nella lista.",
  },
  books: {
    title: "Libri", sub: "Il catalogo completo di libri cartacei e digitali.", audioTitle: "Audiolibri", audioSub: "Ascolta ovunque — storie narrate per tutte le età.",
    search: "Cerca per titolo, autore o codice…", genre: "Genere", age: "Età", language: "Lingua", type: "Formato", all: "Tutti",
    newest: "Più recenti", popular: "Popolari", results: "risultati", grid: "Griglia", list: "Elenco",
    emptyTitle: "Nessun libro trovato", emptyText: "Prova un'altra ricerca o azzera i filtri.", clear: "Azzera filtri",
  },
  genre: { fiction: "Narrativa", fantasy: "Fantasy", science: "Scienza", history: "Storia", mystery: "Giallo", poetry: "Poesia", adventure: "Avventura", biography: "Biografia", essays: "Saggi" },
  age: { children: "Bambini", teen: "Ragazzi", youngAdult: "Young adult", adult: "Adulti" },
  lang: { en: "Inglese", fa: "Persiano", it: "Italiano" },
  type: { all: "Tutti i formati", book: "Libro", audio: "Audiolibro" },
  book: {
    wishlist: "Aggiungi ai preferiti", wishlisted: "Nei tuoi preferiti", preview: "Anteprima gratuita", by: "di", pages: "pagine", duration: "Durata", narrator: "Letto da",
    year: "Pubblicato", code: "Codice", ratings: "valutazioni", buy: "Acquista", choose: "Scegli un formato", physical: "Copertina rigida", digital: "eBook", audio: "Audio",
    addToCart: "Aggiungi al carrello", added: "Aggiunto al carrello", borrow: "Prendi in prestito", borrowed: "In prestito — scade il", borrowLimit: "Puoi avere al massimo 5 titoli in prestito.",
    loginToBorrow: "Accedi per il prestito", reviews: "Recensioni", noReviews: "Ancora nessuna recensione — scrivi la prima!", writeReview: "Scrivi una recensione", yourRating: "Il tuo voto",
    reviewPlaceholder: "Cosa ne pensi?", submit: "Pubblica", thanks: "Grazie per la recensione!", related: "Potrebbe piacerti anche", notFound: "Libro non trovato", design: "Copertina di",
  },
  shop: { title: "Negozio", sub: "Porta a casa una storia — copertine rigide, eBook e audiolibri.", from: "da", deals: "Sotto i 10 €", all: "Tutti i prodotti" },
  cart: {
    title: "Il tuo carrello", empty: "Il carrello è vuoto", emptyText: "Trova qualcosa di meraviglioso da leggere.", qty: "Q.tà", subtotal: "Subtotale", shipping: "Spedizione",
    free: "Gratis", total: "Totale", checkout: "Procedi all'ordine", freeOver: "Spedizione gratuita sopra 30 € per i libri fisici", success: "Ordine effettuato! Riceverai una conferma.",
  },
  borrowed: {
    title: "I miei prestiti", sub: "Libri e audiolibri che hai in prestito.", empty: "Nessun prestito", emptyText: "Prendi in prestito fino a 5 titoli per 21 giorni, gratis.",
    due: "Scadenza", daysLeft: "giorni rimasti", overdue: "Scaduto", return: "Restituisci", renew: "Rinnova +14 giorni", returned: "Restituito. Grazie!", renewed: "Prestito rinnovato",
  },
  wishlist: { title: "Preferiti", sub: "I titoli che hai salvato per dopo.", empty: "Nessun preferito", emptyText: "Tocca il cuore su un libro per salvarlo qui." },
  auth: {
    login: "Accedi", register: "Crea account", name: "Nome e cognome", email: "Email", password: "Password", noAccount: "Nuovo utente?", hasAccount: "Hai già un account?",
    welcome: "Bentornato", join: "Iscriviti a LibraryHub", sub: "Prendi libri in prestito, salva i preferiti e controlla le scadenze.", invalidEmail: "Inserisci un'email valida", shortPassword: "Almeno 6 caratteri",
  },
  profile: { title: "Il mio profilo", memberSince: "Tessera", loans: "Prestiti attivi", wishlist: "Preferiti", orders: "Ordini", logout: "Esci", history: "Storico ordini", noOrders: "Nessun ordine.", items: "articoli" },
  about: {
    title: "Chi siamo",
    p1: "LibraryHub è nata come piccola biblioteca di quartiere ed è diventata una casa multilingue per i lettori. Il catalogo riunisce storie in italiano, inglese e persiano — dagli albi illustrati alla poesia.",
    p2: "Il prestito è sempre gratuito. Quando ti innamori di un libro, puoi acquistarne una copia e sostenere i nostri progetti per i giovani lettori.",
    values: [
      ["Aperta a tutti", "Iscrizione e prestiti gratuiti, in tre lingue."],
      ["Scelta con cura", "Ogni titolo è selezionato dai bibliotecari."],
      ["Leggi o ascolta", "Libri, eBook e audiolibri narrati."],
    ],
  },
  contact: {
    title: "Contattaci", sub: "Domande, suggerimenti o un libro da aggiungere? Scrivici.", name: "Nome", email: "Email", message: "Messaggio", send: "Invia messaggio", sent: "Messaggio inviato — risponderemo entro 2 giorni.",
    address: "Indirizzo", hours: "Orari", hoursText: "Lun–Ven 9:00–19:00 · Sab 10:00–14:00", phone: "Telefono",
  },
  notFound: { title: "Pagina non trovata", text: "Questo scaffale sembra vuoto.", home: "Torna alla home" },
};

const fa: Dict = {
  nav: { home: "خانه", books: "کتاب‌ها", audiobooks: "کتاب‌های صوتی", shop: "فروشگاه", borrowed: "امانت‌های من", about: "درباره ما", contact: "تماس", wishlist: "علاقه‌مندی‌ها", cart: "سبد خرید", profile: "پروفایل", login: "ورود" },
  common: { menu: "منو", language: "زبان", theme: "تغییر پوسته", seeAll: "مشاهده همه", back: "بازگشت", save: "ذخیره", cancel: "انصراف", remove: "حذف", required: "این فیلد الزامی است" },
  footer: { tagline: "کتابخانه‌ای مدرن برای خوانندگان و شنوندگان کنجکاو — امانت بگیرید، بخرید و داستان‌ها را به سه زبان کشف کنید.", rights: "تمامی حقوق محفوظ است." },
  home: {
    eyebrow: "کتابخانه محله شما، آنلاین",
    title: "هر داستان، یک قفسه فاصله.",
    sub: "زیباترین کتاب‌ها و کتاب‌های صوتی تازه این فصل را کشف کنید. امانت رایگان، پیش‌نمایش صوتی یا خرید نسخه خودتان.",
    cta: "کاوش در کاتالوگ",
    cta2: "گوش دادن به کتاب‌های صوتی",
    stats: { titles: "عنوان", languages: "زبان", readers: "خواننده" },
    featured: "پیشنهادهای ویژه",
    featuredSub: "انتخاب‌شده توسط کتابداران ما در این ماه",
    newArrivals: "تازه‌ها",
    popular: "محبوب‌ترین‌ها",
    byAge: "کتاب بر اساس سن",
    byGenre: "مرور بر اساس ژانر",
    audioTitle: "داستان‌هایی برای شنیدن",
    audioSub: "راویان حرفه‌ای، میان‌پرده‌های موسیقی و پیش‌نمایش رایگان سه‌دقیقه‌ای.",
    newsletter: "به حلقه کتاب‌خوانی بپیوندید",
    newsletterSub: "ماهی یک ایمیل با تازه‌ها و رویدادها. بدون هرزنامه.",
    email: "ایمیل شما",
    subscribe: "عضویت",
    subscribed: "ممنون! عضو فهرست شدید.",
  },
  books: {
    title: "کتاب‌ها", sub: "کاتالوگ کامل کتاب‌های چاپی و دیجیتال.", audioTitle: "کتاب‌های صوتی", audioSub: "هر جا گوش دهید — داستان‌های روایت‌شده برای همه سنین.",
    search: "جستجو بر اساس عنوان، نویسنده یا کد…", genre: "ژانر", age: "سن", language: "زبان", type: "قالب", all: "همه",
    newest: "جدیدترین", popular: "محبوب", results: "نتیجه", grid: "نمای شبکه‌ای", list: "نمای فهرستی",
    emptyTitle: "کتابی پیدا نشد", emptyText: "جستجوی دیگری امتحان کنید یا فیلترها را پاک کنید.", clear: "پاک کردن فیلترها",
  },
  genre: { fiction: "داستان", fantasy: "فانتزی", science: "علمی", history: "تاریخ", mystery: "معمایی", poetry: "شعر", adventure: "ماجراجویی", biography: "زندگی‌نامه", essays: "جستار" },
  age: { children: "کودکان", teen: "نوجوانان", youngAdult: "جوانان", adult: "بزرگسالان" },
  lang: { en: "انگلیسی", fa: "فارسی", it: "ایتالیایی" },
  type: { all: "همه قالب‌ها", book: "کتاب", audio: "کتاب صوتی" },
  book: {
    wishlist: "افزودن به علاقه‌مندی‌ها", wishlisted: "در علاقه‌مندی‌ها", preview: "پیش‌نمایش رایگان", by: "اثر", pages: "صفحه", duration: "مدت", narrator: "راوی",
    year: "سال انتشار", code: "کد", ratings: "امتیاز", buy: "خرید", choose: "یک قالب انتخاب کنید", physical: "جلد سخت", digital: "کتاب الکترونیکی", audio: "صوتی",
    addToCart: "افزودن به سبد", added: "به سبد اضافه شد", borrow: "امانت رایگان", borrowed: "امانت گرفته شده — سررسید", borrowLimit: "حداکثر ۵ عنوان را می‌توانید هم‌زمان امانت بگیرید.",
    loginToBorrow: "برای امانت وارد شوید", reviews: "نظرات", noReviews: "هنوز نظری نیست — اولین نفر باشید!", writeReview: "نوشتن نظر", yourRating: "امتیاز شما",
    reviewPlaceholder: "نظرتان چیست؟", submit: "انتشار نظر", thanks: "از نظر شما سپاسگزاریم!", related: "شاید این‌ها را هم بپسندید", notFound: "کتاب پیدا نشد", design: "طراح جلد",
  },
  shop: { title: "فروشگاه", sub: "یک داستان را به خانه ببرید — جلد سخت، کتاب الکترونیکی و صوتی.", from: "از", deals: "زیر ۱۰ یورو", all: "همه محصولات" },
  cart: {
    title: "سبد خرید شما", empty: "سبد خرید خالی است", emptyText: "چیزی شگفت‌انگیز برای خواندن پیدا کنید.", qty: "تعداد", subtotal: "جمع جزء", shipping: "ارسال",
    free: "رایگان", total: "مجموع", checkout: "تکمیل خرید", freeOver: "ارسال رایگان برای سفارش‌های چاپی بالای ۳۰ یورو", success: "سفارش ثبت شد! تأییدیه برای شما ارسال می‌شود.",
  },
  borrowed: {
    title: "امانت‌های من", sub: "کتاب‌ها و کتاب‌های صوتی که در امانت دارید.", empty: "هنوز امانتی ندارید", emptyText: "تا ۵ عنوان را به مدت ۲۱ روز رایگان امانت بگیرید.",
    due: "سررسید", daysLeft: "روز مانده", overdue: "دیرکرد", return: "بازگرداندن", renew: "تمدید ۱۴ روزه", returned: "بازگردانده شد. ممنون!", renewed: "امانت تمدید شد",
  },
  wishlist: { title: "علاقه‌مندی‌ها", sub: "عنوان‌هایی که برای بعد ذخیره کرده‌اید.", empty: "فهرست علاقه‌مندی خالی است", emptyText: "روی قلب هر کتاب بزنید تا اینجا ذخیره شود." },
  auth: {
    login: "ورود", register: "ساخت حساب", name: "نام کامل", email: "ایمیل", password: "رمز عبور", noAccount: "تازه‌وارد هستید؟", hasAccount: "عضو هستید؟",
    welcome: "خوش برگشتید", join: "عضویت در LibraryHub", sub: "کتاب امانت بگیرید، علاقه‌مندی‌ها را ذخیره کنید و امانت‌ها را پیگیری کنید.", invalidEmail: "یک ایمیل معتبر وارد کنید", shortPassword: "حداقل ۶ کاراکتر",
  },
  profile: { title: "پروفایل من", memberSince: "کارت عضویت", loans: "امانت‌های فعال", wishlist: "علاقه‌مندی‌ها", orders: "سفارش‌ها", logout: "خروج", history: "تاریخچه سفارش", noOrders: "هنوز سفارشی ندارید.", items: "قلم" },
  about: {
    title: "درباره LibraryHub",
    p1: "LibraryHub به‌عنوان یک کتابخانه کوچک محلی آغاز شد و به خانه‌ای چندزبانه برای خوانندگان تبدیل شد. کاتالوگ ما داستان‌هایی به فارسی، انگلیسی و ایتالیایی را گرد هم می‌آورد — از کتاب‌های تصویری تا شعر.",
    p2: "امانت همیشه رایگان است. وقتی عاشق کتابی شدید، می‌توانید نسخه خودتان را بخرید و از برنامه‌های ما برای خوانندگان جوان حمایت کنید.",
    values: [
      ["برای همه", "عضویت و امانت رایگان، به سه زبان."],
      ["با دقت گزینش‌شده", "هر عنوان توسط کتابداران ما انتخاب می‌شود."],
      ["بخوانید یا بشنوید", "کتاب، کتاب الکترونیکی و کتاب صوتی."],
    ],
  },
  contact: {
    title: "تماس با ما", sub: "پرسش، پیشنهاد یا کتابی که دوست دارید اضافه کنیم؟ برای ما بنویسید.", name: "نام", email: "ایمیل", message: "پیام", send: "ارسال پیام", sent: "پیام ارسال شد — ظرف ۲ روز پاسخ می‌دهیم.",
    address: "نشانی", hours: "ساعات کاری", hoursText: "دوشنبه تا جمعه ۹ تا ۱۹ · شنبه ۱۰ تا ۱۴", phone: "تلفن",
  },
  notFound: { title: "صفحه پیدا نشد", text: "به نظر می‌رسد این قفسه خالی است.", home: "بازگشت به خانه" },
};

const DICTS: Record<Locale, Dict> = { en, it, fa };

const Ctx = createContext<{ t: Dict; locale: Locale; setLocale: (l: Locale) => void; dir: "ltr" | "rtl" }>({ t: en, locale: "en", setLocale: () => {}, dir: "ltr" });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const s = localStorage.getItem("lh-locale") as Locale | null;
      if (s && s in DICTS) return s;
    } catch {
      /* ignore */
    }
    const nav = typeof navigator !== "undefined" ? navigator.language.slice(0, 2) : "en";
    return (nav in DICTS ? nav : "en") as Locale;
  });
  const dir = locale === "fa" ? "rtl" : "ltr";
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem("lh-locale", locale);
    } catch {
      /* ignore */
    }
  }, [locale, dir]);
  return <Ctx.Provider value={{ t: DICTS[locale], locale, setLocale, dir }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

/** Locale-aware date formatting */
export const fmtDate = (iso: string, locale: Locale) =>
  new Date(iso).toLocaleDateString(locale === "fa" ? "fa-IR" : locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
