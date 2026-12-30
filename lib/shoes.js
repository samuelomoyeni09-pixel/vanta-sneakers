// VANTA shoe library. Each "type" is a distinct 3D model (silhouette) with its
// own colorways. Colorway keys are the material names inside that model's .glb.
export const shoeTypes = [
  {
    id: "runner",
    name: "VANTA Runner",
    model: "/models/shoe.glb",
    hide: [],
    heroScale: 1.5,
    cardScale: 1.9,
    products: [
      {
        id: "eclipse",
        name: "VANTA Eclipse",
        tagline: "Volt on triple-dark",
        price: 180,
        badge: "Best seller",
        swatch: "#c6ff00",
        colorway: {
          mesh: "#141414", caps: "#1c1c1c", inner: "#1a1a1a", sole: "#0a0a0a",
          stripes: "#c6ff00", band: "#c6ff00", patch: "#c6ff00", laces: "#c6ff00",
          emissive: { stripes: "#8fbf00", band: "#8fbf00", patch: "#8fbf00", laces: "#8fbf00" },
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
          mesh: "#f2f2f2", caps: "#ffffff", inner: "#e2e2e2", sole: "#ffffff",
          stripes: "#0a0a0a", band: "#0a0a0a", patch: "#111111", laces: "#0a0a0a",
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
          mesh: "#161616", caps: "#222222", inner: "#1a1a1a", sole: "#0a0a0a",
          stripes: "#2e2e2e", band: "#2e2e2e", patch: "#3a3a3a", laces: "#0e0e0e",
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
          mesh: "#c62222", caps: "#dc2626", inner: "#6f1111", sole: "#f2f2f2",
          stripes: "#ffffff", band: "#111111", patch: "#ffffff", laces: "#ffffff",
        },
      },
    ],
  },
  {
    id: "hitop",
    name: "VANTA Hi-Top",
    model: "/models/hightop.glb",
    // The ground plane and the ankle badge: the downloaded model carried another brand's logo.
    // The heel badge (logo2) stays as a plain panel in the sole colour, see ShoeModel.jsx.
    hide: ["material_0", "logo", "star"],
    turn: Math.PI / 2, // the model faces the camera; turn it side-on like the Runner
    heroScale: 1.5,
    cardScale: 1.9,
    products: [
      {
        id: "hi-volt",
        name: "Hi-Top Volt",
        tagline: "Electric canvas",
        price: 150,
        badge: "Best seller",
        swatch: "#c6ff00",
        colorway: {
          "Material.001": "#c6ff00", zapatilla_1: "#0a0a0a", logo2: "#0a0a0a", pasa: "#0a0a0a",
          plantilla: "#111111", metalic: "#333333",
        },
      },
      {
        id: "hi-scarlet",
        name: "Hi-Top Scarlet",
        tagline: "Red canvas, ghost sole",
        price: 145,
        badge: null,
        swatch: "#c62222",
        colorway: {
          "Material.001": "#c62222", zapatilla_1: "#ffffff", logo2: "#ffffff", pasa: "#ffffff",
          plantilla: "#222222", metalic: "#cccccc",
        },
      },
      {
        id: "hi-black",
        name: "Hi-Top Classic Black",
        tagline: "All-black, white sole",
        price: 150,
        badge: null,
        swatch: "#141414",
        colorway: {
          "Material.001": "#161616", zapatilla_1: "#ffffff", logo2: "#ffffff", pasa: "#f5f5f5",
          plantilla: "#222222", metalic: "#cccccc",
        },
      },
      {
        id: "hi-cream",
        name: "Hi-Top Off-White",
        tagline: "Cream canvas, stone sole",
        price: 155,
        badge: "New",
        swatch: "#ece8dd",
        colorway: {
          "Material.001": "#ece8dd", zapatilla_1: "#d8d2c4", logo2: "#d8d2c4", pasa: "#ece8dd",
          plantilla: "#333333", metalic: "#aaaaaa",
        },
      },
    ],
  },
];

export const shoeTypeById = Object.fromEntries(shoeTypes.map((t) => [t.id, t]));
