// components/Footer.tsx
import { Package, Github, Twitter, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Package className="h-8 w-8" />
              <span className="text-2xl font-bold">ShopNext</span>
            </div>
            <p className="text-gray-400">
              Practice your Next.js skills with this e-commerce demo project.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-400 hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-gray-400 hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <a href="/products?category=smartphones" className="text-gray-400 hover:text-white transition-colors">
                  Smartphones
                </a>
              </li>
              <li>
                <a href="/products?category=laptops" className="text-gray-400 hover:text-white transition-colors">
                  Laptops
                </a>
              </li>
              <li>
                <a href="/products?category=fragrances" className="text-gray-400 hover:text-white transition-colors">
                  Fragrances
                </a>
              </li>
              <li>
                <a href="/products?category=groceries" className="text-gray-400 hover:text-white transition-colors">
                  Groceries
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Email">
                <Mail className="h-6 w-6" />
              </a>
            </div>
            
            <div className="mt-6">
              <h4 className="font-semibold mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-600 px-3 py-1 rounded-full text-xs">Next.js 14</span>
                <span className="bg-purple-600 px-3 py-1 rounded-full text-xs">TypeScript</span>
                <span className="bg-teal-600 px-3 py-1 rounded-full text-xs">Tailwind CSS</span>
                <span className="bg-green-600 px-3 py-1 rounded-full text-xs">App Router</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>This is a practice project using the DummyJSON API. Not a real e-commerce store.</p>
          <p className="mt-2 text-sm">Built with ❤️ for learning Next.js</p>
        </div>
      </div>
    </footer>
  );
}