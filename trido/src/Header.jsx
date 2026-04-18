import React from 'react';

const Header = () => {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top row */}
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-4">
            <button className="text-xl text-gray-600">&#9776;</button>
            <h1 className="text-2xl font-bold">
              <span className="text-black">India</span>
              <span className="text-red-600">Retailing</span>
              <span className="text-red-600">.com</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search here..."
                className="pl-8 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-red-500 w-52"
              />
              <span className="absolute left-2.5 top-2.5 text-gray-400 text-sm">🔍</span>
            </div>
            <button className="bg-red-600 text-white px-5 py-2 text-sm font-bold tracking-wide">
              SUBSCRIBE
            </button>
            <button className="border border-gray-700 px-5 py-2 text-sm font-semibold">
              SIGN IN
            </button>
          </div>
        </div>

        {/* Main nav */}
        <nav className="flex items-center gap-6 border-t pt-2 pb-2 text-sm font-medium">
          <a href="#" className="text-red-600 font-bold">Home</a>
          <a href="#" className="hover:text-red-600">Categories</a>
          <a href="#" className="hover:text-red-600">IR Prime</a>
          <a href="#" className="hover:text-red-600">Events</a>
          <a href="#" className="hover:text-red-600">Bookstore</a>
          <a href="#" className="hover:text-red-600">Newsletter</a>
          <a href="#" className="hover:text-red-600">Video</a>
          <span className="ml-auto text-gray-500 text-xs">☁️ Saturday, 17 April 2026</span>
        </nav>
      </div>

      {/* Sub-nav categories */}
      <div className="border-t overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 flex gap-4 py-2 text-xs text-gray-600 whitespace-nowrap">
          <a href="#" className="hover:text-red-600">Fashion &amp; Lifestyle</a>
          <span className="text-gray-300">·</span>
          <a href="#" className="hover:text-red-600">Beauty &amp; Wellness</a>
          <span className="text-gray-300">·</span>
          <a href="#" className="hover:text-red-600">Food &amp; Beverage</a>
          <span className="text-gray-300">·</span>
          <a href="#" className="hover:text-red-600">Consumer Durables &amp; IT</a>
          <span className="text-gray-300">·</span>
          <a href="#" className="hover:text-red-600">Entertainment</a>
          <span className="text-gray-300">·</span>
          <a href="#" className="hover:text-red-600">Home Decor &amp; Furnishing</a>
          <span className="text-gray-300">·</span>
          <a href="#" className="hover:text-red-600">Specialty Retail</a>
        </div>
      </div>
    </header>
  );
};

export default Header;

