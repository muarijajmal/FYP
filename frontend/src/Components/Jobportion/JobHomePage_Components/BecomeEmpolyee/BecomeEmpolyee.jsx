import React from "react";
import "./BecomeEmpolyee.css";
import { useNavigate } from "react-router-dom";

const BecomeEmpolyee = () => {
  const navigate = useNavigate();
  return (
    <>
      <section className="employee-section">
        <div className="employee-content">
          <div className="left-side">
            <h2>Become an Employee</h2>
            <p>
              Join thousands of professionals finding meaningful work with
              verified employers. Flexible schedules, competitive pay, and
              growth opportunities await you.
            </p>
            <button onClick={() => navigate("/signup")}>
              Sign Up as an Employee
            </button>
          </div>

          <div className="right-side">
            <img
              src="/serviesphoto/jobhomepage.avif"
              alt="Professional employee illustration"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export { BecomeEmpolyee };
