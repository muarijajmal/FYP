import React from "react";
import "./TermsCondition.css";

const TermsCondition = () => {
  return (
    <>
      <div className="terms-container">
        <div className="term-heading">
          <h1>Terms and Conditions</h1>
          <p>
            Give your visitor a smooth online experience with a solid UX design
          </p>
        </div>
        <div className="term-content">
          <div className="content-details">
            <h2>1. Introduction</h2>
            <p>
              Welcome to the Household Helping Services Platform. This platform
              is designed to connect customers with trusted and verified service
              providers for household services such as maid services, home
              cleaning, fumigation, and other related support. Our goal is to
              offer a safe, reliable, and convenient digital environment where
              users can easily book services and manage their needs with
              confidence.
            </p>
            <p>
              By accessing or using this platform, you agree to comply with
              these Terms and Conditions and all applicable policies. These
              terms define the rights, responsibilities, and obligations of both
              users and service providers. Please read them carefully to
              understand how our platform operates and how we ensure quality,
              safety, and transparency in all services offered.
            </p>
          </div>
          <div className="content-details">
            <h2>2. User Accounts and Registration</h2>
            <p>
              To use our services, users must create an account by providing
              accurate and complete information. Each user is responsible for
              maintaining the security of their login credentials. Creating
              fake, misleading, or duplicate accounts is strictly prohibited and
              may result in account suspension.
            </p>
          </div>
          <div className="content-details">
            <h2>3. Service Booking and Usage</h2>
            <p>
              All service requests must be made through the Household Helping
              Services Platform. Users are responsible for selecting the correct
              service, date, time, and location before confirming a booking.
              Once a booking is confirmed, users should ensure availability at
              the scheduled time.
            </p>
            <p>
              Cancellations should be made in advance whenever possible.
              Repeated late cancellations or failure to attend scheduled
              services may result in restrictions on future bookings.
            </p>
            <p>
              Users are expected to use platform services responsibly and for
              lawful purposes only. Any misuse of services, inappropriate
              behavior toward service providers, or involvement in illegal
              activities is strictly prohibited.
            </p>
            <p>
              The platform reserves the right to modify, reschedule, or cancel
              bookings in case of technical issues, safety concerns, or
              operational limitations.
            </p>
          </div>
          <div className="content-details">
            <h2>4. Payments and Fees</h2>
            <p>
              All payments for services must be made through the Household
              Helping Services Platform using the available secure payment
              methods. Users are required to complete full payment before a
              service is confirmed, unless otherwise specified.
            </p>
            <p>
              Service prices, taxes (if applicable), and platform charges are
              clearly displayed before booking confirmation. By confirming a
              booking, users agree to pay the stated amount.
            </p>
            <p>
              Refunds may be issued in case of service cancellation,
              unavailability of service providers, or verified service-related
              issues. Refund requests will be reviewed and processed according
              to the platform’s refund policy and applicable conditions.
            </p>
            <p>
              The platform may charge a service or commission fee for
              facilitating bookings and managing services. These fees help
              maintain platform operations, customer support, and service
              quality.
            </p>
            <p>
              Any attempt to bypass the platform’s payment system or engage in
              unauthorized transactions is strictly prohibited and may result in
              account suspension.
            </p>
          </div>
          <div className="content-details">
            <h2>5. Safety and Verification</h2>
            <h4>User Verification</h4>
            <p>
              To maintain a secure environment, users may need to provide
              accurate information during registration, including:
              <ul>
                <li>Valid email address</li>
                <li>Phone number verification</li>
                <li>Identity verification for certain services</li>
              </ul>
              Providing false information may result in account suspension or
              termination.
            </p>
            <h4>Account Security</h4>
            <p>
              <ul>
                <li>Keep your login credentials confidential.</li>
                <li>
                  Enable security measures like two-factor authentication (2FA)
                  if available.
                </li>
                <li>Report any unauthorized access immediately.</li>
              </ul>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export { TermsCondition };
