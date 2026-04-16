import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';

const ProductListing = () => {
  const [minScore, setMinScore] = useState(0);
  const [sortBy, setSortBy] = useState('featured');

  // Filter & Sort Logic
  let filteredProducts = products.filter(p => p.sustainabilityScore >= minScore);

  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'score-desc') {
    filteredProducts.sort((a, b) => b.sustainabilityScore - a.sustainabilityScore);
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold uppercase tracking-widest">New Collection</h1>
        <p className="text-sm text-gray-500 mt-2">{filteredProducts.length} items purely crafted with respect.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <FilterSidebar setSortBy={setSortBy} minScore={minScore} setMinScore={setMinScore} />
        
        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center text-gray-500 py-20 uppercase tracking-widest text-sm">
              No products found matching your ethical criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
