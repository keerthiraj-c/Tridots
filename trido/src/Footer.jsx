// Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-xl mb-4">IndiaRetailing</h3>
          <p className="text-sm">Leading retail intelligence platform in India</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Categories</h4>
          <ul className="space-y-2 text-sm">
            <li>Fashion & Lifestyle</li>
            <li>Food & Beverage</li>
            <li>Consumer Durables</li>
            <li>Retail Tech</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Connect</h4>
          <p className="text-sm">Subscribe to our newsletter</p>
          <div className="mt-3 flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-gray-800 px-4 py-2 rounded-l-lg focus:outline-none" 
            />
            <button className="bg-red-600 px-6 rounded-r-lg">→</button>
          </div>
        </div>
      </div>
      <div className="text-center text-xs mt-12 border-t border-gray-800 pt-6">
        © 2026 IndiaRetailing.com • All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;