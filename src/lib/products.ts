export type Product = {
  id: string;
  name: string;
  price: number;
  weight: string;
  tagline: string;
  description: string;
  imageFolder: string;
  frameCount: number;
};

export const products: Product[] = [
  {
    id: "spicymirch",
    name: "Spicy Mirch",
    price: 180,
    weight: "200g",
    tagline: "Bold heat for authentic flavor",
    description: "Crafted from premium red chilies, delivering intense heat and rich color for authentic Indian cooking.",
    imageFolder: "spicymirch",
    frameCount: 180,
  },
  {
    id: "mildmirch",
    name: "Mild Mirch",
    price: 170,
    weight: "200g",
    tagline: "Perfect balance of spice and taste",
    description: "A smoother, balanced spice blend perfect for everyday cooking without overpowering heat.",
    imageFolder: "mildmirch",
    frameCount: 180, 
  },
  {
    id: "adrak",
    name: "Good Adrak",
    price: 160,
    weight: "150g",
    tagline: "Natural ginger goodness in every pinch",
    description: "Made from high-quality dried ginger, bringing warmth, aroma, and digestive benefits.",
    imageFolder: "adrak",
    frameCount: 180, 
  },
  {
    id: "tastydal",
    name: "Tasty Dal",
    price: 220,
    weight: "500g",
    tagline: "Rich, wholesome, and full of nutrition",
    description: "Carefully selected lentils for rich texture, taste, and nutrition in every meal.",
    imageFolder: "toordaal", // Mapping Tasty Dal to toordaal sequence
    frameCount: 180,
  },
  {
    id: "healthyhaldi",
    name: "Healthy Haldi",
    price: 150,
    weight: "150g",
    tagline: "Pure turmeric for a healthier lifestyle",
    description: "Pure turmeric powder packed with natural immunity-boosting properties.",
    imageFolder: "healthyhaldi",
    frameCount: 180,
  }
];
