import React from "react";
import "./ServiceProcess.css"
const ServiceProcess = () => {
  return (
    <>
      <section className="service-process">
        <div className="container">
          <h2>How It Works</h2>

          <div className="process-grid">
            <div className="process-card">
              <span>1</span>
              <h3>Select Service</h3>
              <p>Choose Cleaning or Fumigation service.</p>
            </div>

            <div className="process-card">
              <span>2</span>
              <h3>Book Appointment</h3>
              <p>Select your preferred date and time.</p>
            </div>

            <div className="process-card">
              <span>3</span>
              <h3>Professional Visit</h3>
              <p>Our team arrives and performs the service.</p>
            </div>

            <div className="process-card">
              <span>4</span>
              <h3>Enjoy Results</h3>
              <p>Relax and enjoy a clean and safe space.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { ServiceProcess };
