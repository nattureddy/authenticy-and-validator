import React from "react";

const mockResults = [
  { name: "Certificate_JohnDoe.pdf", status: "Verified" },
  { name: "Certificate_JaneDoe.pdf", status: "Fake" },
  { name: "Certificate_AlexSmith.pdf", status: "Not Identified" },
];

const Result = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Verified":
        return "bg-green-500";
      case "Fake":
        return "bg-red-500";
      case "Not Identified":
        return "bg-yellow-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Verification Results
      </h1>
      <p className="text-center text-gray-500 mb-12">
        Review the authenticity of uploaded certificates.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {mockResults.map((item, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-300 text-white ${getStatusColor(item.status)}`}
          >
            <h2 className="text-xl font-bold mb-2">{item.name}</h2>
            <p className="font-medium">{item.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Result;

