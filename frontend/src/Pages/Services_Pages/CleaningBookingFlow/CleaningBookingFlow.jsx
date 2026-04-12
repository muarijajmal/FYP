import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  Calendar,
  MapPin,
  CreditCard,
  Clock,
  User,
  Star,
} from "lucide-react";
import "./CleaningBookingFlow.css";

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
    { name: "Service", icon: "service" },
    { name: "Duration", icon: "duration" },
    { name: "Provider", icon: "user" },
    { name: "Address", icon: "address" },
    { name: "Payment", icon: "payment" },
    { name: "Confirmation", icon: "check" },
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
    {
      id: "2-4",
      label: "2-4 hours",
      price: 60,
      description: "Perfect for small apartments",
    },
    {
      id: "4-6",
      label: "4-6 hours",
      price: 100,
      description: "Ideal for standard homes",
    },
    {
      id: "8-10",
      label: "8-10 hours (Full-time)",
      price: 180,
      description: "Complete deep cleaning",
    },
    {
      id: "24-7",
      label: "24/7 (Live-in)",
      price: 1000,
      description: "Full-time maid service",
    },
  ];

  const providers = [
    {
      id: "1",
      name: "Sarah Johnson",
      rating: 4.9,
      price: 25,
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100",
    },
    {
      id: "2",
      name: "Michael Chen",
      rating: 4.8,
      price: 30,
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      rating: 4.9,
      price: 28,
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100",
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = () => {
    console.log("Booking submitted:", bookingData);
    setCurrentStep(steps.length - 1);
  };

  const updateBookingData = (field, value) => {
    setBookingData({ ...bookingData, [field]: value });
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return bookingData.service !== "";
      case 1:
        return bookingData.duration !== "";
      case 2:
        return bookingData.provider !== "";
      case 3:
        return bookingData.address !== "" && bookingData.date !== "";
      case 4:
        return bookingData.paymentMethod !== "";
      default:
        return true;
    }
  };

  return (
    <main className="booking-container">
      {/* HEADER */}
      <header className="booking-header">
        <Link to="/cleaningPage" className="back-link">
          <ArrowLeft size={18} />
          Cancel Booking
        </Link>
      </header>

      <div className="booking-wrapper">
        <header className="booking-title">
          <h1>Book Cleaning Service</h1>
          <p>Complete the steps below to schedule your cleaning</p>
        </header>

        {/* PROGRESS BAR */}
        <nav className="progress" aria-label="Booking steps">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`progress-step ${currentStep === index ? "current" : ""} ${currentStep > index ? "completed" : ""}`}
            >
              <div className={`circle ${currentStep >= index ? "active" : ""}`}>
                {currentStep > index ? <CheckCircle size={18} /> : index + 1}
              </div>
              <span className="step-label">{step.name}</span>
              {index < steps.length - 1 && <div className="step-line" />}
            </div>
          ))}
        </nav>

        {/* CONTENT */}
        <div className="card">
          {/* STEP 1 - SERVICE */}
          {currentStep === 0 && (
            <section className="step-content">
              <header className="step-header">
                <h2>Select Service Type</h2>
                <p>Choose the cleaning service you need</p>
              </header>
              <div className="services-grid">
                {services.map((service) => (
                  <label
                    key={service}
                    className={`service-option ${bookingData.service === service ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="service"
                      checked={bookingData.service === service}
                      onChange={() => updateBookingData("service", service)}
                    />
                    <div className="option-content">
                      <span className="option-title">{service}</span>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          )}

          {/* STEP 2 - DURATION */}
          {currentStep === 1 && (
            <section className="step-content">
              <header className="step-header">
                <h2>Select Duration</h2>
                <p>Choose how long you need the service</p>
              </header>
              <div className="durations-grid">
                {durations.map((duration) => (
                  <label
                    key={duration.id}
                    className={`duration-option ${bookingData.duration === duration.id ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="duration"
                      checked={bookingData.duration === duration.id}
                      onChange={() =>
                        updateBookingData("duration", duration.id)
                      }
                    />
                    <div className="duration-content">
                      <div className="duration-header">
                        <Clock size={18} />
                        <strong>{duration.label}</strong>
                      </div>
                      <p className="duration-desc">{duration.description}</p>
                      <div className="duration-price">${duration.price}</div>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          )}

          {/* STEP 3 - PROVIDER */}
          {currentStep === 2 && (
            <section className="step-content">
              <header className="step-header">
                <h2>Select Provider</h2>
                <p>Choose from our top-rated professionals</p>
              </header>
              <div className="providers-grid">
                {providers.map((provider) => (
                  <label
                    key={provider.id}
                    className={`provider-option ${bookingData.provider === provider.id ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="provider"
                      checked={bookingData.provider === provider.id}
                      onChange={() =>
                        updateBookingData("provider", provider.id)
                      }
                    />
                    <div className="provider-content">
                      <img
                        src={provider.image}
                        alt={provider.name}
                        className="provider-image"
                      />
                      <div className="provider-info">
                        <strong className="provider-name">
                          {provider.name}
                        </strong>
                        <div className="provider-rating">
                          <Star size={14} className="star-icon" />
                          <span>{provider.rating}</span>
                        </div>
                        <span className="provider-price">
                          ${provider.price}/hr
                        </span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          )}

          {/* STEP 4 - ADDRESS */}
          {currentStep === 3 && (
            <section className="step-content">
              <header className="step-header">
                <h2>Address & Schedule</h2>
                <p>Tell us where and when you need the service</p>
              </header>
              <form className="address-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>
                      <Calendar size={16} />
                      Select Date
                    </label>
                    <input
                      type="date"
                      value={bookingData.date}
                      onChange={(e) =>
                        updateBookingData("date", e.target.value)
                      }
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <Clock size={16} />
                      Select Time
                    </label>
                    <select
                      value={bookingData.time}
                      onChange={(e) =>
                        updateBookingData("time", e.target.value)
                      }
                    >
                      <option value="">Select time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>
                    <MapPin size={16} />
                    Street Address
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full address"
                    value={bookingData.address}
                    onChange={(e) =>
                      updateBookingData("address", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      placeholder="City"
                      value={bookingData.city}
                      onChange={(e) =>
                        updateBookingData("city", e.target.value)
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Zip Code</label>
                    <input
                      type="text"
                      placeholder="Zip Code"
                      value={bookingData.zipCode}
                      onChange={(e) =>
                        updateBookingData("zipCode", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Your contact number"
                    value={bookingData.phone}
                    onChange={(e) => updateBookingData("phone", e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Special Instructions (Optional)</label>
                  <textarea
                    placeholder="Any special requests or instructions..."
                    value={bookingData.specialInstructions}
                    onChange={(e) =>
                      updateBookingData("specialInstructions", e.target.value)
                    }
                    rows={3}
                  />
                </div>
              </form>
            </section>
          )}

          {/* STEP 5 - PAYMENT */}
          {currentStep === 4 && (
            <section className="step-content">
              <header className="step-header">
                <h2>Payment Method</h2>
                <p>Select how you want to pay</p>
              </header>
              <div className="payment-methods">
                {["Credit Card", "Debit Card", "Cash"].map((method) => (
                  <label
                    key={method}
                    className={`payment-option ${bookingData.paymentMethod === method ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={bookingData.paymentMethod === method}
                      onChange={() =>
                        updateBookingData("paymentMethod", method)
                      }
                    />
                    <div className="payment-content">
                      <CreditCard size={20} />
                      <span>{method}</span>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          )}

          {/* STEP 6 - CONFIRMATION */}
          {currentStep === 5 && (
            <section className="confirmation">
              <div className="confirmation-icon">
                <CheckCircle size={64} />
              </div>
              <h2>Booking Confirmed!</h2>
              <p>Your cleaning service has been successfully booked.</p>
              <div className="booking-summary">
                <h3>Booking Summary</h3>
                <div className="summary-item">
                  <span>Service:</span>
                  <strong>{bookingData.service}</strong>
                </div>
                <div className="summary-item">
                  <span>Provider:</span>
                  <strong>
                    {providers.find((p) => p.id === bookingData.provider)?.name}
                  </strong>
                </div>
                <div className="summary-item">
                  <span>Date & Time:</span>
                  <strong>
                    {bookingData.date} at {bookingData.time || "9:00 AM"}
                  </strong>
                </div>
                <div className="summary-item">
                  <span>Address:</span>
                  <strong>{bookingData.address}</strong>
                </div>
              </div>
              <Link to="/cleaningPage" className="home-btn">
                Back to Home
              </Link>
            </section>
          )}

          {/* NAVIGATION BUTTONS */}
          {currentStep < 5 && (
            <div className="actions">
              {currentStep > 0 && (
                <button onClick={handleBack} className="btn-secondary">
                  Back
                </button>
              )}
              <button
                onClick={currentStep === 4 ? handleSubmit : handleNext}
                className="btn-primary"
                disabled={!isStepValid()}
              >
                {currentStep === 4 ? "Confirm Booking" : "Continue"}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export { CleaningBookingFlow };
