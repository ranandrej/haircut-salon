export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "I have had haircuts on three continents. None come close. Walking out of Maison Noir, I felt like the best version of myself.",
    name: "Alexander R.",
    detail: "Creative Director",
    rating: 5,
  },
  {
    quote:
      "The hot-towel shave is borderline spiritual. You book a service and leave with a ritual you will think about all week.",
    name: "Dmitri V.",
    detail: "Architect",
    rating: 5,
  },
  {
    quote:
      "Booked in thirty seconds, treated like royalty for an hour. This is what every grooming brand wishes it could be.",
    name: "Luka M.",
    detail: "Founder, Northwind",
    rating: 5,
  },
  {
    quote:
      "My son had his first real haircut here. Marco made it an event. We will be coming back for the next twenty years.",
    name: "Stefan J.",
    detail: "Father of two",
    rating: 5,
  },
];

export const stats = [
  { value: 12, suffix: "k+", label: "Cuts perfected" },
  { value: 11, suffix: "yrs", label: "Of mastery" },
  { value: 4.9, suffix: "★", label: "Average rating", decimals: 1 },
  { value: 6, suffix: "", label: "Master barbers" },
];
