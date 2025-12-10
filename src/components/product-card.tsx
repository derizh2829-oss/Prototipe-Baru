'use client';

import Image from 'next/image';
import type { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/contexts/cart-context';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart } from 'lucide-react';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Ditambahkan ke keranjang",
      description: `${product.name} telah ditambahkan ke keranjang belanja Anda.`,
    });
  };
  
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow duration-300 ease-in-out hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative aspect-[3/2] w-full">
          <Image 
            src={product.image.imageUrl} 
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={product.image.imageHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-6">
        <CardTitle className="font-headline text-xl">{product.name}</CardTitle>
        <CardDescription className="mt-2 text-base">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center bg-card">
        <p className="text-xl font-bold text-primary">Rp{product.price.toFixed(2).replace('.', ',')}</p>
        <Button onClick={handleAddToCart} style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
          <ShoppingCart className="mr-2 h-4 w-4"/>
          Tambah ke Keranjang
        </Button>
      </CardFooter>
    </Card>
  );
}
