"use client";

import { useEffect } from "react";

// Turns on public/sw.js, then hands it everything this first visit already loaded.
export default function SaveForLater() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const start = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js");
        const reg = await navigator.serviceWorker.ready;
        const send = () => {
          const urls = performance
            .getEntriesByType("resource")
            .map((r) => new URL(r.name))
            .filter((u) => u.origin === location.origin && u.pathname !== "/sw.js" && !u.search)
            .map((u) => u.pathname);
          reg.active?.postMessage({ type: "save", urls: ["/", ...new Set(urls)] });
        };
        send();
        setTimeout(send, 15000); // the 3D files may still have been loading
      } catch {
        // Not supported or blocked: the site simply loads the normal way.
      }
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
  }, []);
  return null;
}
