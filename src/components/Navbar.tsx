import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser, FaBars, FaTimes } from "react-icons/fa";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Swensens Logo" className="h-10 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-gray-700 hover:text-red-600 font-medium">หน้าแรก</Link>
          <Link to="/menu" className="text-gray-700 hover:text-red-600 font-medium">เมนู</Link>
          <Link to="/promo" className="text-gray-700 hover:text-red-600 font-medium">โปรโมชั่น</Link>
          <Link to="/store" className="text-gray-700 hover:text-red-600 font-medium">สาขา</Link>
        </nav>

        {/* Right side icons */}
        <div className="flex items-center space-x-4">
          {/* Cart */}
          <button className="relative">
            <FaShoppingCart className="h-5 w-5 text-gray-700" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1.5 rounded-full">2</span>
          </button>

          {/* User */}
          <button>
            <FaUser className="h-5 w-5 text-gray-700" />
          </button>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col space-y-2 p-4">
            <li><Link to="/" className="block text-gray-700 hover:text-red-600">หน้าแรก</Link></li>
            <li><Link to="/menu" className="block text-gray-700 hover:text-red-600">เมนู</Link></li>
            <li><Link to="/promo" className="block text-gray-700 hover:text-red-600">โปรโมชั่น</Link></li>
            <li><Link to="/store" className="block text-gray-700 hover:text-red-600">สาขา</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
