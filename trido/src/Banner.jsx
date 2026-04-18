import React from 'react';
import productImg7 from './assets/img7.jpg';

const Banner = () => {
  return (
    <div className="px-4 lg:px-10">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-8 rounded-2xl">
        
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          
          <div className="max-w-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl"></span>
              <span className="font-semibold text-sm">Music</span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight">
              Millions of songs.<br />One month on us.
            </h2>

            <p className="mt-5 text-base">Try it today →</p>
          </div>

          <div className="hidden lg:block">
            <img
              src={productImg7}
              alt="hero"
              className="rounded-2xl shadow-2xl h-32 object-contain"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Banner;