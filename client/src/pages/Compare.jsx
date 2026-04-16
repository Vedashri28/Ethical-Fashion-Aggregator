import React, { useState } from 'react';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import SustainabilityProgress from '../components/SustainabilityProgress';
import { X } from 'lucide-react';

const Compare = () => {
  // Hardcoded for demo purposes as requested. 
  // In a real app we would use Context API.
  const [compareItems, setCompareItems] = useState([products[0], products[1]]);

  const removeProduct = (id) => {
    setCompareItems(compareItems.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-widest">Compare Index</h1>
        <p className="text-sm text-gray-500 mt-2">Transparent insights into your choices.</p>
      </div>

      {compareItems.length === 0 ? (
        <div className="text-center py-20 uppercase tracking-widest text-sm">
          <p className="mb-4">No products selected for comparison.</p>
          <Link to="/products" className="border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">
            Return to Collection
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="w-1/4 p-4 border-b border-black text-left text-xs uppercase tracking-widest text-gray-500">
                  Features
                </th>
                {compareItems.map(item => (
                  <th key={item.id} className="w-1/4 p-4 border-b border-black text-center relative">
                    <button 
                      onClick={() => removeProduct(item.id)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
                    >
                      <X size={16} />
                    </button>
                    <img src={item.image} alt={item.name} className="w-32 h-40 object-cover mx-auto mb-4 bg-gray-100" />
                    <Link to={`/product/${item.id}`} className="text-xs font-bold uppercase tracking-widest hover:underline">
                      {item.name}
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">${item.price.toFixed(2)}</p>
                  </th>
                ))}
                {/* Empty columns to maintain layout if less than 3 items */}
                {Array.from({ length: 3 - compareItems.length }).map((_, i) => (
                  <th key={`empty-${i}`} className="w-1/4 p-4 border-b border-black text-center">
                    <div className="w-32 h-40 bg-gray-50 mx-auto flex items-center justify-center border border-dashed border-gray-300">
                      <Link to="/products" className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-black">
                        Add Product
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-6 border-b border-gray-200 text-xs font-bold uppercase tracking-widest bg-gray-50">Score</td>
                {compareItems.map(item => (
                  <td key={item.id} className="p-6 border-b border-gray-200">
                    <SustainabilityProgress score={item.sustainabilityScore} />
                  </td>
                ))}
                {Array.from({ length: 3 - compareItems.length }).map((_, i) => (
                  <td key={`empty-row-1-${i}`} className="p-6 border-b border-gray-200"></td>
                ))}
              </tr>
              <tr>
                <td className="p-6 border-b border-gray-200 text-xs font-bold uppercase tracking-widest bg-gray-50">Impact</td>
                {compareItems.map(item => (
                  <td key={item.id} className="p-6 border-b border-gray-200 text-sm tracking-wider text-center">
                    {item.carbonFootprint}
                  </td>
                ))}
                {Array.from({ length: 3 - compareItems.length }).map((_, i) => (
                  <td key={`empty-row-2-${i}`} className="p-6 border-b border-gray-200"></td>
                ))}
              </tr>
              <tr>
                <td className="p-6 border-b border-gray-200 text-xs font-bold uppercase tracking-widest bg-gray-50">Materials</td>
                {compareItems.map(item => (
                  <td key={item.id} className="p-6 border-b border-gray-200 text-sm tracking-wider text-center">
                    {item.materials}
                  </td>
                ))}
                {Array.from({ length: 3 - compareItems.length }).map((_, i) => (
                  <td key={`empty-row-3-${i}`} className="p-6 border-b border-gray-200"></td>
                ))}
              </tr>
              <tr>
                <td className="p-6 border-b border-gray-200 text-xs font-bold uppercase tracking-widest bg-gray-50">Origin</td>
                {compareItems.map(item => (
                  <td key={item.id} className="p-6 border-b border-gray-200 text-sm tracking-wider text-center">
                    {item.location}
                    <div className="text-xs text-gray-500 mt-1">{item.workerConditions}</div>
                  </td>
                ))}
                {Array.from({ length: 3 - compareItems.length }).map((_, i) => (
                  <td key={`empty-row-4-${i}`} className="p-6 border-b border-gray-200"></td>
                ))}
              </tr>
              <tr>
                <td className="p-6 border-b border-black text-xs font-bold uppercase tracking-widest bg-gray-50">Certifications</td>
                {compareItems.map(item => (
                  <td key={item.id} className="p-6 border-b border-black">
                    <div className="flex flex-wrap justify-center gap-2">
                      {item.certifications?.map((cert, md) => (
                        <span key={md} className="border border-black px-2 py-1 text-[9px] uppercase font-bold tracking-widest">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
                {Array.from({ length: 3 - compareItems.length }).map((_, i) => (
                  <td key={`empty-row-5-${i}`} className="p-6 border-b border-black"></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Compare;
