import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import SustainabilityProgress from '../components/SustainabilityProgress';
import { Leaf, Ruler, Factory, MapPin } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState('materials');

  if (!product) return <div className="p-20 text-center text-xl uppercase tracking-widest">Product not found.</div>;

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-10 flex flex-col md:flex-row gap-12">
      {/* Scrollable Left: Image */}
      <div className="flex-1">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-[80vh] object-cover object-center bg-gray-100"
        />
      </div>

      {/* Sticky Right: Details */}
      <div className="flex-1 md:sticky md:top-24 md:h-[calc(100vh-6rem)] overflow-y-auto hide-scrollbar pb-20">
        <h1 className="text-2xl font-bold uppercase tracking-widest mb-2">{product.name}</h1>
        <p className="text-lg mb-8 tracking-wider">${product.price.toFixed(2)}</p>

        <button className="w-full bg-black text-white py-4 uppercase text-sm font-bold tracking-widest hover:bg-neutral-800 transition-colors mb-12">
          Add to Bag
        </button>

        {/* Sustainability Deep Dive */}
        <div className="border-t border-black pt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 mb-6">
            <Leaf size={18} /> Sustainability Impact
          </h2>
          
          <div className="mb-8 pl-6 border-l-2 border-black">
            <SustainabilityProgress score={product.sustainabilityScore} />
          </div>

          <div className="mb-8">
            <h3 className="text-xs uppercase font-bold text-gray-500 mb-2">Carbon Footprint</h3>
            <p className="text-sm tracking-wider">{product.carbonFootprint}</p>
          </div>

          <div className="mb-8">
            <h3 className="text-xs uppercase font-bold text-gray-500 mb-2 flex items-center gap-2">
              <Ruler size={14}/> Certifications
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.certifications?.map((cert, md) => (
                <span key={md} className="border border-black px-3 py-1 text-[10px] uppercase font-bold tracking-widest">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Know Your Product Accordion-like Tabs */}
        <div className="border-t border-black pt-8">
          <h2 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">
            Know Your Product
          </h2>
          
          <div className="flex gap-6 border-b border-gray-200 mb-6 text-xs uppercase tracking-widest font-bold text-gray-400">
            <button 
              className={`pb-2 transition-colors ${activeTab === 'materials' ? 'text-black border-b-2 border-black' : 'hover:text-black'}`}
              onClick={() => setActiveTab('materials')}
            >
              Materials
            </button>
            <button 
              className={`pb-2 transition-colors ${activeTab === 'origin' ? 'text-black border-b-2 border-black' : 'hover:text-black'}`}
              onClick={() => setActiveTab('origin')}
            >
              Origin
            </button>
          </div>

          <div className="min-h-[100px] text-sm tracking-wider leading-relaxed">
            {activeTab === 'materials' && (
              <p>{product.materials}</p>
            )}
            {activeTab === 'origin' && (
              <div className="space-y-4">
                <p className="flex items-center gap-2">
                  <MapPin size={16} /> Made in {product.location}
                </p>
                <p className="flex items-start gap-2">
                  <Factory size={16} className="mt-1" /> {product.workerConditions}
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
