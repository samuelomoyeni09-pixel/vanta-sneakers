"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Eye, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { products } from "@/lib/products";
import { useColorway } from "@/lib/store";

// Each card renders the same shoe in 3D (WebGL → browser only).
const ShoeMini = dynamic(() => import("@/components/ShoeMini"), { ssr: false });

export default function Collection() {
  const { activeId, setActiveId } = useColorway();

  // Clicking a card re-skins the 3D sneaker and scrolls the viewer into center
  // (on mobile the viewer sits below the hero text, so target it directly).
  const preview = (id) => {
    setActiveId(id);
    document
      .getElementById("viewer")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="collection" className="py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:mb-12"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-volt">
            The Lineup
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Pick your pair
          </h2>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground">
          Every model loads into the 3D viewer above — tap any card to see it
          spin in its true colorway.
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -12, scale: 1.03 }}
          >
            <Card
              className={cn(
                "group h-full cursor-pointer overflow-hidden pt-0 transition-all duration-300",
                "hover:shadow-[0_25px_70px_-15px_rgba(198,255,0,0.35)]",
                activeId === p.id
                  ? "border-volt/60"
                  : "hover:border-volt/50"
              )}
              onClick={() => preview(p.id)}
            >
              {/* Live 3D shoe — pops/zooms on hover */}
              <div className="relative h-44 overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#17170f,#0a0a0a_75%)]">
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-110">
                  <ShoeMini colorway={p.colorway} />
                </div>
                {p.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-volt px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black">
                    {p.badge}
                  </span>
                )}
                {activeId === p.id && (
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-volt">
                    <Check className="h-3 w-3" /> In viewer
                  </span>
                )}
              </div>

              <CardContent className="pt-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.tagline}</p>
                  </div>
                  <span className="whitespace-nowrap font-bold text-volt">
                    ${p.price}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  <Eye className="h-4 w-4" />
                  View in 3D
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
