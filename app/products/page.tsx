// app/products/page.tsx
import { getProducts, getCategories } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const category = params.category || 'all';
  const page = parseInt(params.page || '1');
  const limit = 12;
  const skip = (page - 1) * limit;

  // Fetch products and categories in parallel
  const [productsData, categories] = await Promise.all([
    getProducts(limit, skip, category),
    getCategories(),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">All Products</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-1/4">
          <CategoryFilter categories={categories} currentCategory={category} />
          
          <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
            <h3 className="font-bold text-lg mb-4">Product Stats</h3>
            <p className="text-gray-600">Total Products: {productsData.total}</p>
            <p className="text-gray-600">Showing: {productsData.products.length}</p>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="lg:w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productsData.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center space-x-4 mt-12">
            {page > 1 && (
              <a
                href={`/products?category=${category}&page=${page - 1}`}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Previous
              </a>
            )}
            
            <span className="font-semibold">
              Page {page} of {Math.ceil(productsData.total / limit)}
            </span>
            
            {page < Math.ceil(productsData.total / limit) && (
              <a
                href={`/products?category=${category}&page=${page + 1}`}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Next
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}