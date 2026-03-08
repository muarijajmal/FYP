import React, { useState } from "react";
import "./Navbar.css";
import {
  Sparkles,
  Briefcase,
  ShoppingBag,
  GraduationCap,
  FileText,
  MessageSquare,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [careerOpen, setCareerOpen] = useState(false);

  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <Sparkles size={32} />
          <span>CleanHub</span> 
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          <Link className={`nav-link ${isActive("/") ? "active" : ""}`} to="/">
            Home
          </Link>
          <Link
            className={`nav-link ${isActive("/jobs") ? "active" : ""}`}
            to="/jobs"
          >
            Jobs
          </Link>
          <Link
            className={`nav-link ${isActive("/marketplace") ? "active" : ""}`}
            to="/marketplace"
          >
            Marketplace
          </Link>

          {/* Services Dropdown */}
          <div className="dropdown">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="nav-link"
            >
              Services <ChevronDown className={servicesOpen ? "rotate" : ""} />
            </button>
            {servicesOpen && (
              <div className="dropdown-menu">
                <Link to="/cleaning" className="dropdown-item">
                  Cleaning Services
                </Link>
                <Link to="/fumigation" className="dropdown-item">
                  Fumigation Services
                </Link>
              </div>
            )}
          </div>

          {/* Career Dropdown */}
          <div className="dropdown">
            <button
              onClick={() => setCareerOpen(!careerOpen)}
              className="nav-link"
            >
              Career <ChevronDown className={careerOpen ? "rotate" : ""} />
            </button>
            {careerOpen && (
              <div className="dropdown-menu">
                <Link to="/cv-builder" className="dropdown-item">
                  CV Builder
                </Link>
                <Link to="/training" className="dropdown-item">
                  Training
                </Link>
                <Link to="/interview-prep" className="dropdown-item">
                  Interview Prep
                </Link>
              </div>
            )}
          </div>

          {/* Auth Buttons */}
          <Link className="nav-auth" to="/login">
            Log In
          </Link>
          <Link className="nav-signup" to="/signup">
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          <Link
            className={`mobile-link ${isActive("/") ? "active" : ""}`}
            to="/"
          >
            Home
          </Link>
          <Link
            className={`mobile-link ${isActive("/jobs") ? "active" : ""}`}
            to="/jobs"
          >
            Jobs
          </Link>
          <Link
            className={`mobile-link ${isActive("/marketplace") ? "active" : ""}`}
            to="/marketplace"
          >
            Marketplace
          </Link>

          {/* Services */}
          <button
            className="mobile-link"
            onClick={() => setServicesOpen(!servicesOpen)}
          >
            Services <ChevronDown className={servicesOpen ? "rotate" : ""} />
          </button>
          {servicesOpen && (
            <div className="mobile-dropdown">
              <Link className="mobile-dropdown-item" to="/cleaning">
                Cleaning Services
              </Link>
              <Link className="mobile-dropdown-item" to="/fumigation">
                Fumigation Services
              </Link>
            </div>
          )}

          {/* Career */}
          <button
            className="mobile-link"
            onClick={() => setCareerOpen(!careerOpen)}
          >
            Career <ChevronDown className={careerOpen ? "rotate" : ""} />
          </button>
          {careerOpen && (
            <div className="mobile-dropdown">
              <Link className="mobile-dropdown-item" to="/cv-builder">
                CV Builder
              </Link>
              <Link className="mobile-dropdown-item" to="/training">
                Training
              </Link>
              <Link className="mobile-dropdown-item" to="/interview-prep">
                Interview Prep
              </Link>
            </div>
          )}

          {/* Auth Buttons */}
          <Link className="mobile-link" to="/login">
            Log In
          </Link>
          <Link className="mobile-link nav-signup" to="/signup">
            Sign Up
          </Link>
        </div>
      )}
    </header>
  );
};

export { Navbar };
