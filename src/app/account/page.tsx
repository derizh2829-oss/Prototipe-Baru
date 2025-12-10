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
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>
          View and manage your personal details.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center">
          <span className="w-24 font-semibold text-muted-foreground">Name:</span>
          <span>John Doe (Mock)</span>
        </div>
        <div className="flex items-center">
          <span className="w-24 font-semibold text-muted-foreground">Email:</span>
          <span>john.doe@example.com (Mock)</span>
        </div>
        <div className="flex items-center">
          <span className="w-24 font-semibold text-muted-foreground">Member Since:</span>
          <span>January 1, 2024</span>
        </div>
      </CardContent>
    </Card>
  );
}

function OrderHistoryTab() {
  const mockOrders = [
    { id: 'ORD-001', date: '2024-05-10', total: 41.49, status: 'Delivered' },
    { id: 'ORD-002', date: '2024-04-22', total: 15.99, status: 'Delivered' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
        <CardDescription>Review your past purchases.</CardDescription>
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
                <p className="font-semibold">${order.total.toFixed(2)}</p>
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
      <h1 className="text-3xl font-bold mb-8 font-headline">My Account</h1>
      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[500px]">
          <TabsTrigger value="recommendations">
            <Sparkles className="mr-2 h-4 w-4" /> Recommendations
          </TabsTrigger>
          <TabsTrigger value="profile">
            <User className="mr-2 h-4 w-4" /> Profile
          </TabsTrigger>
          <TabsTrigger value="orders">
            <ShoppingBag className="mr-2 h-4 w-4" /> Orders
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
