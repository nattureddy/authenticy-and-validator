import React, { useState } from "react";
// Components are defined internally to make this file self-contained and runnable.
// import Footer from "../components/Footer";
// import Navbar from "../components/Navbar";

// --- START: Component Definitions for a Self-Contained File (Themed Orange/Black) ---

// 1. Themed Navbar component
const Navbar = ({ isLoggedIn }) => {
  const NavLink = ({ to, children, className = "" }) => (
    <a 
      href={to}
      onClick={(e) => { e.preventDefault(); console.log(`MOCK NAVIGATION: Navigating to ${to}`); }}
      className={`hover:text-orange-400 transition ${className}`}
    >
      {children}
    </a>
  );
  const handleLogout = () => { 
    console.log("MOCK LOGOUT: User logged out."); 
  }; 
  return (
    <nav className="bg-gray-900 text-white shadow-xl border-b border-orange-500/30 px-6 py-4 flex justify-between items-center">
      <h1 
        className="font-bold text-2xl cursor-pointer text-orange-400" 
        onClick={() => NavLink({to: "/"})}
      >
        <i className="fas fa-fingerprint mr-2"></i>CIPHER
      </h1>
      <div className="flex gap-6 items-center text-sm md:text-base">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/colleges">Our Colleges</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>
        {isLoggedIn ? (
          <button
            className="bg-red-700/80 px-4 py-2 rounded-full hover:bg-red-600 transition font-semibold text-sm shadow-md"
            onClick={handleLogout} 
          >
            Logout
          </button>
        ) : (
          <NavLink 
            to="/login"
            className="bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 px-4 py-2 rounded-full font-bold hover:from-orange-400 hover:to-amber-300 transition text-sm shadow-md"
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
};

// 2. Themed Footer Component
const Footer = () => (
  <footer className="bg-gray-900 py-6 border-t border-gray-800 text-center">
    <div className="max-w-7xl mx-auto px-8">
      <p className="text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} CIPHER. All rights reserved. | Powered by AI & Blockchain.
      </p>
    </div>
  </footer>
);

// 3. Status Message Banner
const MessageBanner = ({ message, type }) => {
  const baseClasses = "p-4 rounded-xl text-center text-sm font-medium mb-6";
  const typeClasses = {
    success: "bg-green-900/50 text-green-300 border border-green-700",
    error: "bg-red-900/50 text-red-300 border border-red-700",
  };
  return (
    <div className={`${baseClasses} ${typeClasses[type] || typeClasses.success}`}>
      <i className={`fas fa-check-circle mr-2`}></i>
      {message}
    </div>
  );
};

// --- END: Component Definitions ---


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', message: '' }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this is where you'd send data to a backend.
    
    setSubmitStatus({
      type: "success",
      message: `Thank you, ${formData.name}! Your message has been received. We will respond to ${formData.email} soon.`,
    });

    // Reset the form after submission
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-200 font-sans">
      <Navbar isLoggedIn={false} />

      {/* Hero Section */}
      <section className="py-24 px-6 text-center bg-gray-900">
        <h1 className="text-5xl font-extrabold mb-4 text-white">
          Contact <span className="text-orange-400">Us</span>
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-400">
          Have questions or need assistance? Reach out to the CIPHER team and
          we will get back to you promptly.
        </p>
      </section>
      
      <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 w-full"></div>

      {/* Contact Form Section */}
      <section className="py-24 px-6 flex justify-center">
        <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 md:p-12 max-w-3xl w-full border border-gray-800">
          <h2 className="text-3xl font-bold text-white mb-8 text-center border-b pb-4 border-gray-700">
            <i className="fas fa-envelope text-orange-400 mr-2"></i>Get in Touch
          </h2>
          
          {submitStatus && <MessageBanner message={submitStatus.message} type={submitStatus.type} />}

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="bg-gray-800 text-gray-300 border border-gray-700 rounded-xl p-4 outline-none transition duration-200 focus:ring-2 focus:ring-orange-500/50"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="bg-gray-800 text-gray-300 border border-gray-700 rounded-xl p-4 outline-none transition duration-200 focus:ring-2 focus:ring-orange-500/50"
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="bg-gray-800 text-gray-300 border border-gray-700 rounded-xl p-4 outline-none transition duration-200 focus:ring-2 focus:ring-orange-500/50"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              className="bg-gray-800 text-gray-300 border border-gray-700 rounded-xl p-4 outline-none transition duration-200 focus:ring-2 focus:ring-orange-500/50"
              required
            ></textarea>

            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 font-bold px-8 py-4 rounded-full shadow-lg hover:from-orange-400 hover:to-amber-300 transform transition hover:scale-[1.01]"
            >
              <i className="fas fa-paper-plane mr-2"></i>Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-gray-900 py-16 px-6 border-t border-gray-800">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-orange-400">Need</span> Help?
          </h2>
          <p className="text-gray-400 text-lg">
            For technical support, suggestions, or inquiries about certificate verification, contact us at
          </p>
          <p className="mt-2 text-lg">
            <a href="mailto:support@cipher.com" className="font-bold text-orange-400 hover:text-orange-500 transition-colors">support@cipher.com</a>
          </p>
          <p className="mt-2 text-lg">
            Or call us at <span className="font-bold text-orange-400">+91-9347316441</span>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;