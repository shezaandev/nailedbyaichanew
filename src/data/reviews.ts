export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  verified: boolean;
  date?: string;
}

export const reviews: Review[] = [
  {
    id: "teisha",
    name: "Teisha C.",
    rating: 5,
    text: "Aicha is such a lovely person and so talented at her work. My nails looked so clean and elegant — I am absolutely in love with them and will definitely be returning.",
    verified: true
  },
  {
    id: "saphiah",
    name: "Saphiah S.",
    rating: 5,
    text: "My experience was wonderful. Aicha always made sure I was comfortable and did such a great job. Will definitely recommend her to friends and family.",
    verified: true
  },
  {
    id: "laura",
    name: "Laura K.",
    rating: 5,
    text: "I'm a first-time client and I'm most definitely returning. I'm hard to please when it comes to my nails and I am very pleased with Aicha's work and professionalism.",
    verified: true
  },
  {
    id: "rayan",
    name: "Rayan S.",
    rating: 5,
    text: "Obsessed with my nails! Aicha really understood the look I was going for and made them look perfect. She was so attentive to detail. Definitely recommend.",
    verified: true
  },
  {
    id: "aleksija",
    name: "Aleksija P.",
    date: "Mar 13, 2026",
    rating: 5,
    text: "Thank you so much Aicha, absolutely love my nails! Your patience and perfection is simply amazing! My nails have never looked better — see you soon when I'm due for my infills.",
    verified: true
  }
];
