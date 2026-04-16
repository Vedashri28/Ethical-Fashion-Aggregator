import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 px-8 mt-16 text-xs uppercase tracking-widest">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold mb-4">Help</h4>
          <ul className="space-y-3 text-gray-600">
            <li><a href="#" className="hover:text-black">Shop at EcoWear.com</a></li>
            <li><a href="#" className="hover:text-black">Product</a></li>
            <li><a href="#" className="hover:text-black">Payment</a></li>
            <li><a href="#" className="hover:text-black">Shipping</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Follow Us</h4>
          <ul className="space-y-3 text-gray-600">
            <li><a href="#" className="hover:text-black">Instagram</a></li>
            <li><a href="#" className="hover:text-black">Facebook</a></li>
            <li><a href="#" className="hover:text-black">Twitter</a></li>
            <li><a href="#" className="hover:text-black">Pinterest</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Company</h4>
          <ul className="space-y-3 text-gray-600">
            <li><a href="#" className="hover:text-black">About Us</a></li>
            <li><a href="#" className="hover:text-black">Sustainability</a></li>
            <li><a href="#" className="hover:text-black">Work with Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Newsletter</h4>
          <p className="text-gray-600 mb-4 lowercase normal-case tracking-normal">Subscribe to get the latest updates on sustainable fashion.</p>
          <div className="flex border-b border-black">
            <input type="email" placeholder="ENTER YOUR EMAIL" className="w-full py-2 bg-transparent focus:outline-none placeholder-gray-400" />
            <button className="font-bold hover:text-gray-500">JOIN</button>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-400 normal-case tracking-normal">
        <p>&copy; 2026 EcoWear Aggregator. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
