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

// 1. ELITE VALIDATION SCHEMA
const maidBookingSchema = z.object({
  serviceType: z.string().min(1, "Please select a service role."),
  tenure: z.string().min(1, "Tenure package is required."),
  maidId: z.string().min(1, "Please select an available professional."),
  colony: z.string().min(1, "Colony identification is mandatory."),
  houseNumber: z.string().min(1, "House number required."),
  nearbyIdentifier: z.string().min(1, "Landmark identification required."),
  startDate: z.string().min(1, "Start date is required."),
  preferredTime: z.string().min(1, "Preferred visit window required."),
  phone: z
    .string()
    .min(11, "Valid contact protocol required.")
    .max(11, "Valid contact protocol required."),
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
    { id: "role", label: "Role", fields: ["serviceType"] },
    { id: "tenure", label: "Tenure", fields: ["tenure"] },
    { id: "operator", label: "Professional", fields: ["maidId"] },
    {
      id: "logistics",
      label: "Coordinates",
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
    { id: "complete", label: "Verification", fields: [] },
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
    setTimeout(() => {
      setIsSyncing(false);
      setCurrentStep(steps.length - 1);
    }, 1500);

    const res = await axios.post(`${backend_Url}/api/maidbooking/create`, data);
    console.log(res);
    
  };

  // Mock Assets
  const roles = [
    {
      id: "general",
      label: "Full Maintenance",
      icon: <CheckCircle size={20} />,
    },
    {
      id: "cooking",
      label: "Culinary Professional",
      icon: <Coffee size={20} />,
    },
    { id: "nanny", label: "Baby Monitoring", icon: <Baby size={20} /> },
    { id: "expert", label: "Deep-Sanitization", icon: <Zap size={20} /> },
    { id: "elder", label: "Elderly Care", icon: <Heart size={20} /> },
  ];

  const packages = [
    {
      id: "daily",
      label: "Standard Daily (4h)",
      price: 1500,
      desc: "Single day operational slot.",
    },
    {
      id: "weekly",
      label: "Weekly Protocol (6 Days)",
      price: 8500,
      desc: "Sustained weekly maintenance.",
    },
    {
      id: "monthly",
      label: "Elite Monthly (Elite)",
      price: 32000,
      desc: "Institutional 30-day engagement.",
    },
  ];

  const maids = [
    {
      id: "m1",
      name: "Fatima Bi",
      rating: 4.8,
      experience: "8y",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    },
    {
      id: "m2",
      name: "Zainab Khan",
      rating: 4.9,
      experience: "5y",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
    },
    {
      id: "m3",
      name: "Razia Sultana",
      rating: 4.7,
      experience: "12y",
      img: "https://images.unsplash.com/photo-1554151228-14d9def656ec?w=100",
    },
  ];

  const currentPackageObj = packages.find((p) => p.id === watchAll.tenure);
  const currentPrice = currentPackageObj ? currentPackageObj.price : 0;

  return (
    <main className="elite-booking-system maid-flow">
      <div className="container">
        <header className="booking-status-bar">
          <Link to="/services/services" className="exit-btn">
            <ArrowLeft size={16} /> Exit Module
          </Link>
          <div className="system-identity">
            <ShieldCheck size={20} className="text-emerald" />
            <span>Maid Deployment Module v1.2</span>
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
                <span className="s-label">Role:</span>
                <span className="s-title">
                  {roles.find((r) => r.id === watchAll.serviceType)?.label ||
                    "Not Selected"}
                </span>
              </div>
              <div className="s-price">
                <span className="s-label">Est. Fee:</span>
                <span className="s-amt">Rs. {currentPrice}</span>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="booking-card shadow-2xl"
          >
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
                    "Finalize Hire"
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

export { MaidBookingFlow };

// SUB-COMPONENTS
const RoleSelectionStep = ({ register, watch, roles, errors }) => (
  <div className="step-view">
    <h2>Select Service Role</h2>
    <p>Define the primary responsibilities for the professional.</p>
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
    <h2>Operational Tenure</h2>
    <p>Select the duration package for the engagement.</p>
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
    <h2>Verified Professional Selection</h2>
    <p>Choose an available operator based on history and rating.</p>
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
              <div className="p-badge">{m.experience} Exp.</div>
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
    "Allied Housing",
    "Sahgal City",
    "Cannel View",
    "Jahangir Kalan",
    "Dasoha",
  ];
  return (
    <div className="step-view">
      <h2>Location & Logistics Coordinates</h2>
      <p>Specify the deployment destination and start window.</p>
      <div className="form-matrix">
        <div className="field-row">
          <div className="input-wrap">
            <label>
              <Calendar size={14} /> Commencement Date
            </label>
            <input
              type="date"
              {...register("startDate")}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>
          <div className="input-wrap">
            <label>
              <Clock size={14} /> Daily Window
            </label>
            <select {...register("preferredTime")}>
              <option value="">Select Time Window</option>
              <option value="morning">Morning (8am - 12pm)</option>
              <option value="afternoon">Afternoon (12pm - 4pm)</option>
              <option value="evening">Evening (4pm - 8pm)</option>
              <option value="full-day">Full Day Protocol</option>
            </select>
          </div>
        </div>

        <div className="field-row">
          <div className="input-wrap">
            <label>
              <MapPin size={14} /> Select Colony
            </label>
            <select {...register("colony")}>
              <option value="">Select Housing Society</option>
              {colonies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.colony && (
              <span className="alert-err">{errors.colony.message}</span>
            )}
          </div>
          <div className="input-wrap">
            <label>House / Flat Identity</label>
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
          <label>Nearby Identifier (Landmark)</label>
          <input
            type="text"
            placeholder="e.g. Near Community Center, Gate 2"
            {...register("nearbyIdentifier")}
          />
          {errors.nearbyIdentifier && (
            <span className="alert-err">{errors.nearbyIdentifier.message}</span>
          )}
        </div>

        <div className="input-wrap">
          <label>Direct Contact Protocol</label>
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
    <h2>Transaction Protocol</h2>
    <p>Select your local settlement method.</p>
    <div className="payment-grid">
      {[
        { id: "jazzcash", label: "JazzCash", icon: <CreditCard /> },
        { id: "easypaisa", label: "EasyPaisa", icon: <Zap /> },
        { id: "cash_protocol", label: "On-Site Cash", icon: <CheckCircle /> },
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
      <label>Specific Dossier Notes (Optional)</label>
      <textarea
        placeholder="e.g. Specific allergies mentioned, key placement details..."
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
    <h1>Engagement Registered</h1>
    <p>Your institutional maid service dossier has been verified.</p>
    <div className="dossier-receipt">
      <div className="receipt-line">
        <span>Dossier ID:</span>{" "}
        <strong>
          #MH-{Math.random().toString(36).substr(2, 9).toUpperCase()}
        </strong>
      </div>
      <div className="receipt-line">
        <span>Service:</span> <strong>{watchAll.serviceType}</strong>
      </div>
      <div className="receipt-line">
        <span>Location:</span>{" "}
        <strong>
          {watchAll.houseNumber}, {watchAll.colony}
        </strong>
      </div>
      <div className="receipt-line">
        <span>Package:</span> <strong>Rs. {currentPrice}</strong>
      </div>
      <div className="receipt-line">
        <span>Commences:</span> <strong>{watchAll.startDate}</strong>
      </div>
    </div>
    <Link to="/services/services" className="return-home">
      Return to Central Services
    </Link>
  </div>
);
