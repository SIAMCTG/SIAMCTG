import React, { useState } from "react";
import { Star, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { mockServices } from "../mock/mockData";
import { useToast } from "../hooks/use-toast";

const ServicesSection = () => {
  const [cart, setCart] = useState([]);
  const { toast } = useToast();

  const addToCart = (service) => {
    setCart([...cart, service]);
    toast({
      title: "Added to cart",
      description: `${service.title} has been added to your cart.`,
    });
  };

  const renderStars = (rating, count = 0) => {
    if (rating === 0) return null;
    
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= rating
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-300"
          }`}
        />
      );
    }
    return (
      <div className="flex items-center space-x-1 mb-2">
        <div className="flex">{stars}</div>
        <span className="text-sm text-gray-600">({count})</span>
      </div>
    );
  };

  const formatPrice = (price) => {
    return `${price.toLocaleString()}.00৳`;
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের সেবা সমূহ</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockServices.map((service) => (
            <Card key={service.id} className="relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              {service.discount > 0 && (
                <Badge className="absolute top-3 left-3 z-10 bg-red-500 hover:bg-red-600 text-white">
                  -{service.discount}%
                </Badge>
              )}
              
              <div className="relative">
                <img
                  src={`https://via.placeholder.com/300x300/E5E7EB/374151?text=${encodeURIComponent(service.title.split(' ').slice(0, 2).join(' '))}`}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <CardContent className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem]">
                  {service.title}
                </h3>

                {renderStars(service.rating, service.ratingCount)}

                <div className="mb-4">
                  {service.priceRange ? (
                    <p className="text-gray-900 font-bold text-lg">
                      {service.priceRange}
                    </p>
                  ) : (
                    <div className="flex items-center space-x-2">
                      {service.originalPrice > 0 && service.originalPrice !== service.currentPrice && (
                        <span className="text-gray-500 line-through text-sm">
                          {formatPrice(service.originalPrice)}
                        </span>
                      )}
                      <span className="text-gray-900 font-bold text-lg">
                        {service.currentPrice === 0 ? "Free" : formatPrice(service.currentPrice)}
                      </span>
                    </div>
                  )}
                </div>

                <Button 
                  className="w-full bg-red-500 hover:bg-red-600 text-white transition-colors duration-300"
                  onClick={() => addToCart(service)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {service.priceRange ? "Select options" : "Add to cart"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
          >
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;