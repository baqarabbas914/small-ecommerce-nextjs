// components/Navbar.tsx
'use client';

import Link from 'next/link';
import { ShoppingCart, Home, Package } from 'lucide-react';
import { useCart } from '@/components/CartProvider';

export default function Navbar() {
  const { cart } = useCart();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-600">
            <Package className="h-8 w-8" />
            <span>ShopNext</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link href="/" className="flex items-center space-x-2 hover:text-blue-600 transition-colors">
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            
            <Link href="/products" className="hover:text-blue-600 transition-colors">
              All Products
            </Link>

            <Link href="/cart" className="relative hover:text-blue-600 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}