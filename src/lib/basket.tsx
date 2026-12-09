"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export interface BasketLine {
  slug: string;
  qty: number;
}

interface BasketContextValue {
  lines: BasketLine[];
  count: number;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
}

const BasketContext = createContext<BasketContextValue | null>(null);
const STORAGE_KEY = "bee-manx-basket";
const EVENT = "bee-manx-basket-change";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const getSnapshot = () => localStorage.getItem(STORAGE_KEY) ?? "[]";
const getServerSnapshot = () => "[]";

function persist(lines: BasketLine[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(EVENT));
}

export function BasketProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const lines = useMemo<BasketLine[]>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }, [raw]);

  const update = useCallback(
    (fn: (ls: BasketLine[]) => BasketLine[]) => persist(fn(lines)),
    [lines]
  );

  const value = useMemo<BasketContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      add: (slug) =>
        update((ls) => {
          const found = ls.find((l) => l.slug === slug);
          return found
            ? ls.map((l) => (l.slug === slug ? { ...l, qty: l.qty + 1 } : l))
            : [...ls, { slug, qty: 1 }];
        }),
      remove: (slug) => update((ls) => ls.filter((l) => l.slug !== slug)),
      setQty: (slug, qty) =>
        update((ls) =>
          qty <= 0
            ? ls.filter((l) => l.slug !== slug)
            : ls.map((l) => (l.slug === slug ? { ...l, qty } : l))
        ),
      clear: () => persist([]),
    }),
    [lines, update]
  );

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket() {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error("useBasket must be used inside <BasketProvider>");
  return ctx;
}
