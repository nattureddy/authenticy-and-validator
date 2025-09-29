import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- Mock Components (Self-Contained Fix) ---

// Mock Navbar: Uses the dark theme and orange accent
const Navbar = ({ isLoggedIn }) => (
  <nav className="w-full z-50 bg-gray-900 shadow-xl border-b border-orange-500/30">
    <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-orange-400 drop-shadow-lg">
        <i className="fas fa-fingerprint mr-2 text-orange-400"></i>CIPHER
      </h1>
      {!isLoggedIn && (
        <a 
          href="/" 
          className="text-gray-300 hover:text-orange-400 transition-colors duration-300 font-medium text-sm md:text-base"
        >
          Back to Home
        </a>
      )}
    </div>
  </nav>
);

// Mock Footer: Uses the dark theme
const Footer = () => (
  <footer className="bg-gray-900 py-6 border-t border-gray-800 text-center">
    <div className="max-w-7xl mx-auto px-8">
      <p className="text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} CIPHER. All rights reserved. | Powered by AI & Blockchain.
      </p>
    </div>
  </footer>
);

// --- Helper Components for Clean Code ---

// Component for displaying form error messages (replacing alert)
const ErrorMessage = ({ message }) => (
  <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-xl mb-6 shadow-inner transition-opacity duration-500">
    <i className="fas fa-exclamation-triangle mr-3"></i>
    {message}
  </div>
);

// Component for the Role Selection button
const RoleButton = ({ role, currentRole, setRole, label, iconClass }) => {
  const isSelected = currentRole === role;
  
  return (
    <button
      type="button"
      className={`
        flex items-center justify-center flex-1 min-w-[120px] p-4 rounded-xl font-bold transition-all duration-300 transform 
        hover:scale-[1.02] hover:shadow-lg text-sm
        ${
          isSelected
            ? "bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 shadow-orange-500/50"
            : "bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600"
        }
      `}
      onClick={() => setRole(role)}
    >
      <i className={`${iconClass} text-lg mr-2`}></i>
      {label}
    </button>
  );
};

// --- Main Login Component ---

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [role, setRole] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Handler for form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage(""); // Clear previous errors

    if (!form.username || !form.password || !role) {
      setErrorMessage("Please fill out the Username and Password, and select your Role!");
      return;
    }

    // Core functionality: call onLogin and navigate based on the selected role
    onLogin(role);
    
    switch (role) {
      case "student":
        navigate("/student");
        break;
      case "employer":
        navigate("/employer");
        break;
      case "admin":
        navigate("/admin");
        break;
      default:
        navigate("/");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-200 font-sans">
      {/* The Navbar component is now defined above */}
      <Navbar isLoggedIn={false} />

      {/* Main Login Section */}
      <section className="flex-1 flex items-center justify-center py-16 px-6">
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-stretch justify-center gap-16">
          
          {/* Decorative Side Panel / Illustration */}
          <div className="hidden md:flex flex-1 max-w-sm flex-col justify-center bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-xl self-stretch">
            <h2 className="text-3xl font-extrabold text-white mb-4">
              <span className="text-orange-400">CIPHER</span> Authentication
            </h2>
            <p className="text-gray-400 mb-6">
              Access your role-specific dashboard for seamless academic credential verification powered by AI and Blockchain technology.
            </p>
            {/* Large themed icon */}
            <i className="fas fa-lock text-9xl text-orange-800/50 my-8 self-center"></i>
            <p className="text-gray-500 text-sm italic">
              Note: This is a mock login for demonstration purposes only.
            </p>
          </div>

          {/* Login Form Card */}
          <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full border border-gray-800 transition transform hover:shadow-orange-500/10">
            
            <h1 className="text-4xl font-extrabold text-white mb-8 text-center">
              Secure Login
            </h1>

            {errorMessage && <ErrorMessage message={errorMessage} />}

            <form className="flex flex-col gap-6" onSubmit={handleSubmit} autoComplete="off">
              
              {/* Username Input */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-400 mb-2">Username (e.g., john.doe)</label>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="bg-gray-800 border border-gray-700 focus:border-orange-500 text-white rounded-xl px-4 py-3 w-full outline-none transition duration-200 focus:ring-2 focus:ring-orange-500/50"
                />
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-2">Password (Mock login: any password)</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="bg-gray-800 border border-gray-700 focus:border-orange-500 text-white rounded-xl px-4 py-3 w-full outline-none transition duration-200 focus:ring-2 focus:ring-orange-500/50"
                />
              </div>

              {/* Role Selection */}
              <div className="mt-4">
                <label className="block text-lg font-bold text-white mb-3">Select Your Role:</label>
                <div className="flex gap-3 flex-wrap justify-between">
                  <RoleButton 
                    role="student" 
                    currentRole={role} 
                    setRole={setRole} 
                    label="Student" 
                    iconClass="fas fa-graduation-cap" 
                  />
                  <RoleButton 
                    role="employer" 
                    currentRole={role} 
                    setRole={setRole} 
                    label="Employer" 
                    iconClass="fas fa-building" 
                  />
                  <RoleButton 
                    role="admin" 
                    currentRole={role} 
                    setRole={setRole} 
                    label="Admin" 
                    iconClass="fas fa-university" 
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 hover:to-amber-300 text-gray-900 font-bold py-3 rounded-full shadow-xl transition transform hover:scale-[1.01] mt-6 text-lg tracking-wide"
              >
                Login
              </button>
            </form>

            <div className="mt-8 text-center text-gray-500 text-sm">
              <a href="#" className="hover:text-orange-400 transition-colors">Forgot Password?</a> | <a href="#" className="hover:text-orange-400 transition-colors">Register for an Account</a>
            </div>
          </div>
        </div>
      </section>

      {/* The Footer component is now defined above */}
      <Footer />
    </div>
  );
};

export default Login;
