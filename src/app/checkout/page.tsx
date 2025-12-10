'use client';

import { useCart } from '@/contexts/cart-context';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

const formSchema = z.object({
  name: z.string().min(1, 'Nama lengkap wajib diisi'),
  address: z.string().min(1, 'Alamat wajib diisi'),
  city: z.string().min(1, 'Kota wajib diisi'),
  zip: z.string().min(5, 'Kode pos yang valid wajib diisi'),
  card: z.string().regex(/^\d{16}$/, 'Nomor kartu harus 16 digit'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Kedaluwarsa harus dalam format BB/TT'),
  cvc: z.string().regex(/^\d{3}$/, 'CVC harus 3 digit'),
});

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", address: "", city: "", zip: "", card: "", expiry: "", cvc: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Pesanan dibuat:", values);
    toast({
      title: "Pesanan Dibuat!",
      description: "Pupuk Anda sedang dalam perjalanan.",
    });
    clearCart();
    router.push('/order-success');
  }

  if (cartItems.length === 0) {
    return (
      <div className="container text-center py-20">
        <h1 className="text-2xl font-bold">Keranjang Anda kosong.</h1>
        <p className="text-muted-foreground">Tambahkan beberapa produk sebelum checkout.</p>
        <Button asChild className="mt-4" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
          <Link href="/">Mulai Belanja</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-8 font-headline text-center">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Pengiriman & Pembayaran</CardTitle>
            <CardDescription>Masukkan detail Anda untuk menyelesaikan pembelian.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <p className="font-medium text-sm">Alamat Pengiriman</p>
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Nama Lengkap</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem><FormLabel>Alamat</FormLabel><FormControl><Input placeholder="Jl. Kebun Raya 123" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="city" render={({ field }) => (
                    <FormItem><FormLabel>Kota</FormLabel><FormControl><Input placeholder="Greenfield" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="zip" render={({ field }) => (
                    <FormItem><FormLabel>Kode Pos</FormLabel><FormControl><Input placeholder="12345" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <Separator className="!my-6"/>
                <p className="font-medium text-sm">Detail Pembayaran</p>
                 <FormField control={form.control} name="card" render={({ field }) => (
                  <FormItem><FormLabel>Nomor Kartu</FormLabel><FormControl><Input placeholder="•••• •••• •••• ••••" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="expiry" render={({ field }) => (
                    <FormItem><FormLabel>Kedaluwarsa (BB/TT)</FormLabel><FormControl><Input placeholder="BB/TT" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="cvc" render={({ field }) => (
                    <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="123" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <Button type="submit" className="w-full !mt-8 text-base" size="lg" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
                  Buat Pesanan - Rp{cartTotal.toFixed(2).replace('.', ',')}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="sticky top-24">
           <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Ringkasan Pesanan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cartItems.map(item => (
                <div key={item.product.id} className="flex items-center gap-4">
                  <Image src={item.product.image.imageUrl} alt={item.product.name} width={64} height={64} className="rounded-md object-cover border" />
                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">Jumlah: {item.quantity}</p>
                  </div>
                  <p className="font-medium">Rp{(item.product.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                </div>
              ))}
              <Separator/>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>Rp{cartTotal.toFixed(2).replace('.', ',')}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
