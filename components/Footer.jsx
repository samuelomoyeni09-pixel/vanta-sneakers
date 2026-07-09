"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Mail, MapPin } from "lucide-react";

// lucide-react dropped brand marks, so use an inline Instagram glyph.
function Instagram({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
  };

  return (
    <footer id="contact" className="border-t border-border/60">
      {/* Newsletter / drop list */}
      <div className="py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-volt/20 bg-[radial-gradient(circle_at_20%_20%,#1a1a12,#0a0a0a_70%)] p-10 text-center md:p-16"
        >
          <h2 className="text-3xl font-bold md:text-4xl">
            Get early access to the next drop
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Join the VANTA list for release dates, restocks, and member-only
            colorways. No spam — just heat.
          </p>

          {sent ? (
            <p className="mt-8 font-medium text-volt">
              You&apos;re on the list. See you at the drop. 🔥
            </p>
          ) : (
            <form
              onSubmit={submit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="h-11 flex-1 rounded-md border border-input bg-background/60 px-4 text-sm outline-none focus:border-volt focus:ring-2 focus:ring-volt/30"
              />
              <button
                type="submit"
                className={cn(buttonVariants({ size: "lg" }), "gap-2 font-semibold")}
              >
                Notify me
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Contact row */}
      <div className="grid gap-8 border-t border-border/60 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-[0.25em]">VANTA</span>
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            Precision-built footwear for the street. Movement, redefined.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Get in touch
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="https://wa.me/2348054965524"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-volt"
              >
                <MessageCircle className="h-4 w-4" /> +234 805 496 5524
              </a>
            </li>
            <li>
              <a
                href="mailto:samuelomoyeni.09@gmail.com"
                className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-volt"
              >
                <Mail className="h-4 w-4" /> samuelomoyeni.09@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/omoyeni_samuel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-volt"
              >
                <Instagram className="h-4 w-4" /> @omoyeni_samuel
              </a>
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> Lagos, Nigeria
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Shop
          </h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#collection" className="text-muted-foreground hover:text-foreground">Collection</a></li>
            <li><a href="#tech" className="text-muted-foreground hover:text-foreground">Technology</a></li>
            <li><a href="#home" className="text-muted-foreground hover:text-foreground">Back to top</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Follow
          </h4>
          <ul className="space-y-3 text-sm">
            <li><a href="https://instagram.com/omoyeni_samuel" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">Instagram</a></li>
            <li><a href="https://wa.me/2348054965524" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">WhatsApp</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-border/60 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} VANTA Footwear. All rights reserved.</p>
        <p>
          Designed by{" "}
          <a
            href="https://yeni-graphics.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-volt hover:underline"
          >
            Yeni Graphics
          </a>
        </p>
      </div>
    </footer>
  );
}
