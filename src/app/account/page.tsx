import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, ShoppingBag, Sparkles } from 'lucide-react';
import { RecommendationTool } from '@/components/recommendation-tool';

function ProfileTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Informasi Profil</CardTitle>
        <CardDescription>
          Lihat dan kelola detail pribadi Anda.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center">
          <span className="w-24 font-semibold text-muted-foreground">Nama:</span>
          <span>John Doe (Contoh)</span>
        </div>
        <div className="flex items-center">
          <span className="w-24 font-semibold text-muted-foreground">Email:</span>
          <span>john.doe@example.com (Contoh)</span>
        </div>
        <div className="flex items-center">
          <span className="w-24 font-semibold text-muted-foreground">Anggota Sejak:</span>
          <span>1 Januari 2024</span>
        </div>
      </CardContent>
    </Card>
  );
}

function OrderHistoryTab() {
  const mockOrders = [
    { id: 'ORD-001', date: '2024-05-10', total: 41.49, status: 'Terkirim' },
    { id: 'ORD-002', date: '2024-04-22', total: 15.99, status: 'Terkirim' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Riwayat Pesanan</CardTitle>
        <CardDescription>Tinjau pembelian Anda sebelumnya.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {mockOrders.map((order) => (
            <li key={order.id} className="flex justify-between items-center p-4 border rounded-lg hover:bg-secondary/30 transition-colors">
              <div>
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-muted-foreground">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">Rp{order.total.toFixed(2).replace('.', ',')}</p>
                <p className="text-sm font-medium text-primary">{order.status}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}


export default function AccountPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8 font-headline">Akun Saya</h1>
      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[500px]">
          <TabsTrigger value="recommendations">
            <Sparkles className="mr-2 h-4 w-4" /> Rekomendasi
          </TabsTrigger>
          <TabsTrigger value="profile">
            <User className="mr-2 h-4 w-4" /> Profil
          </TabsTrigger>
          <TabsTrigger value="orders">
            <ShoppingBag className="mr-2 h-4 w-4" /> Pesanan
          </TabsTrigger>
        </TabsList>
        <TabsContent value="recommendations" className="mt-6">
          <RecommendationTool />
        </TabsContent>
        <TabsContent value="profile" className="mt-6">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="orders" className="mt-6">
          <OrderHistoryTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
