export interface Barber {
  id: string;
  name: string;
  role: string;
  bio: string;
  experience: string;
  specialties: string[];
  image: string;
  initials: string;
}

/* Imagery uses Unsplash CDN URLs with a graceful gradient fallback (see ImageFrame). */
export const barbers: Barber[] = [
  {
    id: "marco",
    name: "Marco Devlin",
    role: "Master Barber & Founder",
    bio: "Fifteen years between London and Milan. Marco built Maison Noir around one belief: a haircut should feel like an occasion.",
    experience: "15 yrs",
    specialties: ["Classic cuts", "Straight razor", "Consultation"],
    image:
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
    initials: "MD",
  },
  {
    id: "ivan",
    name: "Ivan Kovač",
    role: "Senior Stylist",
    bio: "A fade specialist with a sculptor's eye. Ivan treats every gradient like it is going under a microscope.",
    experience: "9 yrs",
    specialties: ["Skin fades", "Textured crops", "Design"],
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80",
    initials: "IK",
  },
  {
    id: "sofia",
    name: "Sofia Lindqvist",
    role: "Grooming Artist",
    bio: "Trained in editorial styling, Sofia brings a runway sensibility to beard architecture and modern shapes.",
    experience: "11 yrs",
    specialties: ["Beard sculpt", "Modern styling", "Color"],
    image:
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80",
    initials: "SL",
  },
  {
    id: "noah",
    name: "Noah Bennett",
    role: "Barber & Ritual Specialist",
    bio: "The calm hands behind the Noir Experience. Noah turns the hot-towel shave into a meditation.",
    experience: "7 yrs",
    specialties: ["Hot-towel shave", "Scalp therapy", "Detailing"],
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
    initials: "NB",
  },
];
