import React, { useState } from "react";
import "./Navbar.css";
import {
  Sparkles,
  Briefcase,
  ShoppingBag,
  GraduationCap,
  FileText,
  ChevronDown,
  Menu,
  X,
  Home,
  BrushCleaning,
  SprayCan,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [careerOpen, setCareerOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar elite-nav">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-box">
            <Home size={28} />
          </div>
          <div className="logo-text">
            <span>Elite</span>
            <span className="accent">Home</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <Link className={`nav-link ${isActive("/") ? "active" : ""}`} to="/">
            <Sparkles size={16} />
            Home
          </Link>
          <Link
            className={`nav-link ${isActive("/jobs") ? "active" : ""}`}
            to="/jobs"
          >
            <Briefcase size={16} />
            Jobs
          </Link>
          <Link
            className={`nav-link ${isActive("/markethomepage") ? "active" : ""}`}
            to="/markethomepage"
          >
            <ShoppingBag size={16} />
            Marketplace
          </Link>

          {/* Services Dropdown */}
          <div
            className="dropdown-container"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className={`nav-link dropdown-trigger ${servicesOpen ? "open" : ""}`}
              onClick={() => navigate("/services")}
            >
              <BrushCleaning size={16} />
              Services{" "}
              <ChevronDown className={servicesOpen ? "rotate" : ""} size={14} />
            </button>
            {servicesOpen && (
              <div className="dropdown-menu">
                <Link to="/cleaningPage" className="dropdown-item">
                  <BrushCleaning size={16} /> Cleaning Services
                </Link>
                <Link to="/fumigationPage" className="dropdown-item">
                  <SprayCan size={16} /> Fumigation Services
                </Link>
              </div>
            )}
          </div>

          {/* Career Dropdown */}
          <div
            className="dropdown-container"
            onMouseEnter={() => setCareerOpen(true)}
            onMouseLeave={() => setCareerOpen(false)}
          >
            <button
              className={`nav-link dropdown-trigger ${careerOpen ? "open" : ""}`}
            >
              <GraduationCap size={16} />
              Career{" "}
              <ChevronDown className={careerOpen ? "rotate" : ""} size={14} />
            </button>
            {careerOpen && (
              <div className="dropdown-menu career-wide">
                <Link to="/cvbuilder" className="dropdown-item">
                  <GraduationCap size={16} /> CV Builder
                </Link>
                <Link to="/interview-prep" className="dropdown-item">
                  <FileText size={16} /> Training
                </Link>
                <Link to="/blogs" className="dropdown-item">
                  <FileText size={16} /> Blog
                </Link>
                <Link to="/terms" className="dropdown-item">
                  <FileText size={16} /> Terms & Conditions
                </Link>
                <Link to="/about" className="dropdown-item">
                  <FileText size={16} /> About Us
                </Link>
                <Link to="/contact" className="dropdown-item">
                  <FileText size={16} /> Contact Us
                </Link>
              </div>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="auth-actions">
            <Link className="nav-auth" to="/login">
              Log In
            </Link>
            <Link className="nav-signup" to="/signup">
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-overlay">
          <div className="mobile-menu">
            <Link
              className={`mobile-link ${isActive("/") ? "active" : ""}`}
              to="/"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
            <Link
              className={`mobile-link ${isActive("/jobs") ? "active" : ""}`}
              to="/jobs"
              onClick={() => setMobileOpen(false)}
            >
              Jobs
            </Link>
            <Link
              className={`mobile-link ${isActive("/markethomepage") ? "active" : ""}`}
              to="/markethomepage"
              onClick={() => setMobileOpen(false)}
            >
              Marketplace
            </Link>

            {/* Services */}
            <div className="mobile-section">
              <button
                className="mobile-link"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services{" "}
                <ChevronDown
                  className={servicesOpen ? "rotate" : ""}
                  size={14}
                />
              </button>
              {servicesOpen && (
                <div className="mobile-dropdown">
                  <Link
                    className="mobile-sub-link"
                    to="/cleaningPage"
                    onClick={() => setMobileOpen(false)}
                  >
                    Cleaning Services
                  </Link>
                  <Link
                    className="mobile-sub-link"
                    to="/fumigationPage"
                    onClick={() => setMobileOpen(false)}
                  >
                    Fumigation Services
                  </Link>
                </div>
              )}
            </div>

            {/* Career */}
            <div className="mobile-section">
              <button
                className="mobile-link"
                onClick={() => setCareerOpen(!careerOpen)}
              >
                Career{" "}
                <ChevronDown className={careerOpen ? "rotate" : ""} size={14} />
              </button>
              {careerOpen && (
                <div className="mobile-dropdown">
                  <Link
                    className="mobile-sub-link"
                    to="/cvbuilder"
                    onClick={() => setMobileOpen(false)}
                  >
                    CV Builder
                  </Link>
                  <Link
                    className="mobile-sub-link"
                    to="/interview-prep"
                    onClick={() => setMobileOpen(false)}
                  >
                    Training
                  </Link>
                  <Link
                    className="mobile-sub-link"
                    to="/blogs"
                    onClick={() => setMobileOpen(false)}
                  >
                    Blog
                  </Link>
                  <Link
                    className="mobile-sub-link"
                    to="/about"
                    onClick={() => setMobileOpen(false)}
                  >
                    About Us
                  </Link>
                </div>
              )}
            </div>

            {/* Auth Buttons */}
            <div className="mobile-auth">
              <Link
                className="mobile-link login"
                to="/login"
                onClick={() => setMobileOpen(false)}
              >
                Log In
              </Link>
              <Link
                className="mobile-link signup"
                to="/signup"
                onClick={() => setMobileOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export { Navbar };
