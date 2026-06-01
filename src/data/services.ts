export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  duration: number; // minutes
  tag?: string;
  icon: string; // inline svg path key
}

export const services: Service[] = [
  {
    id: "signature-cut",
    name: "Signature Cut",
    description:
      "A bespoke consultation, precision scissor work and a hot-towel finish tailored to your face shape.",
    price: 32,
    currency: "€",
    duration: 45,
    tag: "Most loved",
    icon: "scissors",
  },
  {
    id: "royal-shave",
    name: "Royal Hot-Towel Shave",
    description:
      "The lost ritual. Pre-shave oil, warm towels, straight razor and a cooling balm to close.",
    price: 28,
    currency: "€",
    duration: 40,
    icon: "razor",
  },
  {
    id: "beard-sculpt",
    name: "Beard Sculpt & Trim",
    description:
      "Architectural beard design, line-up and conditioning treatment for a defined, healthy finish.",
    price: 22,
    currency: "€",
    duration: 30,
    icon: "beard",
  },
  {
    id: "noir-experience",
    name: "The Noir Experience",
    description:
      "Cut, shave, hair wash, scalp massage and a glass of something fine. Two hours, all for you.",
    price: 75,
    currency: "€",
    duration: 120,
    tag: "Premium",
    icon: "crown",
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description:
      "Seamless, razor-sharp gradients blended by hand with clipper-over-comb mastery.",
    price: 26,
    currency: "€",
    duration: 40,
    icon: "fade",
  },
  {
    id: "father-son",
    name: "Father & Son",
    description:
      "Two chairs, two cuts, one tradition. A shared ritual passed between generations.",
    price: 48,
    currency: "€",
    duration: 60,
    icon: "duo",
  },
];
