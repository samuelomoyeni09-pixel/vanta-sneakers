"use client";

import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useColorway } from "@/lib/store";
import { SIZES, useBag } from "@/lib/bag";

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
  const [size, setSize] = useState(null);
  const [askSize, setAskSize] = useState(false);
  const { change, setOpen } = useBag();

  const add = () => {
    if (!size) return setAskSize(true);
    change(activeProduct.id, size, 1);
    setOpen(true);
  };

  return (
    <section
      id="home"
      className="grid gap-x-10 gap-y-7 py-10 md:min-h-[calc(100svh-4.6rem)] md:grid-cols-2 md:grid-rows-[1fr_auto_auto_1fr] md:py-8"
    >
      {/* Left: copy */}
      <div className="text-center md:row-start-2 md:text-left">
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
          className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight lg:text-7xl"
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
          className="mx-auto mt-5 max-w-md text-lg text-muted-foreground md:mx-0"
        >
          Two silhouettes, spun in real 3D. Pick a style, switch the colorway,
          and find your pair.
        </motion.p>
      </div>

      {/* Pick and buy: below the shoe on phones, under the headline on wider screens */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={3}
        className="order-last space-y-5 md:order-none md:col-start-1 md:row-start-3"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:justify-start">
          <div className="flex gap-2">
            {shoeTypes.map((t) => (
              <button
                key={t.id}
                data-type={t.id}
                aria-pressed={activeType.id === t.id}
                onClick={() => selectType(t.id)}
                className={cn(
                  "h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                  activeType.id === t.id
                    ? "border-volt bg-volt text-black"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {t.name}
              </button>
            ))}
          </div>
          <div className="flex" role="group" aria-label="Colorway">
            {activeType.products.map((p) => (
              <button
                key={p.id}
                data-color={p.id}
                onClick={() => selectProduct(p.id)}
                aria-label={p.name}
                aria-pressed={activeProduct.id === p.id}
                className="flex h-11 w-11 items-center justify-center transition-transform hover:scale-110"
              >
                <span
                  className={cn(
                    "h-7 w-7 rounded-full border-2",
                    activeProduct.id === p.id ? "border-volt ring-2 ring-volt/40" : "border-white/20"
                  )}
                  style={{ backgroundColor: p.swatch }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="text-center md:text-left">
          <p id="size-label" role="status" className={cn("mb-2 text-sm", askSize ? "text-volt" : "text-muted-foreground")}>
            {askSize ? "Choose a size first" : size ? `Size EU ${size}` : "Size (EU)"}
          </p>
          <div className="flex justify-center gap-1.5 md:justify-start" role="group" aria-labelledby="size-label">
            {SIZES.map((n) => (
              <button
                key={n}
                data-size={n}
                aria-pressed={size === n}
                onClick={() => {
                  setSize(n);
                  setAskSize(false);
                }}
                className={cn(
                  "h-11 min-w-0 max-w-12 flex-1 rounded-lg border text-sm font-medium tabular-nums transition-colors",
                  size === n
                    ? "border-volt bg-volt text-black"
                    : askSize
                      ? "border-volt/60 text-foreground"
                      : "border-border text-foreground hover:border-white/40"
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          <button
            onClick={add}
            data-add
            className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base font-semibold")}
          >
            Add to bag, ${activeProduct.price}
          </button>
          <a
            href="#collection"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 text-base")}
          >
            See all pairs
          </a>
        </div>
      </motion.div>

      {/* Right: 3D showcase */}
      <motion.div
        id="viewer"
        initial={{ scale: 0.92 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="@container relative h-[360px] w-full scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-[radial-gradient(circle_at_50%_42%,#26240f,#0a0a0a_72%)] md:col-start-2 md:row-span-4 md:row-start-1 md:h-full md:max-h-[640px] md:min-h-[480px] md:self-center"
      >
        {/* Still picture of the default shoe, shown until the 3D one is drawn.
            Sized like <Fit> in Sneaker3D and centred, so it lines up with the 3D view at any width. */}
        {productId === "eclipse" && (
          <img
            src="/posters/eclipse.webp"
            alt="VANTA Eclipse sneaker"
            fetchPriority="high"
            className={cn(
              "pointer-events-none absolute left-1/2 top-1/2 h-[min(100%,105.5cqw)] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500",
              ready && "opacity-0"
            )}
          />
        )}
        <Sneaker3D
          onReady={() => setReady(true)}
          model={activeType.model}
          scale={activeType.heroScale}
          hide={activeType.hide}
          turn={activeType.turn}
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
