import React from "react";
import "./Footer.css";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Footer = () => {
  const navigate = useNavigate("");
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Branding */}
          <div className="footer-branding">
            <div className="footer-logo">
              <Sparkles size={24} />
              <span>CleanHub</span>
            </div>
            <p className="footer-text">
              Your all-in-one platform for cleaning services, job opportunities,
              and entrepreneurship.
            </p>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li>
                <Link to="/cleaningPage">Cleaning Services</Link>
              </li>
              <li>
                <Link to="/fumigationPage">Fumigation Services</Link>
              </li>
              <li>
                <Link to="/jobhome">Job Board</Link>
              </li>
              <li>
                <Link to="/markethomepage">Marketplace</Link>
              </li>
            </ul>
          </div>

          {/* Career Tools */}
          <div className="footer-section">
            <h3>Career Tools</h3>
            <ul>
              <li>
                <Link to="/cvbuilder">CV Builder</Link>
              </li>
              <li>
                <Link to="/training">Training</Link>
              </li>
              <li>
                <Link to="/interview-prep">Interview Prep</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-section">
            <h3>Company</h3>
            <ul>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© 2026 CleanHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
