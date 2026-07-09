"use client";

import { motion } from "framer-motion";
import { Zap, Feather, Wind, Grip } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "VoltFoam™ Cushioning",
    body: "Nitrogen-infused midsole returns energy on every step for effortless propulsion.",
  },
  {
    icon: Feather,
    title: "Carbon Spring Plate",
    body: "A full-length carbon plate stiffens the ride and drives you forward, not down.",
  },
  {
    icon: Wind,
    title: "Knit-Lock Upper",
    body: "Engineered one-piece knit locks the midfoot while breathing through every mile.",
  },
  {
    icon: Grip,
    title: "Grip-X Outsole",
    body: "Multi-directional lugs bite wet pavement and hold hard cuts on the court.",
  },
];

export default function TechFeatures() {
  return (
    <section id="tech" className="border-t border-border/60 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-2xl"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-volt">
          Under the Hood
        </p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">
          Built to perform, dialed to last
        </h2>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <Card className="h-full transition-colors hover:border-volt/40">
                <CardContent>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-volt/10 text-volt">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.body}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
