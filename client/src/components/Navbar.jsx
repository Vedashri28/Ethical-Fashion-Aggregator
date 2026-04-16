import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full bg-white z-50 border-b border-gray-100 flex items-center justify-between px-6 h-16">
      <div className="flex items-center gap-6 divide-x divide-black h-full">
        <button className="pr-6 hover:text-gray-500 transition-colors">
          <Menu size={24} strokeWidth={1.5} />
        </button>
        <div className="pl-6 font-bold text-2xl tracking-widest uppercase">
          <Link to="/">EcoWear</Link>
        </div>
      </div>
      
      <nav className="hidden md:flex gap-8 text-xs font-semibold tracking-widest uppercase">
        <Link to="/products" className="hover:underline underline-offset-4 decoration-2">New In</Link>
        <Link to="/products" className="hover:underline underline-offset-4 decoration-2">Collection</Link>
        <Link to="/products" className="hover:underline underline-offset-4 decoration-2">Sustain</Link>
        <Link to="/compare" className="text-gray-500 hover:text-black hover:underline underline-offset-4 decoration-2">Compare</Link>
      </nav>

      <div className="flex items-center gap-6">
        <button className="hover:text-gray-500 transition-colors">
          <Search size={22} strokeWidth={1.5} />
        </button>
        <div className="relative hover:text-gray-500 transition-colors cursor-pointer">
          <ShoppingBag size={22} strokeWidth={1.5} />
          <span className="absolute -bottom-1 -right-2 text-[10px] font-bold">0</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
