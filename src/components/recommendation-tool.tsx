'use client';

import { useState } from 'react';
import { getPersonalizedFertilizerRecommendations } from '@/ai/flows/fertilizer-recommendations';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ProductCard } from './product-card';
import { products } from '@/lib/data';
import type { Product } from '@/lib/data';
import { Loader2, Wand2 } from 'lucide-react';

// Mock data as specified in the AI flow.
const mockPurchaseHistory = JSON.stringify([
  { productId: 'prod_001', name: 'GreenGrow All-Purpose', quantity: 2 },
  { productId: 'prod_005', name: 'Lawn Lush Turf Builder', quantity: 1 },
]);

const mockBrowsingHistory = JSON.stringify([
  { productId: 'prod_002', name: 'Bloom Booster Liquid' },
  { productId: 'prod_003', name: 'Vege-Mighty Organic Compost' },
  { productId: 'prod_004', name: 'Evergreen Tree Spikes' },
]);

// A type for the AI's recommendation format
type AIReco = {
  productId: string;
  reason: string;
}

export function RecommendationTool() {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [reasons, setReasons] = useState<{[key: string]: string}>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);
    setReasons({});

    try {
      const result = await getPersonalizedFertilizerRecommendations({
        purchaseHistory: mockPurchaseHistory,
        browsingHistory: mockBrowsingHistory,
      });
      
      const parsedRecos: AIReco[] = JSON.parse(result.recommendations);
      
      const recommendedProducts: Product[] = [];
      const recommendationReasons: {[key: string]: string} = {};

      parsedRecos.forEach(reco => {
        const product = products.find(p => p.id === reco.productId);
        if (product) {
          recommendedProducts.push(product);
          recommendationReasons[product.id] = reco.reason;
        }
      });

      setRecommendations(recommendedProducts);
      setReasons(recommendationReasons);

    } catch (e) {
      console.error(e);
      setError('Gagal mendapatkan rekomendasi. Silakan coba lagi nanti.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rekomendasi Personal</CardTitle>
        <CardDescription>
          Biarkan ahli AI kami menyarankan produk terbaik untuk Anda berdasarkan aktivitas Anda.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border rounded-lg bg-card-foreground/5">
          <div className="flex-1">
            <h4 className="font-semibold">Cara kerjanya</h4>
            <p className="text-sm text-muted-foreground">
              Kami menganalisis riwayat pembelian dan penjelajahan (contoh) Anda untuk menemukan produk yang sesuai dengan kebutuhan Anda. Klik tombol untuk melihat daftar personal Anda.
            </p>
          </div>
          <Button onClick={handleGetRecommendations} disabled={isLoading} style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}} className="w-full sm:w-auto">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            {isLoading ? 'Menghasilkan...' : 'Dapatkan Rekomendasi'}
          </Button>
        </div>
        
        {error && <p className="text-destructive text-center">{error}</p>}
        
        {recommendations.length > 0 && (
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-center font-headline">Direkomendasikan Untuk Anda</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recommendations.map(product => (
                <div key={product.id} className="flex flex-col">
                    <ProductCard product={product} />
                    <div className="border border-t-0 rounded-b-lg p-3 bg-card/50 -mt-1 flex-grow">
                        <p className="text-sm text-muted-foreground">
                          <strong className='text-foreground'>Alasan:</strong> {reasons[product.id]}
                        </p>
                    </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
