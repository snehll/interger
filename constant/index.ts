export type Category = {
  title: string;
  brands: string;
  img: string;
};

// Spare parts & components (licensed trading activity)
export const sparePartsCategories: Category[] = [
  {
    title: "Gas Turbine Spare Parts",
    brands: "GE • Siemens • Mitsubishi • Ansaldo",
    img: "/products/gas-turbine-spare-parts.svg",
  },
  {
    title: "Steam Turbine Spare Parts",
    brands: "Siemens • Alstom • GE • MAN",
    img: "/products/steam-turbine-spare-parts.svg",
  },
  {
    title: "Generator Spare Parts",
    brands: "ABB • Leroy Somer • Brush",
    img: "/products/generator-spare-parts.svg",
  },
  {
    title: "Compressor Spare Parts",
    brands: "Siemens • GE • Solar • Atlas Copco",
    img: "/products/compressor-spare-parts.svg",
  },
  {
    title: "Pump & Valve Components",
    brands: "KSB • Flowserve • Sulzer",
    img: "/products/pump-valve-components.svg",
  },
  {
    title: "Control System Components",
    brands: "Siemens • ABB • Honeywell",
    img: "/products/control-system-components.svg",
  },
  {
    title: "Mixing Equipment Spare Parts",
    brands: "Replacement Parts & Components",
    img: "/mixing-accessories.webp",
  },
];

// Complete industrial equipment (commercial brokerage activity)
export const brokerageCategories: Category[] = [
  {
    title: "Industrial Mixing Equipment Brokerage",
    brands: "Industrial Mixing Solutions",
    img: "/adaptivemixer.webp",
  },
  {
    title: "Industrial Mixing Equipment Brokerage",
    brands: "High-Efficiency Mixing",
    img: "/jet-mixers.webp",
  },
  {
    title: "Industrial Mixing Equipment Brokerage",
    brands: "Standard Mixing Equipment",
    img: "/single-speed-mixer.webp",
  },
  {
    title: "Hydro Ejector Brokerage",
    brands: "Fluid Pressure Systems",
    img: "/hydro-ejectors.webp",
  },
];
