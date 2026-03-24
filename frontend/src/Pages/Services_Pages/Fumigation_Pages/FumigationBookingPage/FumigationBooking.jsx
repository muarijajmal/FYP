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

  const serviceTypes = [
    "Cockroach Control",
    "Termite Treatment",
    "Rodent Control",
    "Bed Bug Treatment",
    "Mosquito Control",
    "Commercial Fumigation",
  ];

  const propertyTypes = ["Home", "Apartment", "Office", "Commercial"];
  const timeSlots = [
    "8:00 AM - 10:00 AM",
    "10:00 AM - 12:00 PM",
    "12:00 PM - 2:00 PM",
    "2:00 PM - 4:00 PM",
    "4:00 PM - 6:00 PM",
  ];

  const handleInputChange = () => {
    setBookingData({ ...bookingData, [field]: value });
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Handle booking submission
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

  return (
    <>
      <header className="booking-header">
        <div className="booking-container">
          <div className="header-content">
            <h1 className="header-title">Book Fumigation Service</h1>

            <p className="header-subtitle">
              Complete the steps below to schedule your fumigation service
            </p>
          </div>
        </div>
      </header>

      <main className="booking-section">
        {/* Progress */}
        <section className="progress-wrapper">
          <div className="progress">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="progress-step">
                <div className="progress-circle-wrapper">
                  <div
                    className={`progress-circle ${currentStep >= step ? "active" : ""}`}
                  >
                    {currentStep > step ? <CheckCircle /> : step}
                  </div>

                  <span className="progress-label">
                    {step === 1 && "Service"}
                    {step === 2 && "Property"}
                    {step === 3 && "Schedule"}
                    {step === 4 && "Contact"}
                    {step === 5 && "Confirm"}
                  </span>
                </div>

                {step < 5 && (
                  <div
                    className={`progress-line ${currentStep > step ? "active" : ""}`}
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Content */}
        <section className="form-card">
          {/* Step 1 */}
          {currentStep === 1 && (
            <section>
              <h2>Select Fumigation Service</h2>
              <div className="grid-2">
                {serviceTypes.map((service) => (
                  <button
                    key={service}
                    onClick={() => handleInputChange("serviceType", service)}
                    className={`select-card ${
                      bookingData.serviceType === service ? "selected" : ""
                    }`}
                  >
                    <Bug className="icon" />
                    <span>{service}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <section>
              <h2>Property Information</h2>

              <div className="form-group">
                <label>Property Type</label>
                <div className="grid-4">
                  {propertyTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleInputChange("propertyType", type)}
                      className={`select-card small ${
                        bookingData.propertyType === type ? "selected" : ""
                      }`}
                    >
                      <Home className="icon" />
                      <span>{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Property Size</label>
                <input
                  type="text"
                  value={bookingData.propertySize}
                  onChange={(e) =>
                    handleInputChange("propertySize", e.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label>Rooms</label>
                <input
                  type="number"
                  value={bookingData.numberOfRooms}
                  onChange={(e) =>
                    handleInputChange("numberOfRooms", e.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label>
                  <MapPin /> Address
                </label>
                <textarea
                  value={bookingData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                />
              </div>
            </section>
          )}

          {/* Step 3 */}
          {currentStep === 3 && (
            <section>
              <h2>Schedule Service</h2>

              <div className="form-group">
                <label>
                  <Calendar /> Date
                </label>
                <input
                  type="date"
                  value={bookingData.preferredDate}
                  onChange={(e) =>
                    handleInputChange("preferredDate", e.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label>
                  <Clock /> Time
                </label>
                <div className="grid-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => handleInputChange("preferredTime", slot)}
                      className={`select-card small ${
                        bookingData.preferredTime === slot ? "selected" : ""
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                value={bookingData.specialInstructions}
                onChange={(e) =>
                  handleInputChange("specialInstructions", e.target.value)
                }
              />
            </section>
          )}

          {/* Step 4 */}
          {currentStep === 4 && (
            <section>
              <h2>Contact Details</h2>

              <input
                type="text"
                placeholder="Name"
                value={bookingData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
              />

              <input
                type="tel"
                placeholder="Phone"
                value={bookingData.phoneNumber}
                onChange={(e) =>
                  handleInputChange("phoneNumber", e.target.value)
                }
              />

              <input
                type="email"
                placeholder="Email"
                value={bookingData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </section>
          )}

          {/* Step 5 */}
          {currentStep === 5 && (
            <section>
              <h2>Booking Summary</h2>
              <pre>{JSON.stringify(bookingData, null, 2)}</pre>
            </section>
          )}
        </section>

        {/* Navigation */}
        <footer className="nav-buttons">
          {currentStep > 1 && (
            <button onClick={prevStep} className="btn secondary">
              <ChevronLeft /> Previous
            </button>
          )}

          <Link to="/fumigation" className="cancel-link">
            Cancel
          </Link>

          {currentStep < 5 ? (
            <button
              onClick={nextStep}
              disabled={!isStepValid()}
              className="btn primary"
            >
              Next <ChevronRight />
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn success">
              <CheckCircle /> Confirm
            </button>
          )}
        </footer>
      </main>
    </>
  );
};

export { FumigationBooking };
