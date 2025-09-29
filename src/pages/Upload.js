import React, { useState } from "react";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
  };

  const handleVerify = () => {
    if (!file) return;
    // Mock verification
    setMessage(`Certificate "${file.name}" has been successfully submitted for verification! ✅`);
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Upload Certificate</h1>
      <p className="text-center text-gray-500 mb-12">
        Upload your academic certificate to verify its authenticity.
      </p>

      <div className="flex flex-col items-center">
        <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg border-2 border-dashed border-indigo-300 hover:border-indigo-500 transition-colors duration-300">
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full cursor-pointer"
          />
          {file && (
            <div className="mt-4 text-center">
              <p className="text-gray-700 font-medium">{file.name}</p>
              <button
                onClick={handleVerify}
                className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition duration-200"
              >
                Verify
              </button>
            </div>
          )}
          {message && (
            <p className="mt-4 text-green-600 font-semibold text-center">{message}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Upload;

