"use client";

// Shared store: which shoe TYPE (silhouette) and which PRODUCT (colorway) is
// active. The hero viewer and product grid both read from this.
import { createContext, useContext, useMemo, useState } from "react";
import { shoeTypes, shoeTypeById } from "@/lib/shoes";

const ShoeContext = createContext(null);

export function ColorwayProvider({ children }) {
  const [typeId, setTypeId] = useState(shoeTypes[0].id);
  const [productId, setProductId] = useState(shoeTypes[0].products[0].id);

  const value = useMemo(() => {
    const activeType = shoeTypeById[typeId];
    const activeProduct =
      activeType.products.find((p) => p.id === productId) ?? activeType.products[0];
    return {
      shoeTypes,
      activeType,
      activeProduct,
      typeId,
      productId,
      // switching type resets to that type's first colorway
      selectType: (id) => {
        setTypeId(id);
        setProductId(shoeTypeById[id].products[0].id);
      },
      selectProduct: setProductId,
    };
  }, [typeId, productId]);

  return <ShoeContext.Provider value={value}>{children}</ShoeContext.Provider>;
}

export function useColorway() {
  const ctx = useContext(ShoeContext);
  if (!ctx) throw new Error("useColorway must be used inside <ColorwayProvider>");
  return ctx;
}
