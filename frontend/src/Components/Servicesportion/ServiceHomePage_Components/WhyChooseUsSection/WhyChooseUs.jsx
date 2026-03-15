import React from "react";
import "./WhyChooseUs.css"

const WhyChooseUs = () => {
  return (
    <>
      <section className="why-section">
        <div className="container">
          <h2>Why Choose Our Services</h2>

          <div className="why-grid">
            <div className="why-card">
              <h3>Experienced Professionals</h3>
              <p>Our trained experts deliver high quality service.</p>
            </div>

            <div className="why-card">
              <h3>Eco Friendly Products</h3>
              <p>Safe cleaning and pest control solutions.</p>
            </div>

            <div className="why-card">
              <h3>Fast Booking</h3>
              <p>Simple and quick service booking process.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { WhyChooseUs };
