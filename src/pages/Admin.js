import React, { useState } from "react";

const Admin = () => {
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setMessage("");
  };

  const handleUpload = () => {
    if (files.length === 0) return;
    setMessage(`${files.length} certificate(s) uploaded successfully! ✅`);
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Admin Panel
      </h1>
      <p className="text-center text-gray-500 mb-12">
        Bulk-upload academic certificates and manage institution records.
      </p>

      <div className="flex flex-col items-center mb-8">
        <div className="w-full max-w-lg p-8 bg-white rounded-2xl shadow-lg border-2 border-dashed border-indigo-300 hover:border-indigo-500 transition-colors duration-300">
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="w-full cursor-pointer"
          />
          {files.length > 0 && (
            <div className="mt-4 text-center">
              <p className="text-gray-700 font-medium">{files.length} file(s) selected</p>
              <button
                onClick={handleUpload}
                className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition duration-200"
              >
                Upload
              </button>
            </div>
          )}
          {message && (
            <p className="mt-4 text-green-600 font-semibold text-center">{message}</p>
          )}
        </div>
      </div>

      {files.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-indigo-600 text-white">
                <th className="py-3 px-6 text-left">File Name</th>
                <th className="py-3 px-6 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file, index) => (
                <tr key={index} className="border-b hover:bg-gray-100 transition-colors duration-200">
                  <td className="py-3 px-6">{file.name}</td>
                  <td className="py-3 px-6 text-green-600 font-semibold">Ready for Verification</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;

