import React from 'react';
import { products } from '../data/products';

export const ProductGrid = ({ setPage }) => {
  // Group products by category
  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <div className="bg-[#eaeded] min-h-screen pb-10">
      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        {Object.keys(groupedProducts).map((category) => (
          <div key={category} className="mb-8 bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold mb-4">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {groupedProducts[category].map((product) => (
                <div 
                  key={product.id} 
                  className="flex flex-col cursor-pointer group"
                  onClick={() => setPage({ type: 'product', id: product.id })}
                >
                  <div className="bg-gray-100 h-48 w-full flex items-center justify-center text-6xl rounded mb-2 group-hover:opacity-90 transition">
                    {product.image}
                  </div>
                  <h3 className="text-sm font-medium line-clamp-2 text-blue-600 group-hover:text-red-600 group-hover:underline">
                    {product.name}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <span className="text-yellow-500">{'★'.repeat(Math.round(product.rating))}</span>
                    <span className="ml-1 text-blue-500 hover:underline">{product.reviews}</span>
                  </div>
                  <div className="text-lg font-semibold mt-1">
                    ₹{product.price.toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
