import React from "react";
import "./BecomeEmployee.css";
import { useNavigate } from "react-router-dom";
import { UserPlus, Briefcase, Award } from "lucide-react";

const BecomeEmployee = () => {
  const navigate = useNavigate();
  return (
    <section className="become-employee-section">
      <div className="section-container">
        <div className="employee-card">
          <div className="card-content">
            <div className="badge">Career Advancement</div>
            <h2>Join the Elite Fleet</h2>
            <p>
              Architect your future with verified placements, high-yield
              compensation packages, and a network of distinguished employers
              who value molecular precision and dedication.
            </p>

            <div className="benefits-grid">
              <div className="benefit">
                <div className="benefit-icon">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h4>Verified Work</h4>
                  <p>Only pre-screened elite employers.</p>
                </div>
              </div>
              <div className="benefit">
                <div className="benefit-icon">
                  <Award size={20} />
                </div>
                <div>
                  <h4>Career Growth</h4>
                  <p>Certification paths for specialists.</p>
                </div>
              </div>
            </div>

            <button onClick={() => navigate("/signup")} className="enroll-btn">
              <UserPlus size={18} />
              <span>Register as a Specialist</span>
            </button>
          </div>

          <div className="card-image">
            <div className="image-stack">
              <img
                src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=600"
                alt="Elite Specialist"
                className="main-img"
              />
              <img
                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=400"
                alt="Specialist at work"
                className="accent-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { BecomeEmployee };
