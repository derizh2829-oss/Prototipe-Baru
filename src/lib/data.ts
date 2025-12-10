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
    name: 'GreenGrow Serbaguna',
    description: 'Sangat seimbang untuk semua kebutuhan kebun Anda. Mendorong pertumbuhan yang sehat.',
    price: 15.99,
  },
  {
    id: 'prod_002',
    name: 'Cairan Peningkat Kembang',
    description: 'Diformulasikan khusus untuk bunga yang cerah dan mekar lebih besar.',
    price: 12.50,
  },
  {
    id: 'prod_003',
    name: 'Kompos Organik Vege-Mighty',
    description: 'Perkaya tanah Anda untuk panen sayuran yang melimpah. 100% organik.',
    price: 22.00,
  },
  {
    id: 'prod_004',
    name: 'Paku Pohon Evergreen',
    description: 'Formula lepas lambat untuk memberi makan pohon Anda di akarnya selama setahun penuh.',
    price: 18.75,
  },
  {
    id: 'prod_005',
    name: 'Pembangun Rumput Lawn Lush',
    description: 'Dapatkan halaman rumput yang lebih tebal dan hijau hanya dalam satu aplikasi. Mencakup 5.000 kaki persegi.',
    price: 25.50,
  },
  {
    id: 'prod_006',
    name: 'Makanan Sukulen Cacti-Care',
    description: 'Formula lembut untuk memberi makan kaktus, sukulen, dan tanaman kering lainnya.',
    price: 9.99,
  },
];

export const products: Product[] = productDetails.map((product) => {
  const image = PlaceHolderImages.find((img) => img.id === product.id);
  if (!image) {
    throw new Error(`Gambar tidak ditemukan untuk id produk: ${product.id}`);
  }
  return {
    ...product,
    image,
  };
});
