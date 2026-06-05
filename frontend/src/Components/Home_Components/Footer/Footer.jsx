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
              Your trusted platform for home cleaning services, jobs, and
              handmade products. We help you find the best workers and services
              for your home.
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
              <h4>Our Services</h4>
              <ul>
                <li>
                  <Link to="/services/cleaningPage">Home Cleaning</Link>
                </li>
                <li>
                  <Link to="/services/fumigationPage">Pest Control</Link>
                </li>
                <li>
                  <Link to="/services/maidbooking">Maid Services</Link>
                </li>
                <li>
                  <Link to="/services/providerProfile">
                    Our Service Providers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Jobs & Career</h4>
              <ul>
                <li>
                  <Link to="/jobs/jobs">Find Jobs</Link>
                </li>
                <li>
                  <Link to="/pages/cvbuilder">Build Your CV</Link>
                </li>
                <li>
                  <Link to="/pages/interview-prep">Interview Tips</Link>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Company</h4>
              <ul>
                <li>
                  <Link to="/pages/about">About Us</Link>
                </li>
                <li>
                  <Link to="/pages/blogs">Blogs & Tips</Link>
                </li>
                <li>
                  <Link to="/pages/contact">Contact Support</Link>
                </li>
                <li>
                  <Link to="/market/markethomepage">Marketplace</Link>
                </li>
              </ul>
            </div>

            <div className="link-group">
              <h4>Legal</h4>
              <ul>
                <li>
                  <Link to="/pages/terms">Terms & Conditions</Link>
                </li>
                <li>
                  <Link to="/pages/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/pages/security">Security</Link>
                </li>
                <li>
                  <Link to="/pages/compliance">Compliance</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter / CTA */}
          <div className="newsletter-column">
            <h4>Stay Updated</h4>
            <p>
              Get the latest updates, tips, and offers directly in your inbox.
            </p>
            <form className="footer-newsletter">
              <div className="input-box">
                <input type="email" placeholder="your email address" />
                <button type="submit">
                  <Send size={16} />
                </button>
              </div>
            </form>
            <div className="trust-badges">
              <div className="trust-item">
                <ShieldCheck size={14} />
                <span>Secure & Safe</span>
              </div>
              <div className="trust-item">
                <Globe size={14} />
                <span>Pakistan Wide</span>
              </div>
              <div className="trust-item">
                <Award size={14} />
                <span>Trusted Service</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="bottom-meta">
            <p>© 2026 EliteHome. All rights reserved.</p>
            <span className="operational-status">
              <span className="status-dot"></span>
              Status: Active & Running
            </span>
          </div>
          <p className="philosophy-tag">
            Making homes clean, jobs easy, and shopping simple.
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
