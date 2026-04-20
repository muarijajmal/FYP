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
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [careerOpen, setCareerOpen] = useState(false);

  const navigate = useNavigate();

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
            <Sparkles size={16} />
            Home
          </Link>
          <Link
            className={`nav-link ${isActive("/jobs") ? "active" : ""}`}
            to="/jobhome"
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
            className="dropdown"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="nav-link" onClick={() => navigate("/services")}>
              <Sparkles size={16} />
              Services <ChevronDown className={servicesOpen ? "rotate" : ""} />
            </button>
            {servicesOpen && (
              <div className="dropdown-menu">
                <Link to="/cleaningPage" className="dropdown-item">
                  <Sparkles size={16} /> Cleaning Services
                </Link>
                <Link to="/fumigationPage" className="dropdown-item">
                  <Sparkles size={16} />
                  Fumigation Services
                </Link>
              </div>
            )}
          </div>

          {/* Career Dropdown */}
          <div
            className="dropdown"
            onMouseEnter={() => setCareerOpen(true)}
            onMouseLeave={() => setCareerOpen(false)}
          >
            <button className="nav-link">
              <GraduationCap size={16} />
              Career <ChevronDown className={careerOpen ? "rotate" : ""} />
            </button>
            {careerOpen && (
              <div className="dropdown-menu">
                <Link to="/cvbuilder" className="dropdown-item">
                  <GraduationCap size={16} />
                  CV Builder
                </Link>
                <Link to="/training" className="dropdown-item">
                  <GraduationCap size={16} />
                  Training
                </Link>
                <Link to="/interview-prep" className="dropdown-item">
                  <FileText size={16} />
                  Interview Prep
                </Link>
                <Link to="/blog" className="dropdown-item">
                  <FileText size={16} />
                  Blog
                </Link>
                <Link to="/terms" className="dropdown-item">
                  <FileText size={16} />
                  Terms & Conditions
                </Link>
                <Link to="/about" className="dropdown-item">
                  <FileText size={16} />
                  About Us
                </Link>
                <Link to="/contact" className="dropdown-item">
                  <FileText size={16} />
                  Contact Us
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
