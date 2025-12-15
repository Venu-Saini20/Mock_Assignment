import React from "react";
import { ShoppingCart } from "lucide-react";
export const Navbar = () => {
  return (
    <div>
      <nav className="w-full bg-white shadow-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">MyLogo</h1>

          <ul className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
            <li className="hover:text-blue-600 cursor-pointer">Home</li>
            <li className="hover:text-blue-600 cursor-pointer">Product</li>
            <li className="hover:text-blue-600 cursor-pointer">Dashboard</li>
            <li className="hover:text-blue-600 cursor-pointer">Contact</li>
          </ul>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 rounded-full hover:bg-gray-200 transition">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};
