import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/Landing";
import Login from "./pages/Login";
import Student from "./pages/Student";
import Employer from "./pages/Employer";
import UniversityAdmin from "./pages/UniversityAdmin";
import OurColleges from "./pages/OurColleges";
import Contact from "./pages/Contact";

function App() {
  const [userRole, setUserRole] = useState(null); // "student" | "employer" | "admin"
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
  };

  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage isLoggedIn={isLoggedIn} handleLogout={handleLogout} />} />

        {/* Login Page */}
        <Route
          path="/login"
          element={
            !isLoggedIn ? <Login onLogin={handleLogin} /> : <Navigate to={`/${userRole}`} />
          }
        />

        {/* Student Dashboard */}
        <Route
          path="/student"
          element={isLoggedIn && userRole === "student" ? <Student handleLogout={handleLogout} /> : <Navigate to="/login" />}
        />

        {/* Employer Dashboard */}
        <Route
          path="/employer"
          element={isLoggedIn && userRole === "employer" ? <Employer handleLogout={handleLogout} /> : <Navigate to="/login" />}
        />

        {/* University Admin Dashboard */}
        <Route
          path="/admin"
          element={isLoggedIn && userRole === "admin" ? <UniversityAdmin handleLogout={handleLogout} /> : <Navigate to="/login" />}
        />

        {/* Our Colleges Page */}
        <Route path="/colleges" element={<OurColleges />} />

        {/* Contact Page */}
        <Route path="/contact" element={<Contact />} />

        {/* Redirect unknown paths */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
