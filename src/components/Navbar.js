import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ isLoggedIn, handleLogout }) => {
  const navigate = useNavigate();

  return (
    <nav className="bg-gray-900 text-white shadow-xl border-b border-orange-500/30 px-6 py-4 flex justify-between items-center">
      <h1 
        className="font-bold text-2xl cursor-pointer text-orange-400 drop-shadow-md" 
        onClick={() => navigate("/")}
      >
        <i className="fas fa-fingerprint mr-2"></i>CIPHER
      </h1>
      <div className="flex gap-6 items-center text-sm md:text-base">
        {/* Themed Navigation Links */}
        <Link to="/" className="text-gray-300 hover:text-orange-400 transition">
          Home
        </Link>
        <Link to="/colleges" className="text-gray-300 hover:text-orange-400 transition">
          Our Colleges
        </Link>
        <Link to="/contact" className="text-gray-300 hover:text-orange-400 transition">
          Contact Us
        </Link>

        {isLoggedIn ? (
          // Themed Logout Button (Red for action, Dark background)
          <button
            className="bg-red-700/80 px-4 py-2 rounded-full hover:bg-red-600 transition font-semibold text-sm shadow-md"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          // Themed Login Button (Orange Gradient Accent)
          <Link 
            to="/login" 
            className="bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 px-4 py-2 rounded-full font-bold hover:from-orange-400 hover:to-amber-300 transition text-sm shadow-md transform hover:scale-105"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
