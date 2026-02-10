// app/page.tsx
import Link from 'next/link';
import { getProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import { ArrowRight } from 'lucide-react';

export default async function HomePage() {
  // Fetch featured products on the server
  const data = await getProducts(6);

  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white mb-12">
        <h1 className="text-5xl font-bold mb-4">Welcome to ShopNext</h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Practice your Next.js skills with this e-commerce demo
        </p>
        <Link
          href="/products"
          className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Browse Products
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </section>

      {/* Featured Products */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link
            href="/products"
            className="text-blue-600 hover:text-blue-800 font-semibold flex items-center"
          >
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="font-bold text-xl mb-2">Server Components</h3>
          <p className="text-gray-600">
            This page uses Next.js 14 Server Components for data fetching
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="font-bold text-xl mb-2">API Routes</h3>
          <p className="text-gray-600">
            Integrated with DummyJSON API for realistic product data
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="font-bold text-xl mb-2">Responsive Design</h3>
          <p className="text-gray-600">
            Built with Tailwind CSS for mobile-first responsive design
          </p>
        </div>
      </section>
    </div>
  );
}