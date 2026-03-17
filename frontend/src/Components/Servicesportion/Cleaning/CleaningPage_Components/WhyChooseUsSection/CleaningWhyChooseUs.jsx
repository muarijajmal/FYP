import React from "react";
import "./CleaningWhyChooseUs.css";
import { Sparkles, Clock } from "lucide-react";

const CleaningWhyChooseUs = () => {
  return (
    <>
      <main className="why">
        <section className="why-container">
          {/* Header */}
          <header className="why-header">
            <h2>Why Choose CleanHub?</h2>
            <p>
              We're committed to providing the best cleaning services with
              verified professionals
            </p>
          </header>

          {/* Cards */}
          <section className="why-grid">
            {/* Card 1 */}
            <article className="why-card">
              <div className="why-icon blue">
                <Sparkles />
              </div>
              <h3>Verified Professionals</h3>
              <p>All service providers are background checked and verified</p>
            </article>

            {/* Card 2 */}
            <article className="why-card">
              <div className="why-icon green">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3>Quality Guarantee</h3>
              <p>100% satisfaction guaranteed or your money back</p>
            </article>

            {/* Card 3 */}
            <article className="why-card">
              <div className="why-icon purple">
                <Clock />
              </div>
              <h3>Flexible Scheduling</h3>
              <p>Book services at your convenience, 7 days a week</p>
            </article>
          </section>
        </section>
      </main>
    </>
  );
};

export { CleaningWhyChooseUs };
