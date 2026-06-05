import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
  Heart,
  Coffee,
  Baby,
} from "lucide-react";
import "./MaidBookingFlow.css";
import axios from "axios";
import { backend_Url } from "../../../../Config";

// Validation Schema
const maidBookingSchema = z.object({
  serviceType: z.string().min(1, "Please select a service type."),
  tenure: z.string().min(1, "Please select a package."),
  maidId: z.string().min(1, "Please select a maid."),
  colony: z.string().min(1, "Please select your area."),
  houseNumber: z.string().min(1, "House number is required."),
  nearbyIdentifier: z.string().min(1, "Landmark is required."),
  startDate: z.string().min(1, "Start date is required."),
  preferredTime: z.string().min(1, "Please select a time."),
  phone: z
    .string()
    .min(11, "Phone number must be 11 digits.")
    .max(11, "Phone number must be 11 digits."),
  paymentMethod: z.enum(["jazzcash", "easypaisa", "cash_protocol"]),
  specialInstructions: z.string().optional(),
});

const MaidBookingFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(maidBookingSchema),
    defaultValues: {
      serviceType: "",
      tenure: "",
      maidId: "",
      colony: "",
      houseNumber: "",
      nearbyIdentifier: "",
      startDate: "",
      preferredTime: "",
      phone: "",
      paymentMethod: "jazzcash",
      specialInstructions: "",
    },
    mode: "onChange",
  });

  const watchAll = watch();

  const steps = [
    { id: "role", label: "Service", fields: ["serviceType"] },
    { id: "tenure", label: "Package", fields: ["tenure"] },
    { id: "operator", label: "Maid", fields: ["maidId"] },
    {
      id: "logistics",
      label: "Location",
      fields: [
        "colony",
        "houseNumber",
        "nearbyIdentifier",
        "startDate",
        "preferredTime",
        "phone",
      ],
    },
    { id: "transaction", label: "Payment", fields: ["paymentMethod"] },
    { id: "complete", label: "Done", fields: [] },
  ];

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

    const res = await axios.post(`${backend_Url}/api/maidbooking/create`, data);
    console.log(res);

    setTimeout(() => {
      setIsSyncing(false);
      setCurrentStep(steps.length - 1);
    }, 1500);
  };

  // Service Types
  const roles = [
    {
      id: "general",
      label: "General Housekeeping",
      icon: <CheckCircle size={20} />,
    },
    { id: "cooking", label: "Cooking & Kitchen", icon: <Coffee size={20} /> },
    { id: "nanny", label: "Child Care", icon: <Baby size={20} /> },
    { id: "expert", label: "Deep Cleaning", icon: <Zap size={20} /> },
    { id: "elder", label: "Elderly Care", icon: <Heart size={20} /> },
  ];

  // Packages
  const packages = [
    {
      id: "daily",
      label: "Daily (4 hours)",
      price: 1500,
      desc: "One day service.",
    },
    {
      id: "weekly",
      label: "Weekly (6 days)",
      price: 8500,
      desc: "Full week service.",
    },
    {
      id: "monthly",
      label: "Monthly (30 days)",
      price: 32000,
      desc: "Complete month service.",
    },
  ];

  // Maids List
  const maids = [
    {
      id: 1,
      name: "Sara Ali",
      exp: "5 Years",
      rating: 4.9,
      reviews: 324,
      price: "250/hr",
      loc: "Downtown",
      img: "/imges/avatar.avif",
    },
    {
      id: 2,
      name: "Noor Fatima",
      exp: "7 Years",
      rating: 4.8,
      reviews: 298,
      price: "300/hr",
      loc: "Midtown",
      img: "/imges/avatar1.avif",
    },
    {
      id: 3,
      name: "Saima Khan",
      exp: "4 Years",
      rating: 4.9,
      reviews: 412,
      price: "250/hr",
      loc: "Uptown",
      img: "/imges/avatar2.avif",
    },
    {
      id: 4,
      name: "Hayat Ali",
      exp: "6 Years",
      rating: 4.7,
      reviews: 256,
      price: "300/hr",
      loc: "Westside",
      img: "/imges/maid.avif",
    },
  ];

  const currentPackageObj = packages.find((p) => p.id === watchAll.tenure);
  const currentPrice = currentPackageObj ? currentPackageObj.price : 0;

  return (
    <main className="elite-booking-system maid-flow">
      <div className="container">
        <header className="booking-status-bar">
          <Link to="/services/services" className="exit-btn">
            <ArrowLeft size={16} /> Back to Services
          </Link>
          <div className="system-identity">
            <ShieldCheck size={20} className="text-emerald" />
            <span>Hire a Maid</span>
          </div>
        </header>

        <section className="booking-interface">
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

          {currentStep > 0 && currentStep < 5 && (
            <div className="selection-summary-banner">
              <div className="s-info">
                <span className="s-label">Service:</span>
                <span className="s-title">
                  {roles.find((r) => r.id === watchAll.serviceType)?.label ||
                    "Not Selected"}
                </span>
              </div>
              <div className="s-price">
                <span className="s-label">Total Price:</span>
                <span className="s-amt">Rs. {currentPrice}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="booking-card">
            {currentStep === 0 && (
              <RoleSelectionStep
                register={register}
                watch={watch}
                roles={roles}
                errors={errors}
              />
            )}
            {currentStep === 1 && (
              <TenurePackageStep
                register={register}
                watch={watch}
                packages={packages}
              />
            )}
            {currentStep === 2 && (
              <MaidOperatorStep
                register={register}
                watch={watch}
                maids={maids}
              />
            )}
            {currentStep === 3 && (
              <LocationLogisticsStep register={register} errors={errors} />
            )}
            {currentStep === 4 && (
              <TransactionProtocolStep register={register} watch={watch} />
            )}
            {currentStep === 5 && (
              <FinalValidationReceipt
                watchAll={watchAll}
                currentPrice={currentPrice}
              />
            )}

            {currentStep < 5 && (
              <footer className="form-controls">
                {currentStep > 0 && (
                  <button type="button" onClick={prevStep} className="btn-back">
                    Go Back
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
                    "Confirm Booking"
                  ) : (
                    "Continue"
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

export { MaidBookingFlow };

// ============ SUB-COMPONENTS ============

const RoleSelectionStep = ({ register, watch, roles, errors }) => (
  <div className="step-view">
    <h2>Select Service Type</h2>
    <p>What kind of help do you need?</p>
    <div className="options-grid">
      {roles.map((r) => (
        <label
          key={r.id}
          className={`box-option ${watch("serviceType") === r.id ? "selected" : ""}`}
        >
          <input type="radio" value={r.id} {...register("serviceType")} />
          <div className="inner">
            {r.icon}
            <span>{r.label}</span>
          </div>
        </label>
      ))}
    </div>
    {errors.serviceType && (
      <span className="alert-err">{errors.serviceType.message}</span>
    )}
  </div>
);

const TenurePackageStep = ({ register, watch, packages }) => (
  <div className="step-view">
    <h2>Select Package</h2>
    <p>Choose how long you need the service.</p>
    <div className="vertical-stack">
      {packages.map((p) => (
        <label
          key={p.id}
          className={`stack-option ${watch("tenure") === p.id ? "selected" : ""}`}
        >
          <input type="radio" value={p.id} {...register("tenure")} />
          <div className="stack-inner">
            <div className="meta">
              <Calendar size={18} />
              <strong>{p.label}</strong>
              <span>{p.desc}</span>
            </div>
            <div className="pricing">Rs. {p.price}</div>
          </div>
        </label>
      ))}
    </div>
  </div>
);

const MaidOperatorStep = ({ register, watch, maids }) => (
  <div className="step-view">
    <h2>Select a Maid</h2>
    <p>Choose from our verified and trusted professionals.</p>
    <div className="horizontal-list">
      {maids.map((m) => (
        <label
          key={m.id}
          className={`provider-box ${watch("maidId") === m.id ? "selected" : ""}`}
        >
          <input type="radio" value={m.id} {...register("maidId")} />
          <div className="p-inner">
            <img src={m.img} alt={m.name} />
            <div className="p-details">
              <h4>{m.name}</h4>
              <div className="p-rating">
                <Star size={12} className="fill-emerald" /> {m.rating}
              </div>
              <div className="p-badge">{m.experience} experience</div>
            </div>
          </div>
        </label>
      ))}
    </div>
  </div>
);

const LocationLogisticsStep = ({ register, errors }) => {
  const colonies = [
    "Four Season",
    "Jahangir Kalan",
    "Dasoha",
    "Allied Housing",
    "Sehgal City",
    "Canal View",
    "Bypass",
  ];

  return (
    <div className="step-view">
      <h2>Location & Schedule</h2>
      <p>Tell us where and when you need the maid.</p>
      <div className="form-matrix">
        <div className="field-row">
          <div className="input-wrap">
            <label>
              <Calendar size={14} /> Start Date
            </label>
            <input
              type="date"
              {...register("startDate")}
              min={new Date().toISOString().split("T")[0]}
            />
            {errors.startDate && (
              <span className="alert-err">{errors.startDate.message}</span>
            )}
          </div>
          <div className="input-wrap">
            <label>
              <Clock size={14} /> Preferred Time
            </label>
            <select {...register("preferredTime")}>
              <option value="">Select Time</option>
              <option value="morning">Morning (8am - 12pm)</option>
              <option value="afternoon">Afternoon (12pm - 4pm)</option>
              <option value="evening">Evening (4pm - 8pm)</option>
              <option value="full-day">Full Day</option>
            </select>
            {errors.preferredTime && (
              <span className="alert-err">{errors.preferredTime.message}</span>
            )}
          </div>
        </div>

        <div className="field-row">
          <div className="input-wrap">
            <label>
              <MapPin size={14} /> Select Area
            </label>
            <select {...register("colony")}>
              <option value="">Select Colony / Area</option>
              {colonies.map((c) => (
                <option key={c} value={c}>
                  Samamdari Road, {c}
                </option>
              ))}
            </select>
            {errors.colony && (
              <span className="alert-err">{errors.colony.message}</span>
            )}
          </div>
          <div className="input-wrap">
            <label>House / Flat Number</label>
            <input
              type="text"
              placeholder="e.g. House #15B, Street 3"
              {...register("houseNumber")}
            />
            {errors.houseNumber && (
              <span className="alert-err">{errors.houseNumber.message}</span>
            )}
          </div>
        </div>

        <div className="input-wrap">
          <label>Nearby Landmark</label>
          <input
            type="text"
            placeholder="e.g. Near Mosque, Community Center"
            {...register("nearbyIdentifier")}
          />
          {errors.nearbyIdentifier && (
            <span className="alert-err">{errors.nearbyIdentifier.message}</span>
          )}
        </div>

        <div className="input-wrap">
          <label>Phone Number</label>
          <input type="tel" placeholder="03XX XXXXXXX" {...register("phone")} />
          {errors.phone && (
            <span className="alert-err">{errors.phone.message}</span>
          )}
        </div>
      </div>
    </div>
  );
};

const TransactionProtocolStep = ({ register, watch }) => (
  <div className="step-view">
    <h2>Payment Method</h2>
    <p>Choose how you want to pay.</p>
    <div className="payment-grid">
      {[
        { id: "jazzcash", label: "JazzCash", icon: <CreditCard /> },
        { id: "easypaisa", label: "EasyPaisa", icon: <Zap /> },
        {
          id: "cash_protocol",
          label: "Cash on Service",
          icon: <CheckCircle />,
        },
      ].map((method) => (
        <label
          key={method.id}
          className={`pay-option ${watch("paymentMethod") === method.id ? "selected" : ""}`}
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
      <label>Special Instructions (Optional)</label>
      <textarea
        placeholder="e.g., Any allergies in family, special requests, etc."
        {...register("specialInstructions")}
        rows={4}
      />
    </div>
  </div>
);

const FinalValidationReceipt = ({ watchAll, currentPrice }) => (
  <div className="step-view center-view">
    <div className="success-icon">
      <CheckCircle size={60} />
    </div>
    <h1>Booking Confirmed!</h1>
    <p>Your maid service has been booked successfully.</p>
    <div className="dossier-receipt">
      <div className="receipt-line">
        <span>Booking ID:</span>
        <strong>
          #MH-{Math.random().toString(36).substr(2, 9).toUpperCase()}
        </strong>
      </div>
      <div className="receipt-line">
        <span>Service:</span> <strong>{watchAll.serviceType}</strong>
      </div>
      <div className="receipt-line">
        <span>Location:</span>
        <strong>
          {watchAll.houseNumber}, {watchAll.colony}
        </strong>
      </div>
      <div className="receipt-line">
        <span>Total Price:</span> <strong>Rs. {currentPrice}</strong>
      </div>
      <div className="receipt-line">
        <span>Start Date:</span> <strong>{watchAll.startDate}</strong>
      </div>
    </div>
    <Link to="/services/services" className="return-home">
      Back to Services
    </Link>
  </div>
);
