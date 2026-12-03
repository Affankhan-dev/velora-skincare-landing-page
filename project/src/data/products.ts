export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    id: 'daily-cleanser',
    name: 'The Daily Cleanser',
    category: 'Gentle Facial Cleanser',
    price: '$24',
    description: 'A considered first step in your everyday skincare ritual.',
    image:
      'https://images.pexels.com/photos/8101534/pexels-photo-8101534.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Minimalist serum bottle with dropper casting soft artistic shadows.',
  },
  {
    id: 'radiance-serum',
    name: 'The Radiance Serum',
    category: 'Vitamin C Serum',
    price: '$38',
    description: 'An elegant serum concept designed to sit at the center of your daily routine.',
    image:
      'https://images.pexels.com/photos/7797735/pexels-photo-7797735.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Dropper bottle styled with neutral tones in a minimal composition.',
  },
  {
    id: 'comfort-cream',
    name: 'The Comfort Cream',
    category: 'Daily Moisturizer',
    price: '$32',
    description: 'A comforting final layer in a simple, thoughtful routine.',
    image:
      'https://images.pexels.com/photos/29611440/pexels-photo-29611440.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Sleek facial moisturizing cream in an elegant jar.',
  },
];
