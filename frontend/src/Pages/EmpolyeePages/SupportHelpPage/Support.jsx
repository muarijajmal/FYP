import React from "react";
import "./Support.css"

const Support = () => {
  return (
    <>
      <main className="support-page">
        {/* Page Header */}
        <section className="support-header">
          <h2>Support & Help Center</h2>
          <p>
            If you need assistance, please choose the appropriate option below.
          </p>
        </section>

        {/* Emergency Section */}
        <section className="emergency-section">
          <h3>🚨 Emergency Support</h3>
          <p>
            If you are facing an urgent issue during a job or feel unsafe,
            immediately contact the admin.
          </p>

          {/* Direct Call Button */}
          <a href="tel:+923001234567" className="emergency-btn">
            Call Admin Now
          </a>
        </section>

        {/* Contact Support */}
        <section className="contact-support">
          <h3>📞 Contact Support (Non-Emergency)</h3>

          <ul>
            <li>
              <strong>Email:</strong> support@homeservice.com
            </li>
            <li>
              <strong>Helpline:</strong> +92 311 9876543
            </li>
            <li>
              <strong>Office Hours:</strong> 9:00 AM – 6:00 PM
            </li>
          </ul>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <h3>❓ Frequently Asked Questions</h3>

          <article className="faq-item">
            <h4>How can I update my availability?</h4>
            <p>You can update your availability from your profile section.</p>
          </article>

          <article className="faq-item">
            <h4>How do I report a customer issue?</h4>
            <p>Immediately contact admin using the emergency button above.</p>
          </article>

          <article className="faq-item">
            <h4>When will I receive my payment?</h4>
            <p>Payments are processed weekly after job verification.</p>
          </article>
        </section>

        {/* Important Guidelines */}
        <section className="guidelines-section">
          <h3>📘 Important Guidelines</h3>
          <ul>
            <li>Always confirm booking details before starting work.</li>
            <li>Maintain professional behavior with customers.</li>
            <li>Wear proper uniform (if provided).</li>
            <li>Report any safety concerns immediately.</li>
          </ul>
        </section>
      </main>
    </>
  );
};

export { Support };
