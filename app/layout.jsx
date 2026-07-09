import "./globals.css";

export const metadata = {
  title: "VANTA — Engineered for the Street",
  description:
    "VANTA premium sneakers. Explore the collection in interactive 3D — Eclipse, Pulse, Apex and Flux. Movement, redefined.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
