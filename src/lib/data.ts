import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: ImagePlaceholder;
};

const productDetails: Omit<Product, 'image'>[] = [
  {
    id: 'prod_001',
    name: 'GreenGrow All-Purpose',
    description: 'Perfectly balanced for all your garden needs. Promotes healthy growth.',
    price: 15.99,
  },
  {
    id: 'prod_002',
    name: 'Bloom Booster Liquid',
    description: 'Specially formulated for vibrant flowers and bigger blooms.',
    price: 12.50,
  },
  {
    id: 'prod_003',
    name: 'Vege-Mighty Organic Compost',
    description: 'Enrich your soil for a bountiful vegetable harvest. 100% organic.',
    price: 22.00,
  },
  {
    id: 'prod_004',
    name: 'Evergreen Tree Spikes',
    description: 'Slow-release formula to feed your trees at the roots for a full year.',
    price: 18.75,
  },
  {
    id: 'prod_005',
    name: 'Lawn Lush Turf Builder',
    description: 'Achieve a thicker, greener lawn in just one application. Covers 5,000 sq. ft.',
    price: 25.50,
  },
  {
    id: 'prod_006',
    name: 'Cacti-Care Succulent Food',
    description: 'Gentle formula for feeding cacti, succulents, and other arid plants.',
    price: 9.99,
  },
];

export const products: Product[] = productDetails.map((product) => {
  const image = PlaceHolderImages.find((img) => img.id === product.id);
  if (!image) {
    throw new Error(`Image not found for product id: ${product.id}`);
  }
  return {
    ...product,
    image,
  };
});
