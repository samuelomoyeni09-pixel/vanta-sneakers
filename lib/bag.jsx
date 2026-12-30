"use client";

// Shopping bag: kept in the browser (localStorage) and sent to the shop as a WhatsApp message.
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { shoeTypes } from "@/lib/shoes";

export const SIZES = [39, 40, 41, 42, 43, 44, 45];
const WHATSAPP = "2348054965524";
const KEY = "vanta-bag";
const MAX = 9;

const productById = Object.fromEntries(shoeTypes.flatMap((t) => t.products).map((p) => [p.id, p]));

// Whatever is in storage may be old or edited, so keep only lines we still sell.
const read = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return (Array.isArray(saved) ? saved : [])
      .filter((l) => productById[l?.id] && SIZES.includes(l.size) && Number.isInteger(l.qty) && l.qty > 0)
      .map(({ id, size, qty }) => ({ id, size, qty: Math.min(MAX, qty) }));
  } catch {
    return [];
  }
};

const BagContext = createContext(null);

export function BagProvider({ children }) {
  const [saved, setSaved] = useState(null); // null until storage has been read
  const [open, setOpen] = useState(false);

  useEffect(() => setSaved(read()), []);
  useEffect(() => {
    if (!saved) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {
      // Storage blocked: the bag still works until the page is closed.
    }
  }, [saved]);

  const value = useMemo(() => {
    const lines = (saved ?? []).map((l) => ({ ...l, product: productById[l.id] }));
    const total = lines.reduce((sum, l) => sum + l.qty * l.product.price, 0);
    const change = (id, size, by) =>
      setSaved((old) => {
        const now = old ?? [];
        const same = (l) => l.id === id && l.size === size;
        if (!now.some(same)) return by > 0 ? [...now, { id, size, qty: by }] : now;
        return now
          .map((l) => (same(l) ? { ...l, qty: Math.min(MAX, l.qty + by) } : l))
          .filter((l) => l.qty > 0);
      });
    const text = [
      "Hello VANTA, I'd like to order:",
      ...lines.map((l) => `${l.qty} x ${l.product.name}, EU ${l.size} ($${l.qty * l.product.price})`),
      `Total: $${total}`,
    ].join("\n");
    return {
      lines,
      total,
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      change,
      open,
      setOpen,
      orderLink: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
    };
  }, [saved, open]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}
