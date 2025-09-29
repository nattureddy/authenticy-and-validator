import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const sections = [
  { id: "home", title: "Home" },
  { id: "features", title: "Features" },
  { id: "how-it-works", title: "How It Works" },
  { id: "testimonials", title: "Testimonials" },
  { id: "cta", title: "Get Started" },
];

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "AI-Powered Verification",
      description:
        "Instantly validate academic certificates using advanced AI algorithms to detect anomalies, tampering, or forgery.",
      icon: "fas fa-robot",
    },
    {
      title: "Blockchain Security",
      description:
        "All records are stored as tamper-proof hashes on a blockchain, ensuring full integrity and traceability.",
      icon: "fas fa-shield-alt",
    },
    {
      title: "Multi-Role Platform",
      description:
        "Students, Employers, and University Admins can securely access the system tailored to their specific needs.",
      icon: "fas fa-users-cog",
    },
    {
      title: "Hybrid Support",
      description:
        "The platform supports both legacy certificates and new formats, providing real-time verification for every academic record.",
      icon: "fas fa-layer-group",
    },
    {
      title: "Real-Time Updates",
      description:
        "Receive instant notifications and verification status updates as soon as a certificate is processed.",
      icon: "fas fa-bell",
    },
    {
      title: "User Dashboard",
      description:
        "A personalized dashboard for each user role to manage uploads, view history, and track verification reports.",
      icon: "fas fa-chart-line",
    },
  ];

  const steps = [
    {
      title: "Login or Register",
      description:
        "Begin by creating a new account or logging in with your existing credentials. The demo does not require a backend.",
      icon: "fas fa-user-circle",
    },
    {
      title: "Select Your Role",
      description:
        "Choose your role—Student, Employer, or University Admin—to access a dashboard designed for your specific needs.",
      icon: "fas fa-briefcase",
    },
    {
      title: "Upload & Verify",
      description:
        "Securely upload your certificate for validation. Students upload single files, while others can use bulk upload.",
      icon: "fas fa-cloud-upload-alt",
    },
    {
      title: "Get Results",
      description:
        "The system instantly checks authenticity using AI and blockchain, providing a secure, trusted verification report.",
      icon: "fas fa-check-circle",
    },
  ];

  const testimonials = [
    {
      quote:
        "CIPHER has revolutionized how we verify academic credentials. The speed and accuracy are unmatched.",
      author: "Jane Doe",
      title: "University Registrar",
    },
    {
      quote:
        "The blockchain integration gives me complete peace of mind. No more doubts about the authenticity of a degree.",
      author: "John Smith",
      title: "Hiring Manager",
    },
    {
      quote:
        "The platform is incredibly user-friendly. Uploading my certificate was a breeze, and the report was instantaneous.",
      author: "Emily Chen",
      title: "Recent Graduate",
    },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 font-sans text-gray-200">
      {/* Navbar with smooth scrolling */}
      <nav className="fixed w-full z-50 bg-gray-950/70 backdrop-blur-sm shadow-xl border-b border-orange-500/30">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-400 drop-shadow-lg">
            <i className="fas fa-fingerprint mr-2 text-orange-400"></i>CIPHER
          </h1>
          <div className="hidden md:flex space-x-8">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(section.id);
                }}
                className="text-gray-300 hover:text-orange-400 transition-colors duration-300 font-medium"
              >
                {section.title}
              </a>
            ))}
          </div>
          <button
            onClick={() => navigate("/login")}
            className="hidden md:block bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 px-6 py-2 rounded-full font-semibold hover:from-orange-400 hover:to-amber-300 transition transform hover:scale-105 shadow-lg"
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-24 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 text-center md:text-left animate-fade-in-up">
            <h1 className="text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg">
              Secure Your Future with <span className="text-orange-400">CIPHER</span>
            </h1>
            <p className="text-xl mb-8 text-gray-400">
              The ultimate platform for instant, AI-powered academic credential verification using a tamper-proof blockchain.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:from-orange-400 hover:to-amber-300 transition-transform transform hover:-translate-y-1 shadow-2xl"
            >
              Get Started Now
            </button>
          </div>
          <div className="flex-1 w-full flex justify-center md:justify-end animate-fade-in-right">
            <div className="w-full md:w-[500px] h-80 bg-gray-900 rounded-3xl flex items-center justify-center p-8 border border-gray-800 shadow-2xl">
              <div className="text-center text-gray-600">
                <i className="fas fa-cubes text-7xl mb-4 text-orange-700"></i>
                <p className="font-bold text-2xl text-orange-300">"A degree proves your effort, but verification proves its truth — trust in every credential."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-extrabold text-center mb-16 text-white">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-700 hover:shadow-2xl hover:bg-gray-700 transition duration-300 transform hover:scale-105"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 mb-4 text-2xl animate-spin-slow">
                  <i className={f.icon}></i>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">{f.title}</h3>
                <p className="text-gray-400 text-base">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-extrabold text-center mb-16 text-white">
            The Verification Process
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((s, i) => (
              <div
                key={i}
                className="bg-gray-900 p-8 rounded-3xl shadow-xl border border-gray-800 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >
                <span className="text-5xl font-extrabold text-orange-400 mb-4 block">{`0${i + 1}`}</span>
                <h3 className="text-xl font-bold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-400 text-sm">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-extrabold text-center mb-16 text-white">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-700 transform hover:scale-105 transition-transform duration-300"
              >
                <p className="italic text-lg text-gray-300 mb-6">"{t.quote}"</p>
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-orange-500 to-amber-400 w-12 h-12 rounded-full flex items-center justify-center text-gray-900 font-bold mr-4">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-white">{t.author}</p>
                    <p className="text-sm text-gray-400">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="cta" className="bg-gray-950 py-24 text-center">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-extrabold mb-4 text-white">
            Ready to Get Started?
          </h2>
          <p className="mb-8 text-xl text-gray-400 max-w-2xl mx-auto">
            Join CIPHER now to experience instant, secure verification with AI and
            Blockchain technology.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="bg-gradient-to-r from-orange-500 to-amber-400 text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:from-orange-400 hover:to-amber-300 transition-transform transform hover:-translate-y-1 shadow-2xl"
          >
            Sign Up Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;