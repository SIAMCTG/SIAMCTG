import React, { useState } from "react";
import { Search, User, ShoppingCart, Menu } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div>
      {/* Top Banner */}
      <div className="bg-red-500 text-white text-center py-2 text-sm font-medium">
        Need Help? Hotline: 01842-255811
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold">
                <span className="text-black">LINKIN-</span>
                <span className="text-red-500">TECH</span>
              </div>
            </div>

            {/* Navigation Menu - Desktop */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-red-500 font-medium hover:text-red-600 transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-red-500 transition-colors">
                Shop
              </a>
              <a href="#" className="text-gray-700 hover:text-red-500 transition-colors">
                Blog
              </a>
              <a href="#" className="text-gray-700 hover:text-red-500 transition-colors">
                Contact
              </a>
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="p-2">
                <Search className="h-5 w-5 text-gray-600" />
              </Button>
              
              <Button variant="ghost" size="sm" className="p-2">
                <User className="h-5 w-5 text-gray-600" />
              </Button>
              
              <Button variant="ghost" size="sm" className="relative p-2">
                <ShoppingCart className="h-5 w-5 text-gray-600" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>

              {/* Mobile Menu Button */}
              <Button variant="ghost" size="sm" className="md:hidden p-2">
                <Menu className="h-5 w-5 text-gray-600" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;