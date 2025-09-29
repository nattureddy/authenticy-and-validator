import React, { useState } from "react";
import Footer from "../components/Footer"; // Using external import as requested
import Navbar from "../components/Navbar"; // Using external import as requested

const UniversityAdmin = () => {
  const [file, setFile] = useState(null);
  const [bulkFiles, setBulkFiles] = useState([]);
  const [resultSingle, setResultSingle] = useState(null);
  const [resultBulk, setResultBulk] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");
  const [isVerifyingSingle, setIsVerifyingSingle] = useState(false);
  const [isVerifyingBulk, setIsVerifyingBulk] = useState(false);

  // Note: Replacing the standard alert() with a custom status message
  const getStatusBanner = (message, type) => {
    const baseClasses = "p-4 rounded-xl text-center text-sm font-medium mt-4 w-full";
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
  
  const mockVerification = (fileName) => {
    const outcomes = ["Authentic ✅", "Fake ❌", "Not Identified ⚠️"];
    const status = outcomes[Math.floor(Math.random() * outcomes.length)];
    return { name: fileName, status };
  };

  const handleSingleChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setResultSingle(null);
    setBulkFiles([]); // Clear bulk selection if single is chosen
    setResultBulk([]);
    setStatusMessage(selectedFile ? `Single file selected: ${selectedFile.name}` : "");
  };

  const handleBulkChange = (e) => {
    const files = [...e.target.files];
    setBulkFiles(files);
    setResultBulk([]);
    setFile(null); // Clear single selection if bulk is chosen
    setResultSingle(null);
    setStatusMessage(files.length > 0 ? `${files.length} files selected for bulk upload.` : "");
  };

  const handleVerify = () => {
    if (file) {
      handleVerifySingle();
    } else if (bulkFiles.length > 0) {
      handleVerifyBulk();
    } else {
      setStatusMessage("Please upload a certificate first!");
    }
  };

  const handleVerifySingle = () => {
    setIsVerifyingSingle(true);
    setStatusMessage("Verifying single certificate, please wait...");
    setResultSingle(null);
    setTimeout(() => {
      setResultSingle(mockVerification(file.name));
      setIsVerifyingSingle(false);
      setStatusMessage("Single verification complete!");
    }, 2000);
  };

  const handleVerifyBulk = () => {
    setIsVerifyingBulk(true);
    setStatusMessage(`Verifying ${bulkFiles.length} files, please wait...`);
    setResultBulk([]);
    setTimeout(() => {
      const results = bulkFiles.map((f) => mockVerification(f.name));
      setResultBulk(results);
      setIsVerifyingBulk(false);
      setStatusMessage(`Bulk verification complete!`);
    }, 3000);
  };

  const getResultColorClass = (status) => {
    if (status.includes("Authentic")) return "text-green-400";
    if (status.includes("Fake")) return "text-red-400";
    return "text-yellow-400";
  };

  const isVerifying = isVerifyingSingle || isVerifyingBulk;
  const isSelected = file || bulkFiles.length > 0;

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-200 font-sans">
      <Navbar isLoggedIn={true} />

      {/* Welcome Section */}
      <section className="py-24 px-6 text-center bg-gray-900">
        <h1 className="text-5xl font-extrabold mb-4 text-white">
          Welcome, <span className="text-orange-400">University Admin!</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto text-gray-400">
          Manage academic certificate verification for your institution. Get instant, AI + Blockchain powered results.
        </p>
      </section>
      
      <div className="h-1 bg-gradient-to-r from-orange-500 to-amber-400 w-full"></div>

      {/* Main Verification Section */}
      <section className="flex flex-col items-center py-24 px-6">
        <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 md:p-12 max-w-3xl w-full border border-gray-800 transition hover:shadow-orange-500/10">
          <h2 className="text-3xl font-bold text-white mb-8 text-center border-b pb-4 border-gray-700">
            <i className="fas fa-university text-orange-400 mr-2"></i>Verify Certificates
          </h2>
          
          <div className="flex flex-col gap-6 items-center w-full">
            {/* Single File Input */}
            <div className="w-full">
              <label htmlFor="single-file" className="block text-sm font-medium text-gray-400 mb-2">Single File</label>
              <input
                id="single-file"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleSingleChange}
                className="file:bg-orange-500 file:text-gray-900 file:border-none file:rounded-xl file:py-2 file:px-4 file:font-bold file:shadow-lg
                           bg-gray-800 text-gray-300 border border-gray-700 rounded-xl w-full transition
                           focus:outline-none focus:ring-2 focus:ring-orange-500/50 cursor-pointer"
              />
            </div>

            <p className="text-gray-500">OR</p>

            {/* Bulk Files Input */}
            <div className="w-full">
              <label htmlFor="bulk-files" className="block text-sm font-medium text-gray-400 mb-2">Bulk Files</label>
              <input
                id="bulk-files"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                multiple
                onChange={handleBulkChange}
                className="file:bg-orange-500 file:text-gray-900 file:border-none file:rounded-xl file:py-2 file:px-4 file:font-bold file:shadow-lg
                           bg-gray-800 text-gray-300 border border-gray-700 rounded-xl w-full transition
                           focus:outline-none focus:ring-2 focus:ring-orange-500/50 cursor-pointer"
              />
            </div>
            
            {statusMessage && (
              getStatusBanner(statusMessage, statusMessage.includes("upload a certificate") ? "error" : "info")
            )}

            <button
              onClick={handleVerify}
              disabled={isVerifying || !isSelected}
              className={`
                ${isVerifying || !isSelected ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-400 hover:to-amber-300 text-gray-900 hover:scale-[1.01]'}
                font-bold px-10 py-4 rounded-full shadow-xl transform transition-all duration-300 mt-4 text-lg w-full
              `}
            >
              {isVerifying ? (
                <span>
                  <i className="fas fa-circle-notch fa-spin mr-2"></i>Verifying...
                </span>
              ) : (
                "Verify Certificates"
              )}
            </button>
          </div>

          {/* Results Display */}
          {resultSingle && (
            <div className={`mt-8 p-6 rounded-2xl shadow-xl bg-gray-800 text-center transition transform hover:scale-105 border border-gray-700`}>
              <h3 className="text-xl font-bold mb-4 text-white">Result: {resultSingle.name}</h3>
              <p className={`text-2xl font-extrabold ${getResultColorClass(resultSingle.status)}`}>
                {resultSingle.status}
              </p>
            </div>
          )}
          {resultBulk.length > 0 && (
            <div className="mt-8 p-8 rounded-3xl shadow-2xl bg-gray-900 border border-gray-800">
              <h3 className="text-3xl font-bold mb-6 text-center text-white border-b pb-4 border-gray-700">
                Bulk Verification Results ({resultBulk.length} Files)
              </h3>
              <div className="grid md:grid-cols-1 gap-4 max-h-96 overflow-y-auto pr-2">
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
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-gray-950 py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-900 border border-gray-800 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-file-invoice"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Automated Certificate Management</h4>
            <p className="text-gray-400">
              Easily manage and verify academic records in bulk or individually for your institution.
            </p>
          </div>
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-900 border border-gray-800 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Unbreakable Security</h4>
            <p className="text-gray-400">
              Leverage blockchain to guarantee the integrity and immutability of every verified record.
            </p>
          </div>
          <div className="p-8 rounded-3xl shadow-lg hover:shadow-2xl transition bg-gray-900 border border-gray-800 hover:scale-105">
            <div className="text-2xl text-orange-400 mb-4">
              <i className="fas fa-database"></i>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Comprehensive Database</h4>
            <p className="text-gray-400">
              Maintain a centralized, secure database of all verified certificates for easy access and audit.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UniversityAdmin;