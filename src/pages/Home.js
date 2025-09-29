import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const Home = () => {
  const navigate = useNavigate();

  const roles = [
    {
      role: "Student",
      description:
        "Verify individual academic certificates quickly and securely. Students can upload one certificate at a time.",
      color: "bg-green-600",
    },
    {
      role: "Employer",
      description:
        "Upload and verify single or bulk certificates for hiring purposes. Ensure authenticity before onboarding.",
      color: "bg-purple-600",
    },
    {
      role: "University Admin",
      description:
        "Manage certificate uploads, verify student records, and ensure integrity of all academic documents in the system.",
      color: "bg-pink-600",
    },
  ];

  const handleRoleSelect = (role) => {
    localStorage.setItem("userRole", role);
    if (role === "Student") navigate("/student");
    else if (role === "Employer") navigate("/employer");
    else if (role === "University Admin") navigate("/universityadmin");
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Welcome Section */}
      <section className="flex flex-col items-center justify-center bg-gray-50 py-24 px-6">
        <h1 className="text-5xl font-bold text-indigo-700 mb-6 text-center">
          Welcome to CIPHER
        </h1>
        <p className="text-lg text-gray-700 mb-12 max-w-3xl text-center">
          Select your role to proceed. Students can verify certificates, Employers
          and University Admins can upload single or bulk certificates for verification.
        </p>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12 w-full max-w-6xl">
          {roles.map((r, i) => (
            <div
              key={i}
              className={`${r.color} text-white p-8 rounded-3xl shadow-xl hover:scale-105 transform transition cursor-pointer`}
              onClick={() => handleRoleSelect(r.role)}
            >
              <h2 className="text-2xl font-bold mb-4">{r.role}</h2>
              <p className="text-white/90">{r.description}</p>
            </div>
          ))}
        </div>

        {/* Buttons Section */}
        <div className="flex gap-6 flex-wrap justify-center">
          <button
            onClick={() => navigate("/colleges")}
            className="bg-indigo-600 text-white px-6 py-3 rounded-full hover:bg-indigo-700 transition font-semibold shadow-lg hover:scale-105 transform"
          >
            Our Colleges
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="bg-gray-600 text-white px-6 py-3 rounded-full hover:bg-gray-700 transition font-semibold shadow-lg hover:scale-105 transform"
          >
            Contact Us
          </button>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white py-24 px-6">
        <h2 className="text-4xl font-bold text-indigo-700 text-center mb-12">
          Why Choose CIPHER?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-6 border rounded-3xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold mb-3 text-indigo-600">
              Trusted Verification
            </h3>
            <p className="text-gray-700">
              Blockchain ensures tamper-proof certificate validation. Institutions
              and employers can trust every verification.
            </p>
          </div>
          <div className="p-6 border rounded-3xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold mb-3 text-indigo-600">
              AI Accuracy
            </h3>
            <p className="text-gray-700">
              Artificial intelligence detects anomalies, duplications, and forgery
              instantly for accurate results.
            </p>
          </div>
          <div className="p-6 border rounded-3xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold mb-3 text-indigo-600">
              Multi-Role Access
            </h3>
            <p className="text-gray-700">
              Students, Employers, and University Admins can access the system
              according to their role with tailored functionality.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-indigo-600 py-24 text-white text-center px-6">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Your Verification Journey?
        </h2>
        <p className="mb-8 max-w-xl mx-auto text-lg">
          Select your role above and begin uploading certificates for instant
          verification. Trusted, fast, and secure.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition shadow-lg hover:scale-105 transform"
        >
          Go Back to Login
        </button>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
