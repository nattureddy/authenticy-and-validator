
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">About CIPHER</h3>
          <p className="text-gray-400 text-sm">
            CIPHER is an AI + Blockchain powered academic certificate verification platform. Trusted by institutions across India for instant and secure certificate validation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>
              <a href="/" className="hover:text-white transition">Home</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition">Contact Us</a>
            </li>
            <li>
              <a href="/colleges" className="hover:text-white transition">Partner Colleges</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>
          <p className="text-gray-400 text-sm">Email: support@cipher.com</p>
          <p className="text-gray-400 text-sm">Phone: +91 9347316441</p>
          <p className="text-gray-400 text-sm">Address: St. Martin's Engineering College, Hyderabad, India</p>
        </div>
      </div>

      <div className="bg-gray-800 text-gray-400 text-center py-4 text-sm">
        &copy; 2025 CIPHER. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
