"use client";

// Tiny shared store so the product grid can re-skin the 3D sneaker in the hero.
// One piece of state — the active product id — provided at the top of the page.
import { createContext, useContext, useState } from "react";
import { products, productById } from "@/lib/products";

const ColorwayContext = createContext(null);

export function ColorwayProvider({ children }) {
  const [activeId, setActiveId] = useState(products[0].id);
  const activeProduct = productById[activeId];
  return (
    <ColorwayContext.Provider value={{ activeId, setActiveId, activeProduct }}>
      {children}
    </ColorwayContext.Provider>
  );
}

export function useColorway() {
  const ctx = useContext(ColorwayContext);
  if (!ctx) throw new Error("useColorway must be used inside <ColorwayProvider>");
  return ctx;
}
