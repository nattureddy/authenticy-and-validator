import React, { useState } from "react";
import Footer from "../components/Footer"; // Using external import as requested
import Navbar from "../components/Navbar"; // Using external import as requested

const Employer = () => {
  const [singleFile, setSingleFile] = useState(null);
  const [bulkFiles, setBulkFiles] = useState([]);
  const [resultSingle, setResultSingle] = useState(null);
  const [resultBulk, setResultBulk] = useState([]);
  const [statusMessage, setStatusMessage] = useState({ type: 'info', text: '' });
  const [isVerifyingSingle, setIsVerifyingSingle] = useState(false);
  const [isVerifyingBulk, setIsVerifyingBulk] = useState(false);

  // --- Handlers ---
  
  const handleSingleChange = (e) => {
    const file = e.target.files[0];
    setSingleFile(file);
    setResultSingle(null);
    setStatusMessage({ type: 'info', text: file ? `Single file selected: ${file.name}` : '' });
  };

  const handleBulkChange = (e) => {
    const files = [...e.target.files];
    setBulkFiles(files);
    setResultBulk([]);
    setStatusMessage({ type: 'info', text: files.length > 0 ? `${files.length} files selected for bulk upload.` : '' });
  };

  const mockVerification = (fileName) => {
    const outcomes = ["Authentic ✅", "Fake ❌", "Not Identified ⚠️"];
    const status = outcomes[Math.floor(Math.random() * outcomes.length)];
    return { name: fileName, status };
  };

  const handleVerifySingle = () => {
    if (!singleFile) {
      setStatusMessage({ type: 'error', text: "Please upload a single certificate first!" });
      return;
    }

    setIsVerifyingSingle(true);
    setStatusMessage({ type: 'info', text: "Verifying single certificate, please wait..." });
    setResultSingle(null);

    // Mock verification delay
    setTimeout(() => {
      setResultSingle(mockVerification(singleFile.name));
      setIsVerifyingSingle(false);
      setStatusMessage({ type: 'success', text: "Single verification complete!" });
    }, 2000);
  };

  const handleVerifyBulk = () => {
    if (bulkFiles.length === 0) {
      setStatusMessage({ type: 'error', text: "Please select certificates for bulk verification!" });
      return;
    }

    setIsVerifyingBulk(true);
    setStatusMessage({ type: 'info', text: `Verifying ${bulkFiles.length} files...` });
    setResultBulk([]);

    // Mock verification delay
    setTimeout(() => {
      const results = bulkFiles.map((file) => mockVerification(file.name));
      setResultBulk(results);
      setIsVerifyingBulk(false);
      setStatusMessage({ type: 'success', text: `Bulk verification complete! ${bulkFiles.length} files processed.` });
    }, 3000); // Longer delay for bulk
  };

  // --- UI Helpers ---

  // Helper to get color class for results
  const getResultColorClass = (status) => {
    if (status.includes("Authentic")) return "text-green-400";
    if (status.includes("Fake")) return "text-red-400";
    return "text-yellow-400";
  };
  
  // Helper to display status messages (replaces alert())
  const getStatusBanner = (message, type) => {
    const baseClasses = "p-4 rounded-xl text-center text-sm font-medium mt-4 w-full";
    const typeClasses = {
      info: "bg-gray-700/50 text-gray-400",
      error: "bg-red-900/50 text-red-300",
      success: "bg-green-900/50 text-green-300"
    };
    return (
      <div className={`${baseClasses} ${typeClasses[type] || typeClasses.info}`}>
        {message}
      </div>
    );
  };


  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-200 font-sans">
      <Navbar isLoggedIn={true} />

      {/* Welcome Section (Hero) */}
      <section className="py-24 px-6 text-center bg-gray-900">
        <h1 className="text-5xl font-extrabold mb-4 text-white">
          Welcome, <span className="text-orange-400">Employer!</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-gray-400">
          Streamline your hiring process. Upload single or bulk academic certificates for fast, secure verification.
        </p>
      </section>
      
      <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 w-full"></div>

      {/* Upload Sections Container (Dual Column) */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl mx-auto w-full p-8 md:p-12 gap-12">
        
        {/* Single Upload Section */}
        <section className="flex-1 bg-gray-900 rounded-3xl shadow-2xl p-8 border border-gray-800 transition hover:shadow-orange-500/10">
          <h2 className="text-3xl font-bold text-white mb-8 text-center border-b pb-4 border-gray-700">
            <i className="fas fa-file-alt text-orange-400 mr-2"></i>Single Verification
          </h2>
          
          <div className="flex flex-col gap-6 items-center w-full">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleSingleChange}
              className="file:bg-orange-500 file:text-gray-900 file:border-none file:rounded-xl file:py-2 file:px-4 file:font-bold file:shadow-lg
                         bg-gray-800 text-gray-300 border border-gray-700 rounded-xl w-full transition
                         focus:outline-none focus:ring-2 focus:ring-orange-500/50 cursor-pointer"
            />
            
            <button
              onClick={handleVerifySingle}
              disabled={isVerifyingSingle}
              className={`
                ${isVerifyingSingle ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 hover:to-amber-300 text-gray-900 hover:scale-[1.01]'}
                font-bold px-8 py-3 rounded-full shadow-xl transform transition-all duration-300 mt-4 text-lg w-full
              `}
            >
              {isVerifyingSingle ? (
                <span>
                  <i className="fas fa-circle-notch fa-spin mr-2"></i>Verifying...
                </span>
              ) : (
                "Verify Single File"
              )}
            </button>
          </div>

          {/* Single Result Card */}
          {resultSingle && (
            <div className={`mt-8 p-6 rounded-2xl shadow-xl bg-gray-800 text-center transition transform hover:scale-105 border border-gray-700`}>
              <h3 className="text-xl font-bold mb-4 text-white">Result: {resultSingle.name}</h3>
              <p className={`text-2xl font-extrabold ${getResultColorClass(resultSingle.status)}`}>
                {resultSingle.status}
              </p>
            </div>
          )}
        </section>

        {/* Bulk Upload Section */}
        <section className="flex-1 bg-gray-900 rounded-3xl shadow-2xl p-8 border border-gray-800 transition hover:shadow-orange-500/10">
          <h2 className="text-3xl font-bold text-white mb-8 text-center border-b pb-4 border-gray-700">
            <i className="fas fa-layer-group text-orange-400 mr-2"></i>Bulk Verification
          </h2>
          
          <div className="flex flex-col gap-6 items-center w-full">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
              onChange={handleBulkChange}
              className="file:bg-orange-500 file:text-gray-900 file:border-none file:rounded-xl file:py-2 file:px-4 file:font-bold file:shadow-lg
                         bg-gray-800 text-gray-300 border border-gray-700 rounded-xl w-full transition
                         focus:outline-none focus:ring-2 focus:ring-orange-500/50 cursor-pointer"
            />
            
            <button
              onClick={handleVerifyBulk}
              disabled={isVerifyingBulk}
              className={`
                ${isVerifyingBulk ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 hover:to-amber-300 text-gray-900 hover:scale-[1.01]'}
                font-bold px-8 py-3 rounded-full shadow-xl transform transition-all duration-300 mt-4 text-lg w-full
              `}
            >
              {isVerifyingBulk ? (
                <span>
                  <i className="fas fa-circle-notch fa-spin mr-2"></i>Processing {bulkFiles.length} files...
                </span>
              ) : (
                "Verify Bulk Files"
              )}
            </button>
          </div>
        </section>
      </div>
      
      {/* Status and Bulk Results Section */}
      <section className="max-w-7xl mx-auto w-full px-8 pb-12">
        {statusMessage.text && getStatusBanner(statusMessage.text, statusMessage.type)}

        {resultBulk.length > 0 && (
          <div className="mt-12 p-8 rounded-3xl shadow-2xl bg-gray-900 border border-gray-800">
            <h3 className="text-3xl font-bold mb-6 text-center text-white border-b pb-4 border-gray-700">
              Bulk Verification Results ({resultBulk.length} Files)
            </h3>
            <div className="grid md:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
              {resultBulk.map((res, index) => (
                <div key={index} className="p-4 rounded-xl bg-gray-800 shadow-md flex justify-between items-center">
                  <span className="text-base text-gray-300 truncate mr-4">{res.name}</span>
                  <span className={`font-bold ${getResultColorClass(res.status)} text-lg flex-shrink-0`}>
                    {res.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Info Section - Themed */}
      <section className="bg-gray-900 py-16 px-6 border-t border-gray-800">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-800 border border-gray-700 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-users"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Efficient Hiring</h4>
            <p className="text-gray-400">
              Verify credentials for multiple candidates simultaneously, streamlining your HR pipeline.
            </p>
          </div>
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-800 border border-gray-700 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-tachometer-alt"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Dedicated Dashboards</h4>
            <p className="text-gray-400">
              Access comprehensive verification reports and history tailored specifically for organizational needs.
            </p>
          </div>
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-800 border border-gray-700 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-lock"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Corporate Security</h4>
            <p className="text-gray-400">
              Protect your organization from fraud with tamper-proof blockchain and AI analysis.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Employer;
