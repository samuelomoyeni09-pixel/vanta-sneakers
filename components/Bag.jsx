"use client";

import { useEffect, useRef } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useBag } from "@/lib/bag";

const step = "flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground";

// Slide-in bag. A native <dialog> gives us Esc to close, focus handling and a backdrop.
export default function Bag() {
  const { lines, total, change, open, setOpen, orderLink } = useBag();
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      id="bag"
      aria-labelledby="bag-title"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === ref.current && setOpen(false)}
      className="bag"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 id="bag-title" className="text-xl font-bold">Your bag</h2>
          <button onClick={() => setOpen(false)} aria-label="Close bag" className={step}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <p className="p-6 text-muted-foreground">Nothing here yet. Pick a shoe and a size to start.</p>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={`${l.id}-${l.size}`} className="flex gap-4 py-5">
                  <img
                    src={`/thumbs/${l.id}.webp`}
                    alt=""
                    width="112"
                    height="88"
                    className="h-[88px] w-28 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3">
                      <p className="font-semibold">{l.product.name}</p>
                      <p className="font-bold text-volt">${l.qty * l.product.price}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Size EU {l.size}</p>
                    <div className="mt-1 -ml-3 flex items-center">
                      <button
                        className={step}
                        onClick={() => change(l.id, l.size, -1)}
                        aria-label={l.qty > 1 ? `One less ${l.product.name}` : `Remove ${l.product.name}`}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center tabular-nums">{l.qty}</span>
                      <button
                        className={step}
                        data-more
                        onClick={() => change(l.id, l.size, 1)}
                        aria-label={`One more ${l.product.name}`}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border p-6">
              <div className="mb-4 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="tabular-nums">${total}</span>
              </div>
              <a
                href={orderLink}
                target="_blank"
                rel="noopener noreferrer"
                data-send
                className="flex h-12 items-center justify-center rounded-lg bg-volt font-semibold text-black transition-opacity hover:opacity-90"
              >
                Order on WhatsApp
              </a>
              <p className="mt-3 text-center text-sm text-muted-foreground">
                We confirm delivery and payment in the chat.
              </p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
