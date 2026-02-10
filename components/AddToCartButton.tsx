// components/AddToCartButton.tsx
'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '@/components/CartProvider';

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    
    // Reset the "added" state after 2 seconds
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
        added
          ? 'bg-green-600 text-white hover:bg-green-700'
          : 'bg-blue-600 text-white hover:bg-blue-700'
      }`}
      disabled={product.stock === 0}
    >
      {added ? (
        <>
          <Check className="h-5 w-5" />
          <span>Added to Cart!</span>
        </>
      ) : (
        <>
          <ShoppingCart className="h-5 w-5" />
          <span>
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </span>
        </>
      )}
    </button>
  );
}