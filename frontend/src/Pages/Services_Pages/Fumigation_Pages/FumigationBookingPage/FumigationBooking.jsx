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
        navigate("/dashboard/client");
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
    <main className="booking-page">
      <div className="booking-container">
        {/* Page Header */}
        <header className="booking-header animate-up">
          <h1>
            Book <span className="text-emerald">Fumigation</span> Service
          </h1>
          <p>Strategic deployment scheduling for molecular pest eradication.</p>
          {selectedPackageFromPricing && (
            <div className="selected-package-badge shadow-sm">
              <CheckCircle size={16} />
              <span>
                Protocol: {selectedPackageFromPricing.packageName} •{" "}
                {selectedPackageFromPricing.price}
              </span>
            </div>
          )}
        </header>

        {/* Progress Stepper */}
        <nav
          className="stepper animate-up delay-1"
          aria-label="Booking progress"
        >
          {[...Array(totalSteps)].map((_, idx) => {
            const step = idx + 1;
            return (
              <div key={step} className="stepper-item">
                <div className="stepper-node-wrapper">
                  <div
                    className={`stepper-circle ${currentStep >= step ? "stepper-circle-active" : ""} ${currentStep > step ? "completed" : ""}`}
                    aria-current={currentStep === step ? "step" : undefined}
                  >
                    {currentStep > step ? <CheckCircle size={22} /> : step}
                  </div>
                  <span
                    className={`stepper-label ${currentStep >= step ? "active" : ""}`}
                  >
                    {step === 1 && "Service"}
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
        <section className="step-card animate-up delay-2" aria-live="polite">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1 — Service / Package Info */}
            {currentStep === 1 && (
              <article className="step-section">
                <div className="section-header">
                  <h2>
                    Select <span className="text-emerald">Service</span> Type
                  </h2>
                  <p>
                    Choose the specific pest protocol required for your
                    environment.
                  </p>
                </div>
                <ul className="service-grid" role="list">
                  {SERVICE_TYPES.map((service) => (
                    <li key={service}>
                      <button
                        type="button"
                        onClick={() => update("serviceType", service)}
                        className={`option-card ${formValues.serviceType === service ? "option-card-selected" : ""}`}
                        aria-pressed={formValues.serviceType === service}
                      >
                        <div className="icon-container">
                          <Bug
                            size={24}
                            className={
                              formValues.serviceType === service
                                ? "icon-active"
                                : "icon-muted"
                            }
                          />
                        </div>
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

            {/* Step 2 — Property */}
            {currentStep === 2 && (
              <article className="step-section">
                <div className="section-header">
                  <h2>
                    Property <span className="text-emerald">Environment</span>
                  </h2>
                  <p>
                    Provide details about the physical space requiring
                    treatment.
                  </p>
                </div>

                <div className="form-grid">
                  <fieldset className="field-group full-width">
                    <legend>Property Classification</legend>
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
                    <legend>Property Area (sq ft)</legend>
                    <div className="input-with-icon">
                      <MapPin size={18} className="input-icon" />
                      <input
                        type="text"
                        {...register("propertySize")}
                        placeholder="e.g., 1500"
                        className={`text-input ${errors.propertySize ? "error" : ""}`}
                      />
                    </div>
                    {errors.propertySize && (
                      <span className="error-message">
                        {errors.propertySize.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>Volume (Rooms)</legend>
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

                  <fieldset className="field-group full-width">
                    <legend>Precise Location / Address</legend>
                    <textarea
                      {...register("address")}
                      placeholder="Military grade precision required. Enter your complete address."
                      rows={3}
                      className={`textarea-input ${errors.address ? "error" : ""}`}
                    />
                    {errors.address && (
                      <span className="error-message">
                        {errors.address.message}
                      </span>
                    )}
                  </fieldset>
                </div>
              </article>
            )}

            {/* Step 3 — Schedule */}
            {currentStep === 3 && (
              <article className="step-section">
                <div className="section-header">
                  <h2>
                    Deployment <span className="text-emerald">Schedule</span>
                  </h2>
                  <p>
                    Select your preferred operational window for the treatment
                    protocol.
                  </p>
                </div>

                <div className="form-grid">
                  <fieldset className="field-group full-width">
                    <legend>Preferred Operation Date</legend>
                    <div className="input-with-icon">
                      <Calendar size={18} className="input-icon" />
                      <input
                        type="date"
                        {...register("preferredDate")}
                        min={todayStr}
                        className={`text-input date-input ${errors.preferredDate ? "error" : ""}`}
                      />
                    </div>
                    {errors.preferredDate && (
                      <span className="error-message">
                        {errors.preferredDate.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group full-width">
                    <legend>Operational Window</legend>
                    <ul className="time-grid" role="list">
                      {timeSlots.map((slot) => (
                        <li key={slot}>
                          <button
                            type="button"
                            onClick={() => update("preferredTime", slot)}
                            className={`option-card option-card-time ${formValues.preferredTime === slot ? "option-card-selected" : ""}`}
                            aria-pressed={formValues.preferredTime === slot}
                          >
                            <Clock size={14} />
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

                  <fieldset className="field-group full-width">
                    <legend>Protocol Nuances (Special Instructions)</legend>
                    <textarea
                      {...register("specialInstructions")}
                      placeholder="Specify any localized hazards, pet presence, or sensitive technical equipment."
                      rows={4}
                      className="textarea-input"
                    />
                  </fieldset>
                </div>
              </article>
            )}

            {/* Step 4 — Contact */}
            {currentStep === 4 && (
              <article className="step-section">
                <div className="section-header">
                  <h2>
                    Personnel <span className="text-emerald">Credentials</span>
                  </h2>
                  <p>Contact information for the site authorized personnel.</p>
                </div>

                <div className="form-grid">
                  <fieldset className="field-group">
                    <legend>Authorized Person Name</legend>
                    <div className="input-with-icon">
                      <User size={18} className="input-icon" />
                      <input
                        type="text"
                        {...register("fullName")}
                        placeholder="Operational Lead Name"
                        className={`text-input ${errors.fullName ? "error" : ""}`}
                        autoComplete="name"
                      />
                    </div>
                    {errors.fullName && (
                      <span className="error-message">
                        {errors.fullName.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group">
                    <legend>Communication Line</legend>
                    <div className="input-with-icon">
                      <Phone size={18} className="input-icon" />
                      <input
                        type="tel"
                        {...register("phoneNumber")}
                        placeholder="+92 XXX XXXXXXX"
                        className={`text-input ${errors.phoneNumber ? "error" : ""}`}
                        autoComplete="tel"
                      />
                    </div>
                    {errors.phoneNumber && (
                      <span className="error-message">
                        {errors.phoneNumber.message}
                      </span>
                    )}
                  </fieldset>

                  <fieldset className="field-group full-width">
                    <legend>Encrypted Dispatch Email</legend>
                    <div className="input-with-icon">
                      <Mail size={18} className="input-icon" />
                      <input
                        type="email"
                        {...register("email")}
                        placeholder="dispatch@elitehome.com"
                        className={`text-input ${errors.email ? "error" : ""}`}
                        autoComplete="email"
                      />
                    </div>
                    {errors.email && (
                      <span className="error-message">
                        {errors.email.message}
                      </span>
                    )}
                  </fieldset>
                </div>
              </article>
            )}

            {/* Step 5 — Confirmation */}
            {currentStep === 5 && (
              <article className="step-section">
                <div className="section-header">
                  <h2>
                    Mission <span className="text-emerald">Finalization</span>
                  </h2>
                  <p>
                    Review the calculated deployment metrics before
                    confirmation.
                  </p>
                </div>

                <div className="summary-grid">
                  <section className="summary-block">
                    <div className="block-header">
                      <Bug size={18} />
                      <h3>Protocol Profile</h3>
                    </div>
                    <dl>
                      <div className="summary-row">
                        <dt>Target Agent</dt>
                        <dd>{formValues.serviceType}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Environment</dt>
                        <dd>{formValues.propertyType}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Magnitude</dt>
                        <dd>
                          {formValues.propertySize} sq ft •{" "}
                          {formValues.numberOfRooms} Rooms
                        </dd>
                      </div>
                    </dl>
                  </section>

                  <section className="summary-block">
                    <div className="block-header">
                      <Calendar size={18} />
                      <h3>Operational Timeline</h3>
                    </div>
                    <dl>
                      <div className="summary-row">
                        <dt>Target Date</dt>
                        <dd>{formValues.preferredDate}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Schedule</dt>
                        <dd>{formValues.preferredTime}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="summary-block full-width">
                    <div className="block-header">
                      <User size={18} />
                      <h3>Personnel & Logistics</h3>
                    </div>
                    <dl className="horizontal-dl">
                      <div className="summary-row">
                        <dt>Contact</dt>
                        <dd>
                          {formValues.fullName} • {formValues.phoneNumber}
                        </dd>
                      </div>
                      <div className="summary-row">
                        <dt>Location</dt>
                        <dd>{formValues.address}</dd>
                      </div>
                    </dl>
                  </section>

                  {formValues.specialInstructions && (
                    <section className="summary-block full-width instructions-summary">
                      <h3>Tactical Notes</h3>
                      <p>{formValues.specialInstructions}</p>
                    </section>
                  )}
                </div>
              </article>
            )}

            {/* Navigation Buttons */}
            <footer className="booking-footer">
              <div className="footer-left">
                {currentStep > 1 && (
                  <button type="button" onClick={prevStep} className="btn-back">
                    <ChevronLeft size={20} />
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => navigate("/services/fumigationPage")}
                  className="btn-cancel"
                >
                  Abort
                </button>
              </div>

              <div className="footer-right">
                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    className="btn-next"
                  >
                    Process Next
                    <ChevronRight size={20} />
                  </button>
                ) : (
                  <button type="submit" className="btn-submit">
                    Launch Protocol
                    <CheckCircle size={20} />
                  </button>
                )}
              </div>
            </footer>
          </form>
        </section>
      </div>
    </main>
  );
};

export { FumigationBooking };
