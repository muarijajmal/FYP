import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import {
  ArrowLeft,
  CheckCircle,
  Calendar,
  MapPin,
  CreditCard,
  Clock,
  User,
  Star,
  ChevronRight,
  ShieldCheck,
  Zap,
  Loader,
} from "lucide-react";
import "./CleaningBookingFlow.css";
import { backend_Url } from "../../../../Config";

// 1. ELITE VALIDATION SCHEMA
const bookingSchema = z.object({
  service: z.string().min(1, "Please select an institutional service."),
  duration: z.string().min(1, "Temporal duration is required."),
  provider: z.string().min(1, "Please select a verified professional."),
  date: z.string().min(1, "Operational date is required."),
  time: z.string().min(1, "Operational time is required."),
  address: z.string().min(5, "Comprehensive address required."),
  city: z.string().min(2, "City identification required."),
  phone: z.string().min(10, "Valid contact protocol required."),
  paymentMethod: z.enum(["credit_card", "debit_card", "cash_protocol"]),
  specialInstructions: z.string().optional(),
});

const CleaningBookingFlow = () => {
  const [searchParams] = useSearchParams();
  const providerIdFromParams = searchParams.get("provider");
  const [currentStep, setCurrentStep] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  // 2. FORM INITIALIZATION
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: "",
      duration: "",
      provider: providerIdFromParams || "",
      date: "",
      time: "",
      address: "",
      city: "",
      phone: "",
      paymentMethod: "credit_card",
      specialInstructions: "",
    },
    mode: "onChange",
  });

  const watchAll = watch();

  const steps = [
    { id: "protocol", label: "Protocol", fields: ["service"] },
    { id: "temporal", label: "Temporal", fields: ["duration"] },
    { id: "operator", label: "Operator", fields: ["provider"] },
    {
      id: "coordinates",
      label: "Coordinates",
      fields: ["date", "time", "address", "city", "phone"],
    },
    { id: "transaction", label: "Transaction", fields: ["paymentMethod"] },
    { id: "validation", label: "Validation", fields: [] },
  ];

  // Logic to advance steps with field-level validation
  const nextStep = async () => {
    const fieldsToValidate = steps[currentStep].fields;
    const isValid = await trigger(fieldsToValidate);

    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep((s) => s + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  const onSubmit = async (data) => {
    setIsSyncing(true);
    try {
      console.log("Transmitting Booking Dossier:", data);

      const res = await axios.post(
        `${backend_Url}/api/cleaningbooking/create`,
        data,
      );
      setTimeout(() => {
        setIsSyncing(false);
        setCurrentStep(steps.length - 1);
      }, 1500);
    } catch (error) {
      console.error("Dossier Transmission Failed", error);
      setIsSyncing(false);
    }
  };

  // Mock Assets
  const services = [
    "Estate Deep Clean",
    "Culinary Hygiene",
    "Sanitary Suite",
    "Upholstery Sync",
    "Corporate Care",
    "Transition Protocol",
  ];
  const durations = [
    {
      id: "d1",
      label: "Maintenance Tier (2-4h)",
      price: 60,
      desc: "Standard residential upkeep.",
    },
    {
      id: "d2",
      label: "Standard Sync (4-6h)",
      price: 100,
      desc: "Full apartment sanitization.",
    },
    {
      id: "d3",
      label: "Enterprise Tier (8h+)",
      price: 180,
      desc: "Deep structural remediation.",
    },
  ];
  const providers = [
    {
      id: "1",
      name: "Sarah Johnson",
      rating: 4.9,
      price: 35,
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100",
    },
    {
      id: "2",
      name: "Michael Chen",
      rating: 4.8,
      price: 30,
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    },
  ];

  return (
    <main className="elite-booking-system">
      <div className="container">
        {/* Institutional Header */}
        <header className="booking-status-bar">
          <Link to="/cleaningPage" className="exit-btn">
            <ArrowLeft size={16} /> Exit Protocol
          </Link>
          <div className="system-identity">
            <ShieldCheck size={20} className="text-emerald" />
            <span>Secure Booking Module v2.4</span>
          </div>
        </header>

        <section className="booking-interface">
          {/* Step Navigation */}
          <nav className="step-stepper">
            {steps.slice(0, -1).map((step, idx) => (
              <div
                key={step.id}
                className={`step-node ${currentStep === idx ? "active" : ""} ${currentStep > idx ? "complete" : ""}`}
              >
                <div className="node-circle">
                  {currentStep > idx ? <CheckCircle size={18} /> : idx + 1}
                </div>
                <span className="node-label">{step.label}</span>
                {idx < steps.length - 2 && <div className="node-line"></div>}
              </div>
            ))}
          </nav>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="booking-card shadow-2xl"
          >
            {/* STEP 0: PROTOCOL SELECTION */}
            {currentStep === 0 && (
              <div className="step-view">
                <h2>Select Service Protocol</h2>
                <p>Define the nature of the environmental maintenance.</p>
                <div className="options-grid">
                  {services.map((s) => (
                    <label
                      key={s}
                      className={`box-option ${watchAll.service === s ? "selected" : ""}`}
                    >
                      <input type="radio" value={s} {...register("service")} />
                      <div className="inner">
                        <Zap size={20} />
                        <span>{s}</span>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.service && (
                  <span className="alert-err">{errors.service.message}</span>
                )}
              </div>
            )}

            {/* STEP 1: TEMPORAL DURATION */}
            {currentStep === 1 && (
              <div className="step-view">
                <h2>Temporal Duration</h2>
                <p>Allocate the required operational time window.</p>
                <div className="vertical-stack">
                  {durations.map((d) => (
                    <label
                      key={d.id}
                      className={`stack-option ${watchAll.duration === d.id ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        value={d.id}
                        {...register("duration")}
                      />
                      <div className="stack-inner">
                        <div className="meta">
                          <Clock size={18} />
                          <strong>{d.label}</strong>
                          <span>{d.desc}</span>
                        </div>
                        <div className="pricing">${d.price}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: OPERATOR SELECTION */}
            {currentStep === 2 && (
              <div className="step-view">
                <h2>Select Certified Operator</h2>
                <p>Choose a verified specialist for deployment.</p>
                <div className="horizontal-list">
                  {providers.map((p) => (
                    <label
                      key={p.id}
                      className={`provider-box ${watchAll.provider === p.id ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        value={p.id}
                        {...register("provider")}
                      />
                      <div className="p-inner">
                        <img src={p.img} alt={p.name} />
                        <div className="p-details">
                          <h4>{p.name}</h4>
                          <div className="p-rating">
                            <Star size={12} className="fill-emerald" />{" "}
                            {p.rating}
                          </div>
                          <div className="p-price">${p.price}/hr</div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: COORDINATES */}
            {currentStep === 3 && (
              <div className="step-view">
                <h2>Location & Schedule Coordinates</h2>
                <p>Specify the destination and synchronization window.</p>
                <div className="form-matrix">
                  <div className="field-row">
                    <div className="input-wrap">
                      <label>
                        <Calendar size={14} /> Operational Date
                      </label>
                      <input
                        type="date"
                        {...register("date")}
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className="input-wrap">
                      <label>
                        <Clock size={14} /> Operational Time
                      </label>
                      <select {...register("time")}>
                        <option value="">Select Time Window</option>
                        <option value="09:00">09:00 UTC (AM)</option>
                        <option value="13:00">13:00 UTC (PM)</option>
                        <option value="17:00">17:00 UTC (EVE)</option>
                      </select>
                    </div>
                  </div>
                  <div className="input-wrap">
                    <label>
                      <MapPin size={14} /> Street Destination
                    </label>
                    <input
                      type="text"
                      placeholder="Full institutional or residential address"
                      {...register("address")}
                    />
                  </div>
                  <div className="field-row">
                    <div className="input-wrap">
                      <label>City Identification</label>
                      <input
                        type="text"
                        placeholder="Metro City"
                        {...register("city")}
                      />
                    </div>
                    <div className="input-wrap">
                      <label>Contact Protocol</label>
                      <input
                        type="tel"
                        placeholder="+92 XXX XXXXXXX"
                        {...register("phone")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: TRANSACTION */}
            {currentStep === 4 && (
              <div className="step-view">
                <h2>Transaction Protocol</h2>
                <div className="payment-grid">
                  {[
                    {
                      id: "credit_card",
                      label: "Institutional Credit",
                      icon: <CreditCard />,
                    },
                    {
                      id: "cash_protocol",
                      label: "On-Site Settlement",
                      icon: <Zap />,
                    },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`pay-option ${watchAll.paymentMethod === method.id ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        value={method.id}
                        {...register("paymentMethod")}
                      />
                      <div className="pay-inner">
                        {method.icon}
                        <span>{method.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="instruction-box">
                  <label>Special Dossier Notes</label>
                  <textarea
                    placeholder="e.g. Discretion requested, gate code 4082..."
                    {...register("specialInstructions")}
                    rows={4}
                  />
                </div>
              </div>
            )}

            {/* STEP 5: VALIDATION (SUCCESS) */}
            {currentStep === 5 && (
              <div className="step-view center-view">
                <div className="success-icon">
                  <CheckCircle size={60} />
                </div>
                <h1>Protocol Synchronized</h1>
                <p>
                  Your environmental maintenance dossier has been verified and
                  registered.
                </p>
                <div className="dossier-receipt">
                  <div className="receipt-line">
                    <span>Ref ID:</span>{" "}
                    <strong>
                      #B-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                    </strong>
                  </div>
                  <div className="receipt-line">
                    <span>Service:</span> <strong>{watchAll.service}</strong>
                  </div>
                  <div className="receipt-line">
                    <span>Time:</span>{" "}
                    <strong>
                      {watchAll.date} @ {watchAll.time}
                    </strong>
                  </div>
                </div>
                <Link to="/cleaningPage" className="return-home">
                  Back to Central Command
                </Link>
              </div>
            )}

            {/* Action Controller */}
            {currentStep < 5 && (
              <footer className="form-controls">
                {currentStep > 0 && (
                  <button type="button" onClick={prevStep} className="btn-back">
                    Backward
                  </button>
                )}
                <button
                  type="button"
                  onClick={
                    currentStep === 4 ? handleSubmit(onSubmit) : nextStep
                  }
                  className="btn-next"
                  disabled={isSyncing}
                >
                  {isSyncing ? (
                    <Loader size={18} className="spin" />
                  ) : currentStep === 4 ? (
                    "Finalize Booking"
                  ) : (
                    "Proceed Forward"
                  )}
                  {!isSyncing && <ChevronRight size={18} />}
                </button>
              </footer>
            )}
          </form>
        </section>
      </div>
    </main>
  );
};

export { CleaningBookingFlow };
