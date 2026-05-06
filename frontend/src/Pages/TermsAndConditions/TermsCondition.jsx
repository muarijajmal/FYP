import React from "react";
import "./TermsCondition.css";

const TermsCondition = () => {
  return (
    <>
      <main className="terms-page">
        {/* Hero Section */}
        <header className="terms-hero">
          <div className="terms-container">
            <h1>Terms & Conditions</h1>
            <p className="last-update">Last updated: March 1, 2026</p>
          </div>
        </header>

        {/* Terms Content */}
        <section className="terms-content-section">
          <div className="terms-container">
            <article className="terms-card">
              <section>
                <h2>1. Acceptance of Terms</h2>
                <p>
                  By accessing and using EliteHome's platform, you accept and
                  agree to be bound by the terms and provision of this
                  agreement. If you do not agree to abide by the above, please
                  do not use this service.
                </p>
              </section>

              <section>
                <h2>2. Use License</h2>
                <p>
                  Permission is granted to temporarily download one copy of the
                  materials (information or software) on EliteHome's platform for
                  personal, non-commercial transitory viewing only. This is the
                  grant of a license, not a transfer of title, and under this
                  license you may not
                </p>

                <ul>
                  <li>Modify or copy the materials</li>
                  <li>
                    Use the materials for any commercial purpose or public
                    display
                  </li>
                  <li>
                    Attempt to decompile or reverse engineer any software
                    contained on the platform
                  </li>
                  <li>
                    Remove any copyright or proprietary notations from materials
                  </li>
                </ul>
              </section>

              <section>
                <h2>3. Service Provider Terms</h2>
                <p>Service providers registered on EliteHome agree to:</p>

                <ul>
                  <li>Provide accurate and truthful information</li>
                  <li>Maintain professional standards</li>
                  <li>Complete bookings as agreed</li>
                  <li>Comply with local laws and regulations</li>
                  <li>Maintain appropriate insurance coverage</li>
                </ul>
              </section>

              <section>
                <h2>4. Client Responsibilities</h2>
                <p>Clients using EliteHome services agree to:</p>

                <ul>
                  <li>Provide accurate booking information</li>
                  <li>Be present or arrange access</li>
                  <li>Provide a safe working environment</li>
                  <li>Make timely payments</li>
                  <li>Respect service providers</li>
                </ul>
              </section>

              <section>
                <h2>5. Marketplace Terms</h2>
                <p>Sellers on the EliteHome marketplace agree to:</p>

                <ul>
                  <li>Sell only handmade or artisan products</li>
                  <li>Provide accurate descriptions and images</li>
                  <li>Ship products within stated timeframes</li>
                  <li>Handle returns according to policies</li>
                  <li>Pay applicable platform fees</li>
                </ul>
              </section>

              <section>
                <h2>6. Payment Terms</h2>
                <p>
                  All payments made through EliteHome are subject to payment
                  processing terms. Prices for services and products are set by
                  individual providers and sellers. All payments made through
                  EliteHome are subject to our payment processing terms. EliteHome
                  may charge service fees for the use of the platform. Prices
                  for services and products are set by individual providers and
                  sellers.
                </p>
              </section>

              <section>
                <h2>7. Cancellation Policy</h2>
                <p>
                  Cancellations must be made according to the provider's
                  cancellation policy. Last-minute cancellations may be subject
                  to fees. EliteHome reserves the right to cancel services for
                  non-compliance with terms.
                </p>
              </section>

              <section>
                <h2>8. Intellectual Property</h2>
                <p>
                  The content, graphics, and design related to EliteHome are
                  protected under copyright laws. Copying or redistribution is
                  prohibited. The content, organization, graphics, design, and
                  other matters related to EliteHome are protected under
                  applicable copyrights and other proprietary laws. Copying,
                  redistribution, use or publication of any such matters or any
                  part of the site is prohibited
                </p>
              </section>

              <section>
                <h2>9. Limitation of Liability</h2>
                <p>
                  EliteHome acts only as a platform connecting providers and
                  clients. We are not responsible for service quality or
                  damages. EliteHome acts as a platform connecting service
                  providers with clients. We are not liable for the quality of
                  services provided, damages to property, or injuries sustained
                  during service provision. Service providers maintain
                  independent contractor status.
                </p>
              </section>

              <section>
                <h2>10. Dispute Resolution</h2>
                <p>
                  Any disputes arising from the use of EliteHome services should
                  first be addressed through our customer support. If resolution
                  cannot be reached, parties agree to binding arbitration in
                  accordance with the rules of the American Arbitration
                  Association.
                </p>
              </section>

              <section>
                <h2>11. Privacy</h2>
                <p>
                  Your use of EliteHome is also governed by our Privacy Policy.
                </p>
              </section>

              <section>
                <h2>12. Modifications to Terms</h2>
                <p>
                  EliteHome reserves the right to modify these terms at any time.
                  We will notify users of significant changes via email or
                  platform notifications. Continued use of the platform after
                  changes constitutes acceptance of modified terms.
                </p>
              </section>

              <section>
                <h2>13. Termination</h2>
                <p>
                  EliteHome may terminate or suspend access to our service
                  immediately, without prior notice or liability, for any
                  reason, including breach of these Terms. Upon termination,
                  your right to use the service will immediately cease.
                </p>
              </section>

              <section>
                <h2>14. Governing Law</h2>
                <p>
                  These terms shall be governed by and construed in accordance
                  with the laws of the State of New York, without regard to its
                  conflict of law provisions
                </p>
              </section>

              <section>
                <h2>15. Contact Information</h2>
                <p>If you have questions about these Terms:</p>

                <address>
                  Email: legal@EliteHome.com <br />
                  Phone: +1 (555) 123-4567 <br />
                  Address: 123 Business Street, New York, NY 10001
                </address>
              </section>
            </article>
          </div>
        </section>
      </main>
    </>
  );
};

export { TermsCondition };
