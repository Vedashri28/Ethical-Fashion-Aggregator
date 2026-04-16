import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Sustainable Fashion Hero" 
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 flex flex-col items-center justify-center text-white text-center p-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6 drop-shadow-lg">Conscious Selection</h1>
          <p className="text-lg md:text-xl font-light mb-8 max-w-lg drop-shadow-md">Discover fashion that respects the planet and its people.</p>
          <Link to="/products" className="bg-white text-black px-8 py-4 uppercase text-sm font-bold tracking-widest hover:bg-black hover:text-white transition-colors duration-300">
            Shop the Collection
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-center text-2xl tracking-widest uppercase mb-12">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/products" className="group relative h-96 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Women" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-30 transition-all flex items-end p-8">
              <h3 className="text-white text-2xl font-bold uppercase tracking-widest">Women</h3>
            </div>
          </Link>
          <Link to="/products" className="group relative h-96 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Men" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-30 transition-all flex items-end p-8">
              <h3 className="text-white text-2xl font-bold uppercase tracking-widest">Men</h3>
            </div>
          </Link>
          <Link to="/products" className="group relative h-96 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1509319117193-57bab727e09d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Accessories" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-30 transition-all flex items-end p-8">
              <h3 className="text-white text-2xl font-bold uppercase tracking-widest">Accessories</h3>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
