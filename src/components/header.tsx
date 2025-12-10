'use client';

import Link from 'next/link';
import { Sprout, ShoppingCart, User, X, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { useCart } from '@/contexts/cart-context';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Separator } from './ui/separator';

export function Header() {
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Sprout className="h-6 w-6 text-primary" />
          <span className="hidden font-bold sm:inline-block font-headline">
            Pupuk Zivanka
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <Link
            href="/"
            className="transition-colors hover:text-foreground/80 text-foreground"
          >
            Produk
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge variant="destructive" className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full p-1 text-xs">{cartCount}</Badge>
                )}
                <span className="sr-only">Keranjang Belanja</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
              <SheetHeader className="px-6">
                <SheetTitle>Keranjang Belanja</SheetTitle>
              </SheetHeader>
              <Separator />
              {cartItems.length > 0 ? (
                <>
                  <div className="flex-1 overflow-y-auto px-6">
                    <div className="flex flex-col gap-4 py-4">
                      {cartItems.map(item => (
                        <div key={item.product.id} className="flex items-start gap-4">
                          <div className="relative h-20 w-20 overflow-hidden rounded-md border">
                            <Image src={item.product.image.imageUrl} alt={item.product.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">{item.product.name}</h4>
                            <p className="text-sm text-muted-foreground">Rp{item.product.price.toFixed(2).replace('.', ',')}</p>
                            <div className="mt-2 flex items-center gap-2">
                              <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}><Minus className="h-3 w-3" /></Button>
                              <span className="w-6 text-center">{item.quantity}</span>
                              <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}><Plus className="h-3 w-3" /></Button>
                            </div>
                          </div>
                          <div className="flex flex-col items-end justify-between self-stretch">
                            <p className="font-semibold">Rp{(item.product.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground" onClick={() => removeFromCart(item.product.id)}><X className="h-4 w-4"/></Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Separator />
                  <SheetFooter className="px-6 py-4 bg-card">
                    <div className="w-full space-y-4">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Subtotal</span>
                        <span>Rp{cartTotal.toFixed(2).replace('.', ',')}</span>
                      </div>
                      <Button asChild className="w-full" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
                        <Link href="/checkout">Lanjutkan ke Checkout</Link>
                      </Button>
                    </div>
                  </SheetFooter>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center space-y-2">
                    <ShoppingCart className="h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">Keranjang Anda kosong.</p>
                </div>
              )}
            </SheetContent>
          </Sheet>
          <Button asChild variant="ghost" size="icon">
            <Link href="/account">
              <User className="h-5 w-5" />
              <span className="sr-only">Akun</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
