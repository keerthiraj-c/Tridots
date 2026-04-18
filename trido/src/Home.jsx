import React from 'react';
import productImg1 from './assets/img1.jpg';
import productImg2 from './assets/img2.jpg';
import productImg3 from './assets/img3.jpg';
import productImg6 from './assets/img6.jpg';
import productImg5 from './assets/img5.jpg';
import productImg7 from './assets/img7.jpg';

const Home = () => {
  return (
    <>
      {/* HERO BANNER */}
      {/* <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-12">

        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

          <div className="max-w-md">

            <div className="flex items-center gap-2 mb-4">

              <span className="text-3xl"></span>

    <span className="font-semibold">Music</span>
            </div>
            <h2 className="text-5xl font-bold leading-tight">Millions of songs.<br />One month on us.</h2>


            <p className="mt-6 text-xl">Try it today →</p>
          </div>
          <div className="hidden lg:block">

            <img 
              src={productImg7}
              alt="hero" 
              className="rounded-2xl shadow-2xl" 
            />
          </div>
        </div>
      </div> */}

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="border rounded-xl overflow-hidden">
             <img src={productImg1}  alt="hotspots" className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="text-red-600 font-semibold">HOTSPOTS</p>
              <h3 className="font-bold mt-1">Luxury hotspots: 5 most expensive high streets in the..</h3>
            </div>
          </div>

          <div className="border rounded-xl overflow-hidden">
            <img src={productImg2} alt="ai" className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="text-red-600 font-semibold">AI</p>
              <h3 className="font-bold mt-1">5 ways to leverage the power of ChatGPT in retail</h3>
            </div>
          </div>

          <div className="border rounded-xl overflow-hidden">
            <img src={productImg3} alt="shipping" className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="text-red-600 font-semibold">SHIPPING</p>
              <h3 className="font-bold mt-1">Reliance to open 250 Azorte stores in 2-3 years</h3>
            </div>
          </div>
        </div>

        {/* Rahul Gandhi Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="relative">
            <img src={productImg6} alt="rahul" className="rounded-2xl w-full" />
            <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-1 text-sm font-bold rounded">IN FOCUS</div>
            <div className="absolute bottom-6 left-6 text-white">
              <h2 className="text-3xl font-bold">Rahul Gandhi In Manipur: Chopper Ride After Women Protesters Surround Car</h2>
            </div>
          </div>

          {/* Latest News */}
          <div>
            <h2 className="text-2xl font-bold mb-6 border-b-2 border-red-600 pb-2 inline-block">Latest News</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <img src={productImg2} className="rounded-lg w-40 h-24 object-cover" />
                <div>
                  <h3 className="font-semibold">Unwrapping the Archies' reinvention plan</h3>
                  <p className="text-sm text-gray-600 mt-2">Retail transformation strategy revealed</p>
                </div>
              </div>
              <div className="flex gap-4">
                <img src={productImg5} className="rounded-lg w-40 h-24 object-cover" />
                <div>
                  <h3 className="font-semibold">How AI is enhancing stores</h3>
                  <p className="text-sm text-gray-600 mt-2">Smart retail technologies taking over</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;

