import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getBook, type Review } from "@/data/books";
import { load, save } from "./utils";

export type Format = "physical" | "digital" | "audio";
export interface CartItem { id: string; format: Format; qty: number }
export interface Loan { id: string; borrowedAt: string; dueAt: string }
export interface Order { id: string; date: string; total: number; items: CartItem[] }
export interface User { name: string; email: string; card: string }

interface State {
  cart: CartItem[];
  wishlist: string[];
  user: User | null;
  loans: Loan[];
  orders: Order[];
  reviews: Record<string, Review[]>;
}

export const MAX_LOANS = 5;
const LOAN_DAYS = 21;
const day = 86_400_000;
const iso = (d: Date) => d.toISOString().slice(0, 10);

const initial: State = { cart: [], wishlist: [], user: null, loans: [], orders: [], reviews: {} };

interface Store extends State {
  addToCart: (id: string, format: Format) => void;
  setQty: (id: string, format: Format, qty: number) => void;
  removeFromCart: (id: string, format: Format) => void;
  checkout: () => Order | null;
  toggleWishlist: (id: string) => void;
  login: (name: string, email: string) => void;
  logout: () => void;
  borrow: (id: string) => boolean;
  returnLoan: (id: string) => void;
  renewLoan: (id: string) => void;
  addReview: (id: string, review: Review) => void;
}

const Ctx = createContext<Store | null>(null);

export const priceOf = (c: CartItem) => getBook(c.id)?.prices[c.format] ?? 0;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(() => ({ ...initial, ...load<Partial<State>>("lh-store", {}) }));
  useEffect(() => {
    save("lh-store", s);
  }, [s]);

  const store: Store = {
    ...s,
    addToCart: (id, format) =>
      setS((p) => {
        const ex = p.cart.find((c) => c.id === id && c.format === format);
        return {
          ...p,
          cart: ex ? p.cart.map((c) => (c === ex ? { ...c, qty: c.qty + 1 } : c)) : [...p.cart, { id, format, qty: 1 }],
        };
      }),
    setQty: (id, format, qty) =>
      setS((p) => ({ ...p, cart: p.cart.map((c) => (c.id === id && c.format === format ? { ...c, qty: Math.max(1, Math.min(9, qty)) } : c)) })),
    removeFromCart: (id, format) => setS((p) => ({ ...p, cart: p.cart.filter((c) => !(c.id === id && c.format === format)) })),
    checkout: () => {
      if (!s.cart.length) return null;
      const total = s.cart.reduce((n, c) => n + priceOf(c) * c.qty, 0) + shippingFor(s.cart);
      const order: Order = { id: `ORD-${Date.now().toString().slice(-6)}`, date: iso(new Date()), total, items: s.cart };
      setS((p) => ({ ...p, cart: [], orders: [order, ...p.orders] }));
      return order;
    },
    toggleWishlist: (id) =>
      setS((p) => ({ ...p, wishlist: p.wishlist.includes(id) ? p.wishlist.filter((x) => x !== id) : [...p.wishlist, id] })),
    login: (name, email) =>
      setS((p) => ({ ...p, user: { name, email, card: `LH-${Math.floor(100000 + Math.random() * 900000)}` } })),
    logout: () => setS((p) => ({ ...p, user: null })),
    borrow: (id) => {
      if (s.loans.length >= MAX_LOANS || s.loans.some((l) => l.id === id)) return false;
      const now = new Date();
      setS((p) => ({ ...p, loans: [...p.loans, { id, borrowedAt: iso(now), dueAt: iso(new Date(now.getTime() + LOAN_DAYS * day)) }] }));
      return true;
    },
    returnLoan: (id) => setS((p) => ({ ...p, loans: p.loans.filter((l) => l.id !== id) })),
    renewLoan: (id) =>
      setS((p) => ({ ...p, loans: p.loans.map((l) => (l.id === id ? { ...l, dueAt: iso(new Date(new Date(l.dueAt).getTime() + 14 * day)) } : l)) })),
    addReview: (id, review) => setS((p) => ({ ...p, reviews: { ...p.reviews, [id]: [review, ...(p.reviews[id] ?? [])] } })),
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function shippingFor(cart: CartItem[]) {
  const physical = cart.filter((c) => c.format === "physical");
  if (!physical.length) return 0;
  const sub = physical.reduce((n, c) => n + priceOf(c) * c.qty, 0);
  return sub >= 30 ? 0 : 4.9;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
