import "./globals.css";
import SaveForLater from "@/components/SaveForLater";

export const metadata = {
  metadataBase: new URL("https://vanta-sneakers.vercel.app"),
  title: "VANTA — Engineered for the Street",
  description:
    "VANTA premium sneakers. Explore the collection in interactive 3D — Eclipse, Pulse, Apex and Flux. Movement, redefined.",
  openGraph: { title: "VANTA — Engineered for the Street", description: "Spin the shoe in 3D, pick your colorway and size.", url: "/", siteName: "VANTA", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Start fetching the 3D shoe with the page, not after the 3D code has loaded. */}
        {["/models/shoe.glb", "/hdr/city.hdr", "/draco/draco_wasm_wrapper.js", "/draco/draco_decoder.wasm"].map((href) => (
          <link key={href} rel="preload" as="fetch" href={href} crossOrigin="anonymous" />
        ))}
      </head>
      <body className="antialiased">{children}<SaveForLater /></body>
    </html>
  );
}
