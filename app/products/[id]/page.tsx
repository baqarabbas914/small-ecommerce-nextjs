// app/products/[id]/page.tsx
import Image from 'next/image';
import { getProduct, getProducts } from '@/lib/api';
import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/AddToCartButton';
import ProductCarousel from '@/components/ProductCarousel';
import { Star, Package, Shield, Truck } from 'lucide-react';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  const data = await getProducts(100);
  return data.products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  
  try {
    const product = await getProduct(id);
    
    return (
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-600">
          <a href="/" className="hover:text-blue-600">Home</a> / 
          <a href="/products" className="hover:text-blue-600 ml-2">Products</a> / 
          <span className="ml-2 font-semibold">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="bg-white p-4 rounded-xl shadow-lg mb-4">
              <div className="relative h-96 w-full">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  className="object-contain rounded-lg"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
 
              </div>
            </div>
            
            <ProductCarousel images={product.images} />
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
            
            <div className="flex items-center mb-6">
              <div className="flex items-center mr-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-2 text-gray-600">({product.rating})</span>
              </div>
              <span className="text-gray-600">Brand: {product.brand}</span>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl mb-6">
              <p className="text-gray-700 mb-4">{product.description}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold">Category:</span>
                  <span className="ml-2 text-gray-600 capitalize">{product.category}</span>
                </div>
                <div>
                  <span className="font-semibold">Stock:</span>
                  <span className="ml-2 text-gray-600">{product.stock} units</span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-8">
              <div className="flex items-center mb-2">
                <span className="text-4xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.discountPercentage > 0 && (
                  <>
                    <span className="ml-4 text-xl text-gray-500 line-through">
                      ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
                    </span>
                    <span className="ml-4 bg-red-100 text-red-800 px-3 py-1 rounded-full font-semibold">
                      Save {product.discountPercentage}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mb-8">
              <AddToCartButton product={product} />
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center text-gray-600">
                <Package className="h-5 w-5 mr-2" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Shield className="h-5 w-5 mr-2" />
                <span>2 Year Warranty</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Truck className="h-5 w-5 mr-2" />
                <span>Fast Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    notFound();
  }
}