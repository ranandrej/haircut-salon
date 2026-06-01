export const site = {
  name: "MAISON NOIR",
  tagline: "The Art of the Modern Gentleman",
  established: "Est. 2014",
  city: "Novi Sad",
  phone: "+381 21 4 567 890",
  phoneHref: "tel:+381214567890",
  email: "concierge@maisonnoir.co",
  address: "Ilije Ognjanovića 7, 21000 Novi Sad",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Ilije+Ognjanovi%C4%87a+7+Novi+Sad",
  hours: [
    { day: "Mon — Fri", time: "08:00 — 20:00" },
    { day: "Saturday", time: "09:00 — 18:00" },
    { day: "Sunday", time: "Closed" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
} as const;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
  { label: "Visit", href: "#contact" },
] as const;
