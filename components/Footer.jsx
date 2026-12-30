"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin } from "lucide-react";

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

const DROP_LINK = `https://wa.me/2348054965524?text=${encodeURIComponent("Hello VANTA, add me to the list for the next drop.")}`;

export default function Footer() {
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
            Send us a message and we&apos;ll tell you about release dates and
            restocks before anyone else.
          </p>

          <a
            href={DROP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 gap-2 px-6 font-semibold")}
          >
            <MessageCircle className="h-4 w-4" />
            Join on WhatsApp
          </a>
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
          <ul className="text-sm">
            <li>
              <a
                href="https://wa.me/2348054965524"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-volt"
              >
                <MessageCircle className="h-4 w-4" /> +234 805 496 5524
              </a>
            </li>
            <li>
              <a
                href="mailto:samuelomoyeni.09@gmail.com"
                className="flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-volt"
              >
                <Mail className="h-4 w-4" /> samuelomoyeni.09@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/omoyeni_samuel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-volt"
              >
                <Instagram className="h-4 w-4" /> @omoyeni_samuel
              </a>
            </li>
            <li className="flex items-center gap-2 py-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> Lagos, Nigeria
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Shop
          </h4>
          <ul className="text-sm">
            <li><a href="#collection" className="inline-block py-2 text-muted-foreground hover:text-foreground">Collection</a></li>
            <li><a href="#tech" className="inline-block py-2 text-muted-foreground hover:text-foreground">Technology</a></li>
            <li><a href="#home" className="inline-block py-2 text-muted-foreground hover:text-foreground">Back to top</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Follow
          </h4>
          <ul className="text-sm">
            <li><a href="https://instagram.com/omoyeni_samuel" target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-muted-foreground hover:text-foreground">Instagram</a></li>
            <li><a href="https://wa.me/2348054965524" target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-muted-foreground hover:text-foreground">WhatsApp</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-border/60 pb-24 pt-8 text-sm text-muted-foreground sm:flex-row sm:pb-8">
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
