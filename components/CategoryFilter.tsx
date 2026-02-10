// components/CategoryFilter.tsx
'use client';

import { useRouter } from 'next/navigation';

interface CategoryFilterProps {
  categories: string[];
  currentCategory: string;
}

export default function CategoryFilter({ categories, currentCategory }: CategoryFilterProps) {
  const router = useRouter();

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams();
    if (category !== 'all') {
      params.set('category', category);
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="font-bold text-lg mb-4">Categories</h3>
      <div className="space-y-2">
        <button
          onClick={() => handleCategoryChange('all')}
          className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
            currentCategory === 'all'
              ? 'bg-blue-600 text-white'
              : 'hover:bg-gray-100'
          }`}
        >
          All Products
        </button>
        
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
              currentCategory === category
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-100'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}