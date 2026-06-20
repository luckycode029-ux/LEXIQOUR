export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Elisa Moretti",
    role: "Head Sommelier",
    organization: "The Grand Milano",
    quote:
      "LEXIQOUR transformed my wine knowledge into a global career asset. The certifications are recognized internationally, and the language component gave me the edge I needed in a competitive field.",
    initials: "EM",
  },
  {
    id: "2",
    name: "James Whitfield",
    role: "Beverage Manager",
    organization: "Raffles Singapore",
    quote:
      "The Spirits Certification from LEXIQOUR is the most comprehensive program I have encountered. The curriculum is rigorous, practical, and aligned with what top establishments actually demand.",
    initials: "JW",
  },
  {
    id: "3",
    name: "Yuki Tanaka",
    role: "Japanese Cuisine Ambassador",
    organization: "Hôtel de Paris",
    quote:
      "Learning sake and Japanese hospitality language together at LEXIQOUR was an enlightening experience. The faculty brings real-world expertise that no other institution can match.",
    initials: "YT",
  },
];
