import React from 'react';

const FilterSidebar = ({ setSortBy, setMinScore, minScore }) => {
  return (
    <div className="w-full md:w-64 pr-8 border-b md:border-b-0 md:border-r border-gray-200 mb-8 md:mb-0">
      <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Filters</h3>
      
      {/* Sort Section */}
      <div className="mb-8">
        <h4 className="text-xs uppercase font-bold text-gray-500 mb-3">Sort By</h4>
        <select 
          className="w-full border-none bg-gray-50 text-xs p-2 uppercase tracking-wider outline-none cursor-pointer"
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="score-desc">Sustainability Score</option>
        </select>
      </div>

      {/* Sustainability Filter */}
      <div className="mb-8">
        <h4 className="text-xs uppercase font-bold text-gray-500 mb-3">Min. Eco Score</h4>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={minScore}
          onChange={(e) => setMinScore(Number(e.target.value))}
          className="w-full bg-black accent-black"
        />
        <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-bold">
          <span>0</span>
          <span>{minScore}+</span>
          <span>100</span>
        </div>
      </div>

      {/* Certifications (Static for UI) */}
      <div className="mb-8">
        <h4 className="text-xs uppercase font-bold text-gray-500 mb-3">Certifications</h4>
        <div className="space-y-3 text-xs tracking-wider">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-black w-4 h-4" /> Organic Cotton
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-black w-4 h-4" /> Fair Trade
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-black w-4 h-4" /> Recycled
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-black w-4 h-4" /> Eco-Friendly
          </label>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
