import React, { useState } from "react";
import "./FumigationBooking.css";
import { Link } from "react-router";
import {
  Bug,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Home,
  Calendar,
  User,
  MapPin,
  Clock,
  Phone,
  Mail,
} from "lucide-react";

const FumigationBooking = () => {
  const SERVICE_TYPES = [
    "Cockroach Control",
    "Termite Treatment",
    "Rodent Control",
    "Bed Bug Treatment",
    "Mosquito Control",
    "Commercial Fumigation",
  ];

  const PROPERTY_TYPES = ["Home", "Apartment", "Office", "Commercial"];

  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    serviceType: "",
    propertyType: "",
    propertySize: "",
    numberOfRooms: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    specialInstructions: "",
    fullName: "",
    phoneNumber: "",
    email: "",
  });

   const timeSlots = ["8:00 AM - 10:00 AM", "10:00 AM - 12:00 PM", "12:00 PM - 2:00 PM", "2:00 PM - 4:00 PM", "4:00 PM - 6:00 PM"];

  const update = (field, value) =>
    setBookingData((prev) => ({ ...prev, [field]: value }));

  const nextStep = () => currentStep < 5 && setCurrentStep((s) => s + 1);
  const prevStep = () => currentStep > 1 && setCurrentStep((s) => s - 1);

  const handleSubmit = () => {
    console.log("Booking submitted:", bookingData);
    alert("Booking request submitted successfully!");
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return bookingData.serviceType !== "";
      case 2:
        return (
          bookingData.propertyType &&
          bookingData.propertySize &&
          bookingData.numberOfRooms &&
          bookingData.address
        );
      case 3:
        return bookingData.preferredDate && bookingData.preferredTime;
      case 4:
        return (
          bookingData.fullName && bookingData.phoneNumber && bookingData.email
        );
      default:
        return true;
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <>
      <main className="booking-page">
        <div className="booking-container">
          {/* ── Page Header ── */}
          <header className="booking-header">
            <h1>Book Fumigation Service</h1>
            <p>Complete the steps below to schedule your fumigation service</p>
          </header>

          {/* ── Progress Stepper ── */}
          <nav className="stepper" aria-label="Booking progress">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="stepper__item">
                <div className="stepper__node-wrapper">
                  <div
                    className={`stepper__circle ${currentStep >= step ? "stepper__circle--active" : ""}`}
                    aria-current={currentStep === step ? "step" : undefined}
                  >
                    {currentStep > step ? <CheckCircle size={20} /> : step}
                  </div>
                  <span className="stepper__label">
                    {step === 1 && "Service"}
                    {step === 2 && "Property"}
                    {step === 3 && "Schedule"}
                    {step === 4 && "Contact"}
                    {step === 5 && "Confirm"}
                  </span>
                </div>
                {step < 5 && (
                  <div
                    className={`stepper__connector ${currentStep > step ? "stepper__connector--active" : ""}`}
                  />
                )}
              </div>
            ))}
          </nav>

          {/* ── Step Card ── */}
          <section className="step-card" aria-live="polite">
            {/* Step 1 — Service */}
            {currentStep === 1 && (
              <article className="step-section">
                <h2>Select Fumigation Service</h2>
                <ul className="service-grid" role="list">
                  {SERVICE_TYPES.map((service) => (
                    <li key={service}>
                      <button
                        type="button"
                        onClick={() => update("serviceType", service)}
                        className={`option-card ${bookingData.serviceType === service ? "option-card--selected" : ""}`}
                        aria-pressed={bookingData.serviceType === service}
                      >
                        <Bug
                          size={22}
                          className={
                            bookingData.serviceType === service
                              ? "icon--active"
                              : "icon--muted"
                          }
                        />
                        <span>{service}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            )}

            {/* Step 2 — Property */}
            {currentStep === 2 && (
              <article className="step-section">
                <h2>Property Information</h2>

                <fieldset className="field-group">
                  <legend>Property Type</legend>
                  <ul className="property-type-grid" role="list">
                    {PROPERTY_TYPES.map((type) => (
                      <li key={type}>
                        <button
                          type="button"
                          onClick={() => update("propertyType", type)}
                          className={`option-card option-card--compact ${bookingData.propertyType === type ? "option-card--selected" : ""}`}
                          aria-pressed={bookingData.propertyType === type}
                        >
                          <Home
                            size={18}
                            className={
                              bookingData.propertyType === type
                                ? "icon--active"
                                : "icon--muted"
                            }
                          />
                          <span>{type}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </fieldset>

                <fieldset className="field-group">
                  <legend>Property Size (sq ft)</legend>
                  <input
                    type="text"
                    value={bookingData.propertySize}
                    onChange={(e) => update("propertySize", e.target.value)}
                    placeholder="e.g., 1500"
                    className="text-input"
                  />
                </fieldset>

                <fieldset className="field-group">
                  <legend>Number of Rooms</legend>
                  <input
                    type="number"
                    value={bookingData.numberOfRooms}
                    onChange={(e) => update("numberOfRooms", e.target.value)}
                    placeholder="e.g., 4"
                    className="text-input"
                  />
                </fieldset>

                <fieldset className="field-group">
                  <legend>
                    <MapPin size={14} aria-hidden="true" /> Address / Location
                  </legend>
                  <textarea
                    value={bookingData.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="Enter your complete address"
                    rows={3}
                    className="textarea-input"
                  />
                </fieldset>
              </article>
            )}

            {/* Step 3 — Schedule */}
            {currentStep === 3 && (
              <article className="step-section">
                <h2>Schedule Service</h2>

                <fieldset className="field-group">
                  <legend>
                    <Calendar size={14} aria-hidden="true" /> Preferred Date
                  </legend>
                  <input
                    type="date"
                    value={bookingData.preferredDate}
                    onChange={(e) => update("preferredDate", e.target.value)}
                    min={todayStr}
                    className="text-input"
                  />
                </fieldset>

                <fieldset className="field-group">
                  <legend>
                    <Clock size={14} aria-hidden="true" /> Preferred Time
                  </legend>
                  <ul className="time-grid" role="list">
                    {timeSlots.map((slot) => (
                      <li key={slot}>
                        <button
                          type="button"
                          onClick={() => update("preferredTime", slot)}
                          className={`option-card option-card--time ${bookingData.preferredTime === slot ? "option-card--selected" : ""}`}
                          aria-pressed={bookingData.preferredTime === slot}
                        >
                          {slot}
                        </button>
                      </li>
                    ))}
                  </ul>
                </fieldset>

                <fieldset className="field-group">
                  <legend>Special Instructions (Optional)</legend>
                  <textarea
                    value={bookingData.specialInstructions}
                    onChange={(e) =>
                      update("specialInstructions", e.target.value)
                    }
                    placeholder="Any special instructions or requirements"
                    rows={4}
                    className="textarea-input"
                  />
                </fieldset>
              </article>
            )}

            {/* Step 4 — Contact */}
            {currentStep === 4 && (
              <article className="step-section">
                <h2>Contact Details</h2>

                <fieldset className="field-group">
                  <legend>
                    <User size={14} aria-hidden="true" /> Full Name
                  </legend>
                  <input
                    type="text"
                    value={bookingData.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="Enter your full name"
                    className="text-input"
                    autoComplete="name"
                  />
                </fieldset>

                <fieldset className="field-group">
                  <legend>
                    <Phone size={14} aria-hidden="true" /> Phone Number
                  </legend>
                  <input
                    type="tel"
                    value={bookingData.phoneNumber}
                    onChange={(e) => update("phoneNumber", e.target.value)}
                    placeholder="Enter your phone number"
                    className="text-input"
                    autoComplete="tel"
                  />
                </fieldset>

                <fieldset className="field-group">
                  <legend>
                    <Mail size={14} aria-hidden="true" /> Email Address
                  </legend>
                  <input
                    type="email"
                    value={bookingData.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="Enter your email address"
                    className="text-input"
                    autoComplete="email"
                  />
                </fieldset>
              </article>
            )}

            {/* Step 5 — Confirmation */}
            {currentStep === 5 && (
              <article className="step-section">
                <h2>Booking Summary</h2>

                <section className="summary-block summary-block--accent">
                  <h3>Service Details</h3>
                  <dl>
                    <div className="summary-row">
                      <dt>Service Type</dt>
                      <dd>{bookingData.serviceType}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Property Type</dt>
                      <dd>{bookingData.propertyType}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Property Size</dt>
                      <dd>{bookingData.propertySize} sq ft</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Number of Rooms</dt>
                      <dd>{bookingData.numberOfRooms}</dd>
                    </div>
                  </dl>
                </section>

                <section className="summary-block">
                  <h3>Schedule</h3>
                  <dl>
                    <div className="summary-row">
                      <dt>Date</dt>
                      <dd>{bookingData.preferredDate}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Time</dt>
                      <dd>{bookingData.preferredTime}</dd>
                    </div>
                  </dl>
                </section>

                <section className="summary-block">
                  <h3>Contact Information</h3>
                  <dl>
                    <div className="summary-row">
                      <dt>Name</dt>
                      <dd>{bookingData.fullName}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Phone</dt>
                      <dd>{bookingData.phoneNumber}</dd>
                    </div>
                    <div className="summary-row">
                      <dt>Email</dt>
                      <dd>{bookingData.email}</dd>
                    </div>
                  </dl>
                </section>

                <section className="summary-block">
                  <h3>Address</h3>
                  <address>{bookingData.address}</address>
                </section>

                {bookingData.specialInstructions && (
                  <section className="summary-block">
                    <h3>Special Instructions</h3>
                    <p>{bookingData.specialInstructions}</p>
                  </section>
                )}
              </article>
            )}
          </section>

          {/* ── Navigation Buttons ── */}
          <footer className="booking-footer">
            <div className="booking-footer__prev">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn btn--outline"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                  Previous
                </button>
              )}
            </div>

            <Link to="/fumigationPage" className="booking-footer__cancel">
              Cancel
            </Link>

            <div className="booking-footer__next">
              {currentStep < 5 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!isStepValid()}
                  className="btn btn--primary"
                >
                  Next
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="btn btn--success"
                >
                  <CheckCircle size={18} aria-hidden="true" />
                  Confirm Booking
                </button>
              )}
            </div>
          </footer>
        </div>
      </main>
    </>
  );
};

export { FumigationBooking };
