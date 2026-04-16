import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, BarChart2 } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="group relative flex flex-col">
      <Link to={`/product/${product.id}`} className="relative h-[600px] w-full overflow-hidden bg-gray-100 mb-4 block">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Eco Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.certifications?.slice(0, 2).map((cert, md) => (
            <span key={md} className="bg-white/90 text-black text-[10px] uppercase font-bold tracking-widest px-2 py-1">
              {cert}
            </span>
          ))}
        </div>

        {/* Hover Actions */}
        <div className="absolute bottom-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/80 backdrop-blur-sm flex justify-between items-center opacity-0 group-hover:opacity-100">
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-gray-600">
            <Plus size={16} /> Quick Add
          </button>
          <Link to="/compare" className="text-gray-500 hover:text-black">
            <BarChart2 size={18} />
          </Link>
        </div>
      </Link>
      
      <div className="flex justify-between items-start mt-2">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider mb-1">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="text-gray-500 text-xs">${product.price.toFixed(2)}</p>
        </div>
        <div className="flex items-center gap-1 bg-green-50 px-2 py-1">
          <span className="text-[10px] font-bold text-green-800">ECO {product.sustainabilityScore}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
