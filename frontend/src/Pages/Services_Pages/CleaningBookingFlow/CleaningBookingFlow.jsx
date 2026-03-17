import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import "./CleaningBookingFlow.css"


const CleaningBookingFlow = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const providerId = searchParams.get("provider");

  const [currentStep, setCurrentStep] = useState(0);
  const [bookingData, setBookingData] = useState({
    service: "",
    duration: "",
    provider: providerId || "",
    date: "",
    time: "",
    address: "",
    city: "",
    zipCode: "",
    phone: "",
    specialInstructions: "",
    paymentMethod: "",
  });

  const steps = [
    "Service",
    "Duration",
    "Provider",
    "Address",
    "Payment",
    "Confirmation",
  ];

  const services = [
    "Home Deep Cleaning",
    "Kitchen Cleaning",
    "Bathroom Cleaning",
    "Room Cleaning",
    "Sofa & Carpet Cleaning",
    "Office Cleaning",
    "Move-in / Move-out",
    "Full-Time Maid",
    "Part-Time Maid",
  ];

  const durations = [
    { id: "2-4", label: "2-4 hours", price: 60 },
    { id: "4-6", label: "4-6 hours", price: 100 },
    { id: "8-10", label: "8-10 hours (Full-time)", price: 180 },
    { id: "24-7", label: "24/7 (Live-in)", price: 1000 },
  ];

  const providers = [
    { id: "1", name: "Sarah Johnson", rating: 4.9, price: 25 },
    { id: "2", name: "Michael Chen", rating: 4.8, price: 30 },
    { id: "3", name: "Emily Rodriguez", rating: 4.9, price: 28 },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Handle booking submission
    console.log("Booking submitted:", bookingData);
    setCurrentStep(steps.length - 1);
  };

  const updateBookingData = (field, value) => {
    setBookingData({ ...bookingData, [field]: value });
  };
  return (
    <>
      <main className="booking-container">
        {/* HEADER */}
        <header className="booking-header">
          <Link to="/cleaningPage" className="back-link">
            ← Cancel Booking
          </Link>
        </header>

        <section className="booking-wrapper">
          <header className="booking-title">
            <h1>Book Cleaning Service</h1>
            <p>Complete the steps below</p>
          </header>

          {/* PROGRESS */}
          <section className="progress">
            {steps.map((step, index) => (
              <div key={index} className="progress-step">
                <div
                  className={`circle ${currentStep >= index ? "active" : ""}`}
                >
                  {index + 1}
                </div>
                <span>{step}</span>
              </div>
            ))}
          </section>

          {/* CONTENT */}
          <section className="card">
            {/* STEP 1 */}
            {currentStep === 0 && (
              <section>
                <h2>Select Service</h2>
                <div className="grid">
                  {services.map((service) => (
                    <label key={service} className="card-option">
                      <input
                        type="radio"
                        checked={bookingData.service === service}
                        onChange={() => updateBookingData("service", service)}
                      />
                      {service}
                    </label>
                  ))}
                </div>
              </section>
            )}

            {/* STEP 2 */}
            {currentStep === 1 && (
              <section>
                <h2>Select Duration</h2>
                <div className="grid">
                  {durations.map((d) => (
                    <label key={d.id} className="card-option">
                      <input
                        type="radio"
                        checked={bookingData.duration === d.id}
                        onChange={() => updateBookingData("duration", d.id)}
                      />
                      {d.label} - ${d.price}
                    </label>
                  ))}
                </div>
              </section>
            )}

            {/* STEP 3 */}
            {currentStep === 2 && (
              <section>
                <h2>Select Provider</h2>
                {providers.map((p) => (
                  <label key={p.id} className="card-option">
                    <input
                      type="radio"
                      checked={bookingData.provider === p.id}
                      onChange={() => updateBookingData("provider", p.id)}
                    />
                    {p.name} ⭐ {p.rating}
                  </label>
                ))}
              </section>
            )}

            {/* STEP 4 */}
            {currentStep === 3 && (
              <section>
                <h2>Address</h2>

                <input
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => updateBookingData("date", e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Address"
                  value={bookingData.address}
                  onChange={(e) => updateBookingData("address", e.target.value)}
                />
              </section>
            )}

            {/* STEP 5 */}
            {currentStep === 4 && (
              <section>
                <h2>Payment</h2>

                {["Card", "Cash"].map((method) => (
                  <label key={method} className="card-option">
                    <input
                      type="radio"
                      checked={bookingData.paymentMethod === method}
                      onChange={() =>
                        updateBookingData("paymentMethod", method)
                      }
                    />
                    {method}
                  </label>
                ))}
              </section>
            )}

            {/* STEP 6 */}
            {currentStep === 5 && (
              <section className="confirmation">
                <h2>Booking Confirmed ✅</h2>
                <p>Your booking is successful</p>
              </section>
            )}

            {/* NAV */}
            {currentStep < 5 && (
              <div className="actions">
                {currentStep > 0 && <button onClick={handleBack}>Back</button>}
                <button onClick={currentStep === 4 ? handleSubmit : handleNext}>
                  Continue
                </button>
              </div>
            )}
          </section>
        </section>
      </main>
    </>
  );
};

export { CleaningBookingFlow };
