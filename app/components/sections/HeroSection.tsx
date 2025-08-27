"use client";

import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";

export default function EverestBaseCampTrek() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-purple-100 via-blue-200 to-green-200 text-black">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header Section */}
        <div className="text-left mb-12">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-4">
            14-Day{" "}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent font-bold">
              Everest
            </span>{" "}
            <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent font-bold">
              Base
            </span>{" "}
            <span className="bg-gradient-to-r from-yellow-500 to-green-500 bg-clip-text text-transparent font-bold">
              Camp
            </span>{" "}
            Trek From $2,499
          </h1>
          <p className=" text-black mb-6 text-sm md:text-base">
            Guided by local experts • All-inclusive • Flexible dates
          </p>

          {/* Buttons */}
         <div className="flex gap-4 justify-center sm:justify-start items-center mb-12 flex-nowrap">
  <button className="px-6 py-3 bg-gradient-to-b from-red-600 to-green-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transform transition-all duration-200 flex items-center gap-2 whitespace-nowrap">
    Enquire on WhatsApp
  </button>

  <button className="px-6 py-3 text-red-600 font-semibold rounded-lg border-2 border-red-600 hover:bg-red-600 hover:text-white shadow-lg hover:scale-105 transform transition-all duration-200 flex items-center gap-2 whitespace-nowrap">
    Book Your Trek
  </button>
</div>

        </div>

        {/* Trek Image Slider */}
        <div className="h-[500px] rounded-2xl mb-12 overflow-hidden relative">
          <Slide
            autoplay
            duration={3000}
            transitionDuration={500}
            infinite={true} // 🔥 Makes the slider repeat forever
            arrows={true}
           prevArrow={
  <button className="absolute left-4 top-1/2 -translate-y-1/2 
    bg-white/70 hover:bg-white 
    w-10 h-10 flex items-center justify-center 
    rounded-full shadow-lg text-xl z-10">
    🡨
  </button>
}
nextArrow={
  <button className="absolute right-4 top-1/2 -translate-y-1/2 
    bg-white/70 hover:bg-white 
    w-10 h-10 flex items-center justify-center 
    rounded-full shadow-lg text-xl z-10">
    🡪
  </button>
}

          >
            {["/img1.png", "/img 2.png", "/img3.png"].map((src, index) => (
              <div key={index} className="w-full h-[500px]">
                <img
                  src={src}
                  alt={`Trek ${index + 1}`}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            ))}
          </Slide>
        </div>


{/* Trust Indicators */}
<div className="flex justify-center gap-4 sm:gap-8 text-gray-600 mb-6 flex-wrap">
  {/* Google Reviews */}
  <div className="flex flex-col sm:flex-row items-center text-center sm:text-left min-w-[80px]">
    <span className="text-yellow-500 text-lg sm:mr-2">⭐</span>
    <div className="flex flex-col sm:flex-row items-center">
      <span className="text-sm md:text-base font-semibold">4.9</span>
      <a
        href=""
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm md:text-base sm:ml-1 hover:underline"
      >
        Google Reviews
      </a>
    </div>
  </div>

  {/* Years of Experience */}
  <div className="flex flex-col sm:flex-row items-center text-center sm:text-left min-w-[80px]">
    <span className="text-blue-500 text-lg sm:mr-2">👥</span>
    <div className="flex flex-col sm:flex-row items-center">
      <span className="text-sm md:text-base font-semibold">15+</span>
      <span className="text-sm md:text-base sm:ml-1">Years Experience</span>
    </div>
  </div>

  {/* Licensed Guides */}
  <div className="flex flex-col sm:flex-row items-center text-center sm:text-left min-w-[80px]">
    <span className="text-green-500 text-lg sm:mr-2">😊</span>
    <div className="flex flex-col sm:flex-row items-center">
      <span className="text-sm md:text-base font-semibold">1000+</span>
      <span className="text-sm md:text-base sm:ml-1">Happy Clients</span>
    </div>
  </div>
</div>




        {/* Quick Highlights Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-6">Quick Highlights</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-green-500 mt-1 text-lg">✓</span>
              <span className="text-sm md:text-base">
                All meals, flights & permits included
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-500 mt-1 text-lg">✓</span>
              <span className="text-sm md:text-base">
                Flexible departure dates
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-500 mt-1 text-lg">✓</span>
              <span className="text-sm md:text-base">
                Daily guided treks with expert sherpas
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-500 mt-1 text-lg">✓</span>
              <span className="text-sm md:text-base">
                Free airport transfers in Kathmandu
              </span>
            </div>
          </div>
        </div>

        {/* Itinerary & Pricing Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-6">Itinerary & Pricing</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4">
            {/* Standard */}
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg flex-1 min-w-[250px] flex justify-center">
              <div className="text-center">
                <h3 className="font-bold text-lg mb-2">Standard</h3>
                <div className="text-2xl font-bold text-gray-800 mb-4">
                  $2,499
                </div>
                <button className="px-8 py-4 bg-gradient-to-b from-red-600 to-green-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transform transition-all duration-200 flex items-center gap-2">
                  Enquire now
                </button>
              </div>
            </div>

            {/* Deluxe */}
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg flex-1 min-w-[250px] flex justify-center">
              <div className="text-center">
                <h3 className="font-bold text-lg mb-2">Deluxe</h3>
                <div className="text-2xl font-bold text-gray-800 mb-4">
                  $3,199
                </div>
                <button className="px-8 py-4 bg-gradient-to-b from-red-600 to-green-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transform transition-all duration-200 flex items-center gap-2">
                  Enquire now
                </button>
              </div>
            </div>

            {/* Private */}
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg flex-1 min-w-[250px] flex justify-center">
              <div className="text-center">
                <h3 className="font-bold text-lg mb-2">Private</h3>
                <div className="text-2xl font-bold text-gray-800 mb-4">
                  $3,999
                </div>
                <button className="px-8 py-4 bg-gradient-to-b from-red-600 to-green-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transform transition-all duration-200 flex items-center gap-2">
                  Enquire now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="flex flex-wrap  gap-12">
          <div className="flex-1 min-w-[300px] space-y-8">
            <h2 className="text-4xl font-bold mb-6">Social Proof</h2>

            {/* Trek Image */}
            <div className="h-100 rounded-2xl mb-12 overflow-hidden">
              <img
                src="/img 2.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg text-center ">
              <h2 className="text-3xl font-bold mb-4">
                Start Planning Your Trip Today
              </h2>
              <button className="px-12 py-4 bg-gradient-to-b from-red-600 to-green-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transform transition-all duration-200">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
