import React from "react";
import { Star } from "lucide-react";
import { mockTrustpilotData } from "../mock/mockData";

const TrustpilotSection = () => {
  const { rating, reviewCount, companyName } = mockTrustpilotData;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= rating
              ? "text-green-500 fill-green-500"
              : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
          {/* Trustpilot Logo and Info */}
          <div className="flex items-center space-x-4">
            <div className="bg-green-600 text-white px-3 py-1 rounded text-sm font-bold">
              Trustpilot
            </div>
            <div>
              <div className="flex items-center space-x-1 mb-1">
                {renderStars(rating)}
                <span className="text-gray-700 font-semibold ml-2">{rating}</span>
              </div>
              <p className="text-sm text-gray-600">
                {reviewCount} reviews for {companyName}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors">
              Write a review
            </button>
            <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded text-sm font-medium transition-colors">
              Visit website
            </button>
          </div>
        </div>

        {/* Additional Trust Info */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Companies on Trustpilot can't offer incentives or pay to hide any reviews.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TrustpilotSection;