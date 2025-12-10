import { products } from '@/lib/data';
import type { Product } from '@/lib/data';
import { ProductCard } from '@/components/product-card';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight lg:text-5xl">
          Suburkan Pertumbuhan Anda
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Temukan pupuk yang sempurna untuk membantu tanaman Anda tumbuh subur.
        </p>
      </section>
      
      <section>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
