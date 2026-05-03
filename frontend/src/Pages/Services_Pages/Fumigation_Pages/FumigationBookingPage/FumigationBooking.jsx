import React, { useState, useEffect } from "react";
import "./FumigationBooking.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { backend_Url } from "../../../../../Config";

// Zod validation schema for fumigation booking
const bookingSchema = z.object({
  serviceType: z.string().min(1, "Please select a service type"),
  propertyType: z.string().min(1, "Please select property type"),
  propertySize: z
    .string()
    .min(1, "Property size is required")
    .regex(/^\d+$/, "Please enter a valid number"),
  numberOfRooms: z
    .string()
    .min(1, "Number of rooms is required")
    .regex(/^\d+$/, "Please enter a valid number"),
  address: z
    .string()
    .min(10, "Please enter your complete address")
    .max(500, "Address is too long"),
  preferredDate: z
    .string()
    .min(1, "Please select a preferred date")
    .refine((date) => new Date(date) >= new Date().setHours(0, 0, 0, 0), {
      message: "Preferred date cannot be in the past",
    }),
  preferredTime: z.string().min(1, "Please select a preferred time"),
  specialInstructions: z.string().optional(),
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name is too long"),
  phoneNumber: z
    .string()
    .regex(
      /^\+?[\d\s()-]{10,}$/,
      "Please enter a valid phone number (minimum 10 digits)",
    ),
  email: z.string().email("Please enter a valid email address"),
  selectedPackage: z.string().optional(),
  packagePrice: z.string().optional(),
});

const FumigationBooking = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get selected package from location state (sent from pricing page)
  const selectedPackageFromPricing = location.state?.selectedPackage || null;

  const SERVICE_TYPES = [
    "Cockroach Control",
    "Termite Treatment",
    "Rodent Control",
    "Bed Bug Treatment",
    "Mosquito Control",
    "Commercial Fumigation",
    "Ant Control",
    "Bee/Wasp Removal",
  ];

  const PROPERTY_TYPES = ["Home", "Apartment", "Office", "Commercial"];

  // Set initial step based on whether package was selected from pricing
  const [currentStep, setCurrentStep] = useState(
    selectedPackageFromPricing ? 2 : 1,
  );

  const timeSlots = [
    "8:00 AM - 10:00 AM",
    "10:00 AM - 12:00 PM",
    "12:00 PM - 2:00 PM",
    "2:00 PM - 4:00 PM",
    "4:00 PM - 6:00 PM",
  ];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceType: selectedPackageFromPricing?.serviceType || "",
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
      selectedPackage: selectedPackageFromPricing?.packageName || "",
      packagePrice: selectedPackageFromPricing?.price || "",
    },
    mode: "onChange",
  });

  const formValues = watch();

  useEffect(() => {
    // If a package was selected from pricing page, auto-fill service type
    if (selectedPackageFromPricing?.serviceType) {
      setValue("serviceType", selectedPackageFromPricing.serviceType);
      setValue("selectedPackage", selectedPackageFromPricing.packageName);
      setValue("packagePrice", selectedPackageFromPricing.price);
    }
  }, [selectedPackageFromPricing, setValue]);

  const update = (field, value) => {
    setValue(field, value, { shouldValidate: true });
  };

  const nextStep = async () => {
    let isValid = false;

    switch (currentStep) {
      case 1:
        isValid = await trigger("serviceType");
        break;
      case 2:
        isValid = await trigger([
          "propertyType",
          "propertySize",
          "numberOfRooms",
          "address",
        ]);
        break;
      case 3:
        isValid = await trigger(["preferredDate", "preferredTime"]);
        break;
      case 4:
        isValid = await trigger(["fullName", "phoneNumber", "email"]);
        break;
      default:
        isValid = true;
    }

    if (isValid && currentStep < (selectedPackageFromPricing ? 4 : 5)) {
      setCurrentStep((s) => s + 1);
    }
  };

  const prevStep = () => currentStep > 1 && setCurrentStep((s) => s - 1);

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        `${backend_Url}/api/fumigationbooking/submit`,
        data,
      );
      console.log("Booking submitted:", data);
      if (res.data.success) {
        alert("✅ Booking submitted successfully!");
        navigate("/client/dashboard");
      }
    } catch (error) {
      console.error("Error:", error);
      alert(error.response?.data?.message || "Booking failed!");
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formValues.serviceType !== "";
      case 2:
        return (
          formValues.propertyType &&
          formValues.propertySize &&
          formValues.numberOfRooms &&
          formValues.address
        );
      case 3:
        return formValues.preferredDate && formValues.preferredTime;
      case 4:
        return (
          formValues.fullName && formValues.phoneNumber && formValues.email
        );
      default:
        return true;
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  // Determine total steps
  const totalSteps = selectedPackageFromPricing ? 4 : 5;

  return (
    <>
      <main className="booking-page">
        <div className="booking-container">
          {/* Page Header */}
          <header className="booking-header">
            <h1>Book Fumigation Service</h1>
            <p>Complete the steps below to schedule your fumigation service</p>
            {selectedPackageFromPricing && (
              <div className="selected-package-badge">
                <CheckCircle size={16} />
                <span>
                  Selected: {selectedPackageFromPricing.packageName} -{" "}
                  {selectedPackageFromPricing.price}
                </span>
              </div>
            )}
          </header>

          {/* Progress Stepper */}
          <nav className="stepper" aria-label="Booking progress">
            {[...Array(totalSteps)].map((_, idx) => {
              const step = idx + 1;
              return (
                <div key={step} className="stepper-item">
                  <div className="stepper-node-wrapper">
                    <div
                      className={`stepper-circle ${currentStep >= step ? "stepper-circle-active" : ""}`}
                      aria-current={currentStep === step ? "step" : undefined}
                    >
                      {currentStep > step ? <CheckCircle size={20} /> : step}
                    </div>
                    <span className="stepper-label">
                      {step === 1 && !selectedPackageFromPricing && "Service"}
                      {step === 1 && selectedPackageFromPricing && "Package"}
                      {step === 2 && "Property"}
                      {step === 3 && "Schedule"}
                      {step === 4 && "Contact"}
                      {step === 5 && "Confirm"}
                    </span>
                  </div>
                  {step < totalSteps && (
                    <div
                      className={`stepper-connector ${currentStep > step ? "stepper-connector-active" : ""}`}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Step Card */}
          <section className="step-card" aria-live="polite">
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Step 1 — Service / Package Info (Only if no package selected) */}
              {currentStep === 1 && !selectedPackageFromPricing && (
                <article className="step-section">
                  <h2>Select Fumigation Service</h2>
                  <ul className="service-grid" role="list">
                    {SERVICE_TYPES.map((service) => (
                      <li key={service}>
                        <button
                          type="button"
                          onClick={() => update("serviceType", service)}
                          className={`option-card ${formValues.serviceType === service ? "option-card-selected" : ""}`}
                          aria-pressed={formValues.serviceType === service}
                        >
                          <Bug
                            size={22}
                            className={
                              formValues.serviceType === service
                                ? "icon-active"
                                : "icon-muted"
                            }
                          />
                          <span>{service}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {errors.serviceType && (
                    <span className="error-message">
                      {errors.serviceType.message}
                    </span>
                  )}
                </article>
              )}

              {/* Step 1 — Package Info Display (When package selected from pricing) */}
              {currentStep === 1 && selectedPackageFromPricing && (
                <article className="step-section">
                  <h2>Selected Package</h2>
                  <div className="selected-package-card">
                    <div className="package-info">
                      <h3>{selectedPackageFromPricing.packageName}</h3>
                      <p>{selectedPackageFromPricing.description}</p>
                      <div className="package-price-large">
                        {selectedPackageFromPricing.price}
                      </div>
                    </div>
                    <div className="package-features">
                      <h4>Package Includes:</h4>
                      <ul>
                        {selectedPackageFromPricing.features?.map(
                          (feature, idx) => (
                            <li key={idx}>
                              <CheckCircle size={16} />
                              <span>{feature}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>
                  <input type="hidden" {...register("serviceType")} />
                </article>
              )}

              {/* Step 2 — Property */}
              {(currentStep === 2 ||
                (selectedPackageFromPricing && currentStep === 1)) && (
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
                            className={`option-card option-card-compact ${formValues.propertyType === type ? "option-card-selected" : ""}`}
                            aria-pressed={formValues.propertyType === type}
                          >
                            <Home
                              size={18}
                              className={
                                formValues.propertyType === type
                                  ? "icon-active"
                                  : "icon-muted"
                              }
                            />
                            <span>{type}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    {errors.propertyType && (
                      <span className="error-message">
                        {errors.propertyType.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>Property Size (sq ft)</legend>
                    <input
                      type="text"
                      {...register("propertySize")}
                      placeholder="e.g., 1500"
                      className={`text-input ${errors.propertySize ? "error" : ""}`}
                    />
                    {errors.propertySize && (
                      <span className="error-message">
                        {errors.propertySize.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>Number of Rooms</legend>
                    <input
                      type="text"
                      {...register("numberOfRooms")}
                      placeholder="e.g., 4"
                      className={`text-input ${errors.numberOfRooms ? "error" : ""}`}
                    />
                    {errors.numberOfRooms && (
                      <span className="error-message">
                        {errors.numberOfRooms.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>
                      <MapPin size={14} aria-hidden="true" /> Address / Location
                    </legend>
                    <textarea
                      {...register("address")}
                      placeholder="Enter your complete address"
                      rows={3}
                      className={`textarea-input ${errors.address ? "error" : ""}`}
                    />
                    {errors.address && (
                      <span className="error-message">
                        {errors.address.message}
                      </span>
                    )}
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
                      {...register("preferredDate")}
                      min={todayStr}
                      className={`text-input ${errors.preferredDate ? "error" : ""}`}
                    />
                    {errors.preferredDate && (
                      <span className="error-message">
                        {errors.preferredDate.message}
                      </span>
                    )}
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
                            className={`option-card option-card-time ${formValues.preferredTime === slot ? "option-card-selected" : ""}`}
                            aria-pressed={formValues.preferredTime === slot}
                          >
                            {slot}
                          </button>
                        </li>
                      ))}
                    </ul>
                    {errors.preferredTime && (
                      <span className="error-message">
                        {errors.preferredTime.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>Special Instructions (Optional)</legend>
                    <textarea
                      {...register("specialInstructions")}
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
                      {...register("fullName")}
                      placeholder="Enter your full name"
                      className={`text-input ${errors.fullName ? "error" : ""}`}
                      autoComplete="name"
                    />
                    {errors.fullName && (
                      <span className="error-message">
                        {errors.fullName.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>
                      <Phone size={14} aria-hidden="true" /> Phone Number
                    </legend>
                    <input
                      type="tel"
                      {...register("phoneNumber")}
                      placeholder="Enter your phone number"
                      className={`text-input ${errors.phoneNumber ? "error" : ""}`}
                      autoComplete="tel"
                    />
                    {errors.phoneNumber && (
                      <span className="error-message">
                        {errors.phoneNumber.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>
                      <Mail size={14} aria-hidden="true" /> Email Address
                    </legend>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="Enter your email address"
                      className={`text-input ${errors.email ? "error" : ""}`}
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span className="error-message">
                        {errors.email.message}
                      </span>
                    )}
                  </fieldset>
                </article>
              )}

              {/* Step 5 — Confirmation (Only when no package selected) */}
              {currentStep === 5 && !selectedPackageFromPricing && (
                <article className="step-section">
                  <h2>Booking Summary</h2>

                  <section className="summary-block summary-block-accent">
                    <h3>Service Details</h3>
                    <dl>
                      <div className="summary-row">
                        <dt>Service Type</dt>
                        <dd>{formValues.serviceType}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Property Type</dt>
                        <dd>{formValues.propertyType}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Property Size</dt>
                        <dd>{formValues.propertySize} sq ft</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Number of Rooms</dt>
                        <dd>{formValues.numberOfRooms}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="summary-block">
                    <h3>Schedule</h3>
                    <dl>
                      <div className="summary-row">
                        <dt>Date</dt>
                        <dd>{formValues.preferredDate}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Time</dt>
                        <dd>{formValues.preferredTime}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="summary-block">
                    <h3>Contact Information</h3>
                    <dl>
                      <div className="summary-row">
                        <dt>Name</dt>
                        <dd>{formValues.fullName}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Phone</dt>
                        <dd>{formValues.phoneNumber}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Email</dt>
                        <dd>{formValues.email}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="summary-block">
                    <h3>Address</h3>
                    <address>{formValues.address}</address>
                  </section>

                  {formValues.specialInstructions && (
                    <section className="summary-block">
                      <h3>Special Instructions</h3>
                      <p>{formValues.specialInstructions}</p>
                    </section>
                  )}
                </article>
              )}

              {/* Navigation Buttons */}
              <footer className="booking-footer">
                <div className="booking-footer-prev">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="btn btn-outline"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                      Previous
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="booking-footer-cancel"
                >
                  Cancel
                </button>

                <div className="booking-footer-next">
                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!isStepValid()}
                      className="btn btn-primary"
                    >
                      Next
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  ) : (
                    <button type="submit" className="btn btn-success">
                      <CheckCircle size={18} aria-hidden="true" />
                      Confirm Booking
                    </button>
                  )}
                </div>
              </footer>
            </form>
          </section>
        </div>
      </main>
    </>
  );
};

export { FumigationBooking };
