import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  Send,
  ShieldCheck,
  Globe,
  Award,
  Home,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="brand-column">
            <div className="footer-logo">
              <Home size={32} className="text-emerald-500" />
              <span>Elite</span>
              <span className="accent">Home</span>
            </div>
            <p className="brand-description">
              The premier national ecosystem for professional sanitation,
              bespoke estate management, and elite employment protocols.
              Engineering excellence for the modern household.
            </p>
            <div className="social-links">
              <a href="#" className="social-item">
                <Twitter size={18} />
              </a>
              <a href="#" className="social-item">
                <Linkedin size={18} />
              </a>
              <a href="#" className="social-item">
                <Facebook size={18} />
              </a>
              <a href="#" className="social-item">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links Grid */}
          <div className="links-grid">
            <div className="link-group">
              <h4>Services</h4>
              <ul>
                <li>
                  <Link to="/cleaningPage">Cleaning Services</Link>
                </li>
                <li>
                  <Link to="/fumigationPage">Fumigation Services</Link>
                </li>
                <li>
                  <Link to="/maidbooking">Maid Solutions</Link>
                </li>
                <li>
                  <Link to="/providerProfile">Elite Providers</Link>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Career Node</h4>
              <ul>
                <li>
                  <Link to="/jobs">Job Board</Link>
                </li>
                <li>
                  <Link to="/cv-builder">CV Credentialing</Link>
                </li>
                <li>
                  <Link to="/training">Mastery Path</Link>
                </li>
                <li>
                  <Link to="/interview-prep">Protocol Prep</Link>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Company</h4>
              <ul>
                <li>
                  <Link to="/about">About Nexus</Link>
                </li>
                <li>
                  <Link to="/blog">Intel Feed</Link>
                </li>
                <li>
                  <Link to="/contact">Support Center</Link>
                </li>
                <li>
                  <Link to="/marketplace">Marketplace</Link>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Governance</h4>
              <ul>
                <li>
                  <Link to="/terms">Terms & Protocols</Link>
                </li>
                <li>
                  <Link to="/privacy">Privacy Shield</Link>
                </li>
                <li>
                  <Link to="/security">Security Architecture</Link>
                </li>
                <li>
                  <Link to="/compliance">Compliance</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter / CTA */}
          <div className="newsletter-column">
            <h4>Global Intelligence</h4>
            <p>
              Establish frequency for quarterly state reports and niche luxury
              insights.
            </p>
            <form className="footer-newsletter">
              <div className="input-box">
                <input type="email" placeholder="email@nexus.com" />
                <button type="submit">
                  <Send size={16} />
                </button>
              </div>
            </form>
            <div className="trust-badges">
              <div className="trust-item">
                <ShieldCheck size={14} />
                <span>Encrypted</span>
              </div>
              <div className="trust-item">
                <Globe size={14} />
                <span>National</span>
              </div>
              <div className="trust-item">
                <Award size={14} />
                <span>Certified</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="bottom-meta">
            <p>© 2026 EliteHome Core. All Rights Reserved.</p>
            <span className="operational-status">
              <span className="status-dot"></span>
              Operational Status: Optimal
            </span>
          </div>
          <p className="philosophy-tag">
            Elevating the Art of Clean through Architectural Integrity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
