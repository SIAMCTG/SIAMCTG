import React from "react";
import { Shield, Headphones, DollarSign } from "lucide-react";

const FooterBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: "Secured Payment",
      subtitle: "100% secured payment"
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      subtitle: "Quick response 24/7"
    },
    {
      icon: DollarSign,
      title: "Money-Back Guarantee",
      subtitle: "Worry-free shopping"
    }
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {badges.map((badge, index) => {
            const IconComponent = badge.icon;
            return (
              <div key={index} className="flex items-center justify-center space-x-4">
                <div className="bg-red-100 p-3 rounded-full">
                  <IconComponent className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {badge.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{badge.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FooterBadges;