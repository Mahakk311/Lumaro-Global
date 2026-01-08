"use client";

import { useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  image: string;
  badge?: string;
}

interface ProductShowcaseProps {
  title: string;
  products: Product[];
  showViewMore?: boolean;
}

export default function ProductShowcase({ title, products, showViewMore = true }: ProductShowcaseProps) {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-brown-900">{title}</h2>
          {showViewMore && (
            <button className="text-orange-600 hover:text-orange-700 font-semibold flex items-center">
              View more
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2 relative"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {product.badge && (
                <span className="absolute top-2 left-2 bg-yellow-500 text-brown-900 text-xs font-bold px-2 py-1 rounded z-10">
                  {product.badge}
                </span>
              )}
              <div className="aspect-square relative overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {hoveredProduct === product.id && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-full font-semibold transform transition-all">
                      Quick View
                    </button>
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs text-brown-600 mb-1">{product.category}</p>
                <h3 className="font-semibold text-brown-900 mb-2 line-clamp-2 min-h-[3rem]">{product.name}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-orange-600">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
