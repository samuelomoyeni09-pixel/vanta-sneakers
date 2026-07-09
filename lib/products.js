// VANTA line — ONE sneaker model (public/models/shoe.glb) shown in four colorways.
// Each colorway maps the model's 8 named parts to a color:
//   laces · mesh (main body) · caps (toe) · inner · sole · stripes · band · patch
export const products = [
  {
    id: "eclipse",
    name: "VANTA Eclipse",
    tagline: "Volt on triple-dark",
    price: 180,
    badge: "Best seller",
    swatch: "#c6ff00",
    colorway: {
      mesh: "#141414",
      caps: "#1c1c1c",
      inner: "#1a1a1a",
      sole: "#0a0a0a",
      stripes: "#c6ff00",
      band: "#c6ff00",
      patch: "#c6ff00",
      laces: "#c6ff00",
      // Volt parts glow so the triple-dark shoe pops on the dark backdrop.
      emissive: {
        stripes: "#8fbf00",
        band: "#8fbf00",
        patch: "#8fbf00",
        laces: "#8fbf00",
      },
    },
  },
  {
    id: "pulse",
    name: "VANTA Pulse",
    tagline: "Clean white, dark strike",
    price: 165,
    badge: null,
    swatch: "#f5f5f5",
    colorway: {
      mesh: "#f2f2f2",
      caps: "#ffffff",
      inner: "#e2e2e2",
      sole: "#ffffff",
      stripes: "#0a0a0a",
      band: "#0a0a0a",
      patch: "#111111",
      laces: "#0a0a0a",
    },
  },
  {
    id: "apex",
    name: "VANTA Apex",
    tagline: "Stealth triple-black",
    price: 210,
    badge: "Premium",
    swatch: "#2a2a2a",
    colorway: {
      mesh: "#161616",
      caps: "#222222",
      inner: "#1a1a1a",
      sole: "#0a0a0a",
      stripes: "#2e2e2e",
      band: "#2e2e2e",
      patch: "#3a3a3a",
      laces: "#0e0e0e",
    },
  },
  {
    id: "flux",
    name: "VANTA Flux",
    tagline: "Signal red, ghost sole",
    price: 175,
    badge: "New",
    swatch: "#dc2626",
    colorway: {
      mesh: "#c62222",
      caps: "#dc2626",
      inner: "#6f1111",
      sole: "#f2f2f2",
      stripes: "#ffffff",
      band: "#111111",
      patch: "#ffffff",
      laces: "#ffffff",
    },
  },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p]));
