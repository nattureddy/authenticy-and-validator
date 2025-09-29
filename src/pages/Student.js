import React, { useState } from "react";
import Footer from "../components/Footer"; // Assuming this file is themed black/orange
import Navbar from "../components/Navbar"; // Assuming this file is themed black/orange

const Student = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  // Replaces the standard alert() with a custom status message
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStatusMessage(`File selected: ${selectedFile.name}`);
      setResult(null); // reset previous result
    }
  };

  const handleVerify = () => {
    if (!file) {
      setStatusMessage("Please upload a certificate first!");
      return;
    }

    setIsVerifying(true);
    setStatusMessage("Verifying your certificate, please wait...");
    setResult(null);

    // Mock verification process with a delay to simulate a real API call
    setTimeout(() => {
      const outcomes = ["Authentic ✅", "Fake ❌", "Not Identified ⚠️"];
      const randomResult = outcomes[Math.floor(Math.random() * outcomes.length)];
      setResult(randomResult);
      setIsVerifying(false);
      setStatusMessage("");
    }, 2000);
  };

  // Function to determine result text color
  const getResultColor = () => {
    if (!result) return "";
    if (result.includes("Authentic")) return "text-green-400";
    if (result.includes("Fake")) return "text-red-400";
    return "text-yellow-400";
  };
  
  // Helper to display status messages
  const getStatusBanner = (message, type) => {
    const baseClasses = "p-4 rounded-xl text-center text-sm font-medium mt-4";
    const typeClasses = {
      info: "bg-gray-700/50 text-gray-400",
      error: "bg-red-900/50 text-red-300",
    };
    return (
      <div className={`${baseClasses} ${typeClasses[type] || typeClasses.info}`}>
        {message}
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-200 font-sans">
      
      {/* Navbar uses external import */}
      <Navbar isLoggedIn={true} />

      {/* Welcome Section */}
      <section className="py-24 px-6 text-center bg-gray-900">
        <h1 className="text-5xl font-extrabold mb-4 text-white">
          Welcome, <span className="text-orange-400">Student!</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-gray-400">
          Upload your academic certificate to instantly verify its authenticity.
          CIPHER provides AI + Blockchain powered verification in real-time.
        </p>
      </section>
      
      <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 w-full"></div>

      {/* Upload & Verification Section */}
      <section className="flex flex-col items-center py-24 px-6">
        <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 md:p-12 max-w-3xl w-full border border-gray-800 transition hover:shadow-orange-500/10">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Verify Your Certificate
          </h2>

          <div className="flex flex-col gap-6 items-center w-full">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="file:bg-orange-500 file:text-gray-900 file:border-none file:rounded-xl file:py-2 file:px-4 file:font-bold file:shadow-lg
                         bg-gray-800 text-gray-300 border border-gray-700 rounded-xl w-full transition
                         focus:outline-none focus:ring-2 focus:ring-orange-500/50 cursor-pointer"
            />
            {statusMessage && (
              getStatusBanner(statusMessage, statusMessage.includes("Please upload") ? "error" : "info")
            )}

            <button
              onClick={handleVerify}
              disabled={isVerifying}
              className={`
                ${isVerifying ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 hover:to-amber-300 text-gray-900 hover:scale-[1.01]'}
                font-bold px-10 py-4 rounded-full shadow-xl transform transition-all duration-300 mt-4 text-lg
              `}
            >
              {isVerifying ? (
                <span>
                  <i className="fas fa-circle-notch fa-spin mr-2"></i>Verifying...
                </span>
              ) : (
                "Verify Certificate"
              )}
            </button>
          </div>

          {/* Result Card */}
          {result && (
            <div className={`mt-12 p-8 rounded-3xl shadow-xl bg-gray-800 text-center transition transform hover:scale-105 border border-gray-700`}>
              <h3 className="text-2xl font-bold mb-4 text-white">Verification Report</h3>
              <p className={`text-3xl font-extrabold ${getResultColor()}`}>{result}</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-gray-950 py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-900 border border-gray-800 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-upload"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Single Upload</h4>
            <p className="text-gray-400">
              Students can upload one certificate at a time to verify its authenticity quickly and securely.
            </p>
          </div>
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-900 border border-gray-800 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-tachometer-alt"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Fast Results</h4>
            <p className="text-gray-400">
              Our AI-powered system provides instant results with clear indicators of authenticity and status.
            </p>
          </div>
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-900 border border-gray-800 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-certificate"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Trusted Technology</h4>
            <p className="text-gray-400">
              Blockchain ensures that all records are tamper-proof and verifications are reliable and decentralized.
            </p>
          </div>
        </div>
      </section>

      {/* Footer uses external import */}
      <Footer />
    </div>
  );
};

export default Student;
