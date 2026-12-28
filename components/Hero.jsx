"use client";

import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useColorway } from "@/lib/store";

// WebGL must load in the browser only, so disable SSR for the 3D scene.
const Sneaker3D = dynamic(() => import("@/components/Sneaker3D"), { ssr: false });

const fadeUp = {
  hidden: { y: 24 },
  show: (i = 0) => ({
    y: 0,
    transition: { delay: 0.12 * i, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Hero() {
  const { shoeTypes, activeType, activeProduct, productId, selectProduct, selectType } =
    useColorway();
  const [ready, setReady] = useState(false);

  return (
    <section
      id="home"
      className="grid min-h-[92vh] items-center gap-10 py-16 md:grid-cols-2"
    >
      {/* Left: copy */}
      <div className="text-center md:text-left">
        <motion.span
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="inline-block rounded-full border border-volt/30 bg-volt/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-volt"
        >
          {activeType.products.length} colorways · 3D
        </motion.span>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl"
        >
          Engineered
          <br />
          for the{" "}
          <span className="bg-gradient-to-br from-volt to-lime-200 bg-clip-text text-transparent">
            Street.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mx-auto mt-6 max-w-md text-lg text-muted-foreground md:mx-0"
        >
          Two silhouettes, spun in real 3D. Pick a style, switch the colorway,
          and find your pair.
        </motion.p>

        {/* Shoe-type selector */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-8 flex justify-center gap-2 md:justify-start"
        >
          {shoeTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => selectType(t.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                activeType.id === t.id
                  ? "border-volt bg-volt text-black"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {t.name}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start"
        >
          <motion.a
            href="#collection"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className={cn(buttonVariants({ size: "lg" }), "font-semibold")}
          >
            Shop the Collection
          </motion.a>
          <motion.a
            href="#tech"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            The Tech
          </motion.a>
        </motion.div>

        {/* Colorway picker (for the active type) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-8 flex items-center justify-center gap-3 md:justify-start"
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Colorway
          </span>
          {activeType.products.map((p) => (
            <button
              key={p.id}
              onClick={() => selectProduct(p.id)}
              aria-label={p.name}
              className={cn(
                "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110",
                productId === p.id
                  ? "border-volt ring-2 ring-volt/40"
                  : "border-white/20"
              )}
              style={{ backgroundColor: p.swatch }}
            />
          ))}
        </motion.div>
      </div>

      {/* Right: 3D showcase */}
      <motion.div
        id="viewer"
        initial={{ scale: 0.92 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative h-[440px] w-full scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-[radial-gradient(circle_at_50%_42%,#26240f,#0a0a0a_72%)] md:h-[540px]"
      >
        {/* Still picture of the default shoe, shown until the 3D one is drawn.
            Full height + centred, so it lines up with the 3D view at any width. */}
        {productId === "eclipse" && (
          <img
            src="/posters/eclipse.webp"
            alt="VANTA Eclipse sneaker"
            fetchPriority="high"
            className={cn(
              "pointer-events-none absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 transition-opacity duration-500",
              ready && "opacity-0"
            )}
          />
        )}
        <Sneaker3D
          onReady={() => setReady(true)}
          model={activeType.model}
          scale={activeType.heroScale}
          hide={activeType.hide}
          colorway={activeProduct.colorway}
        />

        {/* Live product label */}
        <div className="pointer-events-none absolute left-5 top-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
            >
              <p className="text-sm font-semibold">{activeProduct.name}</p>
              <p className="text-xs text-muted-foreground">
                ${activeProduct.price}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Drag hint */}
        <div className="pointer-events-none absolute bottom-4 right-5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <RotateCcw className="h-3.5 w-3.5" />
          Drag to rotate
        </div>
      </motion.div>
    </section>
  );
}
