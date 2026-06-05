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
            <div className="badge">Start Your Career</div>
            <h2>Join Our Team</h2>
            <p>
              Find verified jobs with good families and companies. Get fair pay,
              grow your skills, and build a better future with us.
            </p>

            <div className="benefits-grid">
              <div className="benefit">
                <div className="benefit-icon">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h4>Verified Jobs</h4>
                  <p>Work only with trusted employers.</p>
                </div>
              </div>
              <div className="benefit">
                <div className="benefit-icon">
                  <Award size={20} />
                </div>
                <div>
                  <h4>Skill Development</h4>
                  <p>Free training to improve your skills.</p>
                </div>
              </div>
            </div>

            <button onClick={() => navigate("/signup")} className="enroll-btn">
              <UserPlus size={18} />
              <span>Sign Up as Employee</span>
            </button>
          </div>

          <div className="card-image">
            <div className="image-stack">
              <img
                src="/imges/emp.avif"
                alt="Professional Worker"
                className="main-img"
              />
              <img
                src="/imges/emp1.avif"
                alt="Worker on duty"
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
