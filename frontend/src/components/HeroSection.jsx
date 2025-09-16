import React from "react";
import { Button } from "./ui/button";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Illustration */}
          <div className="hidden lg:block">
            <div className="w-full h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">SEO</span>
                </div>
                <p className="text-gray-600 text-sm">Analytics & Growth</p>
              </div>
            </div>
          </div>

          {/* Center Content */}
          <div className="text-center">
            <h2 className="text-lg text-gray-600 mb-2">রিসেলার প্রাইসে অর্ডার করুন</h2>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
              এস ই ও সার্ভিসেস
            </h1>
            <Button 
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105"
            >
              সব সার্ভিস দেখুন
            </Button>
          </div>

          {/* Right Illustration */}
          <div className="hidden lg:block">
            <div className="w-full h-80 bg-gradient-to-bl from-orange-100 to-red-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">RANK</span>
                </div>
                <p className="text-gray-600 text-sm">Search Rankings</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;