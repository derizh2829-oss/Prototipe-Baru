import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function OrderSuccessPage() {
  return (
    <div className="container flex min-h-[calc(100vh-13rem)] items-center justify-center py-12">
      <Card className="w-full max-w-lg text-center shadow-lg">
        <CardHeader className="items-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="mt-4 text-2xl font-headline">Pesanan Berhasil Dibuat!</CardTitle>
          <CardDescription className="text-base">Terima kasih atas pembelian Anda. Barang Anda akan segera dikirim.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            Anda dapat memeriksa status pesanan Anda di bagian &apos;Akun Saya&apos;.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild className="w-full sm:w-auto" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
              <Link href="/">Lanjutkan Belanja</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/account">Buka Akun Saya</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
