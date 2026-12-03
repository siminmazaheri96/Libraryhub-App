// Catalog of real books with their real covers (src/assets/covers/<id>.jpg).
// Books without a bundled cover fall back to Open Library, then to a generated cover (see src/lib/covers.ts).
// Prices, ratings and loan data are LibraryHub's own sample values.
export type Genre = "fiction" | "fantasy" | "science" | "history" | "mystery" | "poetry" | "adventure" | "biography" | "essays";
export type AgeGroup = "children" | "teen" | "youngAdult" | "adult";
export type BookLang = "en" | "fa" | "it";
export type BookType = "book" | "audio";

export interface Review {
  user: string;
  rating: number;
  text: string;
  date: string;
}

export interface Book {
  id: string;
  title: string;
  /** Title in its original script, when different (e.g. Persian) */
  originalTitle?: string;
  author: string;
  genre: Genre;
  age: AgeGroup;
  language: BookLang;
  type: BookType;
  /** Year of first publication (omitted when not confirmed) */
  year?: number;
  addedAt: string;
  rating: number;
  ratingsCount: number;
  pages?: number;
  duration?: string;
  narrator?: string;
  description: string;
  prices: { physical?: number; digital?: number; audio?: number };
  hue: number;
  featured?: boolean;
  reviews: Review[];
  /** Search terms for Open Library covers, when the title alone is ambiguous */
  coverQuery?: { title: string; author: string };
  /** Exact Open Library cover by ISBN (tried first) */
  isbn?: string;
  /** Bundled cover image (src/assets/covers/<id>.jpg) */
  cover?: string;
  /** Cover designer credit */
  designer?: string;
}

const r = (user: string, rating: number, text: string, date: string): Review => ({ user, rating, text, date });
const STUDIO = "LibraryHub Studio";

const COVERS = import.meta.glob<string>("../assets/covers/*.jpg", { eager: true, import: "default" });
const cov = (id: string) => COVERS[`../assets/covers/${id}.jpg`];

type Raw = Omit<Book, "cover" | "reviews" | "language"> & { reviews?: Review[]; language?: BookLang };

const RAW: Raw[] = [
  { id: "LH-2001", title: "Art Cure", author: "Daisy Fancourt", designer: "Luke Bird", genre: "science", age: "adult", type: "audio", addedAt: "2026-11-28", rating: 4.7, ratingsCount: 860, duration: "9h 20m", narrator: STUDIO, featured: true, description: "The Science of How the Arts Transform Our Health. Drawing on her research as an epidemiologist at University College London, Daisy Fancourt shows how music, dance, reading and other arts affect our bodies and minds. Published by Cornerstone Press.", prices: { physical: 20, digital: 9.99, audio: 14.99 }, hue: 30, reviews: [r("Sara", 5, "Made me book a choir rehearsal the next day.", "2026-11-30")] },
  { id: "LH-2002", title: "Attention Seeking Behaviour", author: "Aea Varfis-van Warmelo", designer: "Luke Bird", genre: "fiction", age: "adult", type: "book", addedAt: "2026-11-02", rating: 4.3, ratingsCount: 240, description: "A striking new book from Aea Varfis-van Warmelo, whose bold red-on-blush typographic cover by Luke Bird was one of the most talked-about designs of the year.", prices: { physical: 16.99, digital: 8.99 }, hue: 15 },
  { id: "LH-2003", title: "Banjara", author: "Shana Chandra", designer: "Kishan Rajani", genre: "fiction", age: "adult", type: "book", addedAt: "2026-10-21", rating: 4.5, ratingsCount: 410, featured: true, description: "Shana Chandra’s Banjara, praised as “beautiful and complex” by Nalini Singh — with hennaed hands against red desert dunes on its cover.", prices: { physical: 18.99, digital: 7.99 }, hue: 20 },
  { id: "LH-2004", title: "Black Bag", author: "Luke Kennard", designer: "Jonathan Pelham", genre: "fiction", age: "adult", type: "book", addedAt: "2026-10-30", rating: 4.4, ratingsCount: 330, description: "The new book from poet and novelist Luke Kennard, called “a masterpiece… wildly original and funny” by Joe Dunthorne.", prices: { physical: 16.99, digital: 8.99 }, hue: 330 },
  { id: "LH-2005", title: "American Spirits", author: "Anna Dorn", designer: "Math Monahan", genre: "fiction", age: "adult", type: "audio", addedAt: "2026-11-25", rating: 4.2, ratingsCount: 290, duration: "7h 45m", narrator: STUDIO, featured: true, description: "A novel by Anna Dorn, author of Perfume & Pain.", prices: { physical: 26, digital: 12.99, audio: 15.99 }, hue: 270 },
  { id: "LH-2006", title: "AQ", author: "Liz Tran", designer: "Adriana Tonello / Rodrigo Corral Studio", genre: "science", age: "adult", type: "audio", addedAt: "2026-09-15", rating: 4.3, ratingsCount: 520, duration: "6h 30m", narrator: STUDIO, description: "A New Kind of Intelligence for a World That’s Always Changing. Liz Tran explores AQ — the adaptability quotient — and how we can learn to thrive amid constant change.", prices: { physical: 28, digital: 13.99, audio: 16.99 }, hue: 330 },
  { id: "LH-2007", title: "Abundance", author: "Hafeez Lakhani", designer: "Nicole Caputo", genre: "fiction", age: "adult", type: "book", addedAt: "2026-11-18", rating: 4.4, ratingsCount: 380, featured: true, description: "A novel by Hafeez Lakhani, behind one of the year’s most mouth-watering covers: a tower of sugar-dusted, jam-filled doughnuts.", prices: { physical: 27, digital: 12.99 }, hue: 25 },
  { id: "LH-2008", title: "Cursed Daughters", author: "Oyinkan Braithwaite", designer: "Anna Morrison", genre: "fiction", age: "adult", type: "audio", addedAt: "2026-11-10", rating: 4.6, ratingsCount: 1240, duration: "10h 05m", narrator: STUDIO, featured: true, description: "Shortlisted for the Nero Prize for Fiction. The new novel from Oyinkan Braithwaite, author of My Sister, the Serial Killer — “a page-turner” (Sunday Times), “captivating” (Stylist), “brilliant” (Vogue).", prices: { physical: 18.99, digital: 9.99, audio: 17.99 }, hue: 190, reviews: [r("Darya", 5, "Couldn't put it down.", "2026-11-14")] },
  { id: "LH-2009", title: "Favorita", author: "Michelle Steinbeck", designer: "Henry Petrides", genre: "fiction", age: "adult", type: "book", addedAt: "2026-10-04", rating: 4.3, ratingsCount: 270, description: "Michelle Steinbeck’s novel, translated into English by Jen Calleja and published by Faber.", prices: { physical: 16.99, digital: 8.99 }, hue: 350 },
  { id: "LH-2010", title: "Dog Days", author: "Emily LaBarge", designer: "Jared Bartman", genre: "essays", age: "adult", type: "book", addedAt: "2026-09-26", rating: 4.5, ratingsCount: 310, description: "Essays by Emily LaBarge, hailed as “uncompromising and totally original” by Olivia Laing.", prices: { physical: 25, digital: 11.99 }, hue: 300 },
  { id: "LH-2011", title: "The Fifth Year", author: "Marlen Haushofer", designer: "Matt Dorfman", genre: "fiction", age: "adult", type: "book", addedAt: "2026-10-12", rating: 4.6, ratingsCount: 450, featured: true, description: "A novella by the Austrian writer Marlen Haushofer, author of the cult classic The Wall, in a new English edition.", prices: { physical: 17, digital: 8.99 }, hue: 25 },
  { id: "LH-2012", title: "Flamboyance", author: "Jack Parlett", designer: "Kishan Rajani", genre: "essays", age: "adult", type: "book", addedAt: "2026-11-06", rating: 4.4, ratingsCount: 260, description: "The Art of Burning Brightly. Jack Parlett, author of Fire Island: A Queer History, celebrates the history and power of flamboyance.", prices: { physical: 22, digital: 10.99 }, hue: 200 },
  { id: "LH-2013", title: "Good Grief, Pass the Bread, Mom Is Dead", author: "Angela Nissel", designer: "Luísa Dias", genre: "biography", age: "adult", type: "audio", addedAt: "2026-11-21", rating: 4.7, ratingsCount: 580, duration: "6h 50m", narrator: STUDIO, featured: true, description: "A memoir by Angela Nissel about the death of her mother and the grief that followed.", prices: { physical: 28, digital: 13.99, audio: 15.99 }, hue: 200 },
  { id: "LH-2014", title: "Hello, Limerence", author: "Momo Yamaguchi", designer: "Sophie Harris (illustration & animation: Manon Louart)", genre: "fiction", age: "adult", type: "book", addedAt: "2026-10-18", rating: 4.2, ratingsCount: 230, description: "Momo Yamaguchi’s Hello, Limerence, published by Faber. Its liquid-chrome cover by Sophie Harris was also brought to life as an animation by Manon Louart.", prices: { physical: 14.99, digital: 7.99 }, hue: 320 },
  { id: "LH-2015", title: "Immersions", author: "Kyle McCarthy", designer: "Beth Steidle", genre: "fiction", age: "adult", type: "book", addedAt: "2026-09-08", rating: 4.1, ratingsCount: 180, description: "A novel by Kyle McCarthy, with a dancer in flowing white on its hand-lettered cover.", prices: { physical: 27, digital: 13.99 }, hue: 100 },
  { id: "LH-2016", title: "Like This, But Funnier", author: "Hallie Cantor", designer: "Rachel Wiley", genre: "fiction", age: "adult", type: "book", addedAt: "2026-11-14", rating: 4.5, ratingsCount: 470, featured: true, description: "A novel by comedy writer Hallie Cantor. “One of the funniest, most original voices I’ve ever encountered” — Amy Schumer.", prices: { physical: 27, digital: 12.99 }, hue: 75 },
  { id: "LH-2017", title: "Sail Away Land", author: "Ben Pester", designer: "Jack Smyth", genre: "fiction", age: "adult", type: "book", addedAt: "2026-10-27", rating: 4.2, ratingsCount: 200, description: "The new book from Ben Pester, author of The Expansion Project.", prices: { physical: 16.99, digital: 8.99 }, hue: 220 },
  { id: "LH-2018", title: "See You on the Other Side", author: "Jay McInerney", designer: "Chip Kidd", genre: "fiction", age: "adult", type: "audio", addedAt: "2026-11-01", rating: 4.3, ratingsCount: 640, duration: "11h 10m", narrator: STUDIO, description: "A novel by Jay McInerney, bestselling author of Bright Lights, Big City, with a mirrored New York skyline on its cover by Chip Kidd.", prices: { physical: 29, digital: 14.99, audio: 18.99 }, hue: 230 },
  { id: "LH-2019", title: "Seven", author: "Joanna Kavenna", designer: "Robbie Porter", genre: "fiction", age: "adult", type: "book", addedAt: "2026-09-20", rating: 4.2, ratingsCount: 210, description: "Seven (Or, How to Play a Game Without Rules) — the new book from Joanna Kavenna, published by Faber.", prices: { physical: 16.99, digital: 8.99 }, hue: 165 },
  { id: "LH-2020", title: "Sydney Journals", author: "Antigone Kefala", designer: "Sarah Schulte", genre: "biography", age: "adult", type: "book", addedAt: "2026-08-30", rating: 4.6, ratingsCount: 190, description: "The journals of Antigone Kefala, the Greek-Australian poet and prose writer, recording her life and work in Sydney.", prices: { physical: 24, digital: 11.99 }, hue: 200 },
];

export const BOOKS: Book[] = RAW.map((b) => ({ language: "en", ...b, reviews: b.reviews ?? [], cover: cov(b.id) }));

export const GENRES: Genre[] = ["fiction", "essays", "science", "biography"];
export const AGES: AgeGroup[] = ["children", "teen", "youngAdult", "adult"];
export const LANGS: BookLang[] = ["en", "fa", "it"];

export const getBook = (id: string) => BOOKS.find((b) => b.id === id);
export const relatedBooks = (b: Book) =>
  BOOKS.filter((x) => x.id !== b.id && (x.genre === b.genre || x.age === b.age)).slice(0, 4);
export const minPrice = (b: Book) => Math.min(...Object.values(b.prices).filter((v): v is number => v != null));
/** Display year; negative/ancient years are not used in this catalog */
export const fmtYear = (y: number) => String(y);
