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
  Home,
  UtensilsCrossed,
  Bath,
  Sofa,
  Briefcase,
  Truck,
  Layers,
  Trash2,
  Brush,
  Wind,
  Bed,
} from "lucide-react";
import "./CleaningBookingFlow.css";
import { backend_Url } from "../../../../Config";

// 1. ELITE VALIDATION SCHEMA
const bookingSchema = z.object({
  service: z.string().min(1, "Please select a service protocol."),
  duration: z.string().min(1, "Duration allocation is required."),
  provider: z.string().min(1, "Professional operator selection required."),
  colony: z.string().min(1, "Colony identification is mandatory."),
  houseNumber: z.string().min(1, "House number required."),
  nearbyIdentifier: z.string().min(1, "Nearby identifier (Landmark) required."),
  date: z.string().min(1, "Date is required."),
  time: z.string().min(1, "Time window required."),
  phone: z
    .string()
    .min(11, "Valid contact protocol required.")
    .max(11, "Valid contact protocol required."),
  paymentMethod: z.enum(["jazzcash", "easypaisa", "cash_protocol"]),
  specialInstructions: z.string().optional(),
});

const CleaningBookingFlow = () => {
  const [searchParams] = useSearchParams();
  const providerIdFromParams = searchParams.get("provider");
  const [currentStep, setCurrentStep] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: "",
      duration: "",
      provider: providerIdFromParams || "",
      colony: "",
      houseNumber: "",
      nearbyIdentifier: "",
      date: "",
      time: "",
      phone: "",
      paymentMethod: "jazzcash",
      specialInstructions: "",
    },
    mode: "onChange",
  });

  const watchAll = watch();

  const steps = [
    { id: "protocol", label: "Service", fields: ["service"] },
    { id: "temporal", label: "Duration", fields: ["duration"] },
    { id: "operator", label: "Operator", fields: ["provider"] },
    {
      id: "coordinates",
      label: "Location",
      fields: [
        "colony",
        "houseNumber",
        "nearbyIdentifier",
        "date",
        "time",
        "phone",
      ],
    },
    { id: "transaction", label: "Payment", fields: ["paymentMethod"] },
    { id: "validation", label: "Complete", fields: [] },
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

    const res = await axios.post(
      `${backend_Url}/api/cleaningbooking/create`,
      data,
    );
  };

  const services = [
    { id: "home-deep-clean", name: "Complete Home Deep Cleaning", icon: Home },
    {
      id: "kitchen-cleaning",
      name: "Kitchen Deep Cleaning",
      icon: UtensilsCrossed,
    },
    { id: "bathroom-cleaning", name: "Bathroom Deep Cleaning", icon: Bath },
    { id: "sofa-cleaning", name: "Sofa & Upholstery Cleaning", icon: Sofa },
    { id: "carpet-cleaning", name: "Carpet Shampoo Cleaning", icon: Layers },
    { id: "office-cleaning", name: "Office Cleaning Service", icon: Briefcase },
    { id: "move-in-out", name: "Move-In / Move-Out Cleaning", icon: Truck },
    { id: "part-time-maid", name: "Hourly Maid Service", icon: Clock },
    { id: "window-cleaning", name: "Professional Window Cleaning", icon: Wind },
    { id: "post-construction", name: "Post-Construction Cleaning", icon: Zap },
    { id: "mattress-sanitization", name: "Mattress Deep Cleaning", icon: Bed },
    { id: "balcony-terrace", name: "Balcony & Terrace Cleaning", icon: Home },
    { id: "curtain-steaming", name: "Curtain Steam Cleaning", icon: Wind },
    { id: "floor-polishing", name: "Floor Polishing & Scrubbing", icon: Brush },
    {
      id: "fridge-cleaning",
      name: "Fridge & Oven Deep Cleaning",
      icon: UtensilsCrossed,
    },
    { id: "villa-cleaning", name: "Villa Premium Deep Cleaning", icon: Home },
    {
      id: "disinfection-service",
      name: "Room Disinfection Service",
      icon: ShieldCheck,
    },
    {
      id: "commercial-kitchen",
      name: "Restaurant Kitchen Cleaning",
      icon: UtensilsCrossed,
    },
    { id: "garden-cleaning", name: "Garden & Patio Cleaning", icon: Home },
    { id: "trash-removal", name: "Junk & Trash Removal", icon: Trash2 },
  ];
  const durations = [
    {
      id: "d1",
      label: "Basic (2-4 hours)",
      price: 2000,
      desc: "Standard home cleaning.",
    },
    {
      id: "d2",
      label: "Standard (4-6 hours)",
      price: 4000,
      desc: "Complete home cleaning.",
    },
    {
      id: "d3",
      label: "Premium (8+ hours)",
      price: 8000,
      desc: "Deep cleaning for large homes.",
    },
  ];
  const providers = [
    {
      id: "1",
      name: "Sara Ali",
      rating: 4.9,
      price: 1000,
      exp: "5 Years",
      img: "/imges/avatar.avif",
    },
    {
      id: "2",
      name: "Noor Fatima",
      rating: 4.8,
      price: 800,
      exp: "7 Years",
      img: "/imges/avatar1.avif",
    },
    {
      id: "3",
      name: "Saima Khan",
      rating: 4.9,
      price: 900,
      exp: "4 Years",
      img: "/imges/avatar2.avif",
    },
    {
      id: "4",
      name: "Hayat Ali",
      rating: 4.7,
      price: 850,
      exp: "6 Years",
      img: "/imges/maid.avif",
    },
  ];

  const currentDurationObj = durations.find((d) => d.id === watchAll.duration);
  const currentServicePrice = currentDurationObj ? currentDurationObj.price : 0;

  return (
    <main className="elite-booking-system">
      <div className="container">
        <header className="booking-status-bar">
          <Link to="/services/cleaningPage" className="exit-btn">
            <ArrowLeft size={16} /> Leave this process
          </Link>
          <div className="system-identity">
            <ShieldCheck size={20} className="text-emerald" />
            <span>Secure Booking Module v3.0</span>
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
                <span className="s-label">Active Selection:</span>
                <span className="s-title">{watchAll.service}</span>
              </div>
              <div className="s-price">
                <span className="s-label">Total Fee:</span>
                <span className="s-amt">Rs. {currentServicePrice}</span>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="booking-card shadow-2xl"
          >
            {currentStep === 0 && (
              <ServiceProtocolStep
                register={register}
                watch={watch}
                services={services}
                errors={errors}
              />
            )}
            {currentStep === 1 && (
              <TemporalDurationStep
                register={register}
                watch={watch}
                durations={durations}
              />
            )}
            {currentStep === 2 && (
              <OperatorSelectionStep
                register={register}
                watch={watch}
                providers={providers}
              />
            )}
            {currentStep === 3 && (
              <CoordinateSelectionStep register={register} errors={errors} />
            )}
            {currentStep === 4 && (
              <PaymentProtocolStep register={register} watch={watch} />
            )}
            {currentStep === 5 && (
              <SuccessValidationStep
                watchAll={watchAll}
                currentServicePrice={currentServicePrice}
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

// SUB-COMPONENTS
const ServiceProtocolStep = ({ register, watch, services, errors }) => (
  <div className="step-view">
    <h2>Select Your Service</h2>
    <p>Choose what cleaning service you need.</p>
    <div className="options-grid">
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <label
            key={service.id}
            className={`box-option ${watch("service") === service.name ? "selected" : ""}`}
          >
            <input type="radio" value={service.name} {...register("service")} />
            <div className="inner">
              <Icon size={24} />
              <span>{service.name}</span>
            </div>
          </label>
        );
      })}
    </div>
    {errors.service && (
      <span className="alert-err">{errors.service.message}</span>
    )}
  </div>
);

const TemporalDurationStep = ({ register, watch, durations }) => (
  <div className="step-view">
    <h2>Temporal Duration</h2>
    <p>Allocate the required operational time window.</p>
    <div className="vertical-stack">
      {durations.map((d) => (
        <label
          key={d.id}
          className={`stack-option ${watch("duration") === d.id ? "selected" : ""}`}
        >
          <input type="radio" value={d.id} {...register("duration")} />
          <div className="stack-inner">
            <div className="meta">
              <Clock size={18} />
              <strong>{d.label}</strong>
              <span>{d.desc}</span>
            </div>
            <div className="pricing">Rs. {d.price}</div>
          </div>
        </label>
      ))}
    </div>
  </div>
);

const OperatorSelectionStep = ({ register, watch, providers }) => (
  <div className="step-view">
    <h2>Select Certified Operator</h2>
    <p>Choose a verified specialist for deployment.</p>
    <div className="horizontal-list">
      {providers.map((p) => (
        <label
          key={p.id}
          className={`provider-box ${watch("provider") === p.id ? "selected" : ""}`}
        >
          <input type="radio" value={p.id} {...register("provider")} />
          <div className="p-inner">
            <img src={p.img} alt={p.name} />
            <div className="p-details">
              <h4>{p.name}</h4>
              <div className="p-rating">
                <Star size={12} className="fill-emerald" /> {p.rating}
              </div>
              {/* <div className="p-price">Rs. {p.price}/hr</div> */}
            </div>
          </div>
        </label>
      ))}
    </div>
  </div>
);

const CoordinateSelectionStep = ({ register, errors }) => {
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
              <option value="09:00">09:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="18:00">06:00 PM</option>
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
            <label>House / Flat No.</label>
            <input
              type="text"
              placeholder="e.g. House #42, Block B"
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
            placeholder="e.g. Near Mosque, Opposite Central Park"
            {...register("nearbyIdentifier")}
          />
          {errors.nearbyIdentifier && (
            <span className="alert-err">{errors.nearbyIdentifier.message}</span>
          )}
        </div>

        <div className="input-wrap">
          <label>Contact Protocol (Phone)</label>
          <input type="tel" placeholder="03XX XXXXXXX" {...register("phone")} />
          {errors.phone && (
            <span className="alert-err">{errors.phone.message}</span>
          )}
        </div>
      </div>
    </div>
  );
};

const PaymentProtocolStep = ({ register, watch }) => (
  <div className="step-view">
    <h2>Transaction Protocol</h2>
    <p>Select your preferred local settlement method.</p>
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
      <label>Special Instructions</label>
      <textarea
        placeholder="e.g. Please bring extra vacuum extensions, avoid pet areas..."
        {...register("specialInstructions")}
        rows={4}
      />
    </div>
  </div>
);

const SuccessValidationStep = ({ watchAll, currentServicePrice }) => (
  <div className="step-view center-view">
    <div className="success-icon">
      <CheckCircle size={60} />
    </div>
    <h1>Booking Confirmed</h1>
    <p>Your environmental maintenance has been verified.</p>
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
        <span>Location:</span>{" "}
        <strong>
          {watchAll.houseNumber}, {watchAll.colony}
        </strong>
      </div>
      <div className="receipt-line">
        <span>Total Value:</span> <strong>Rs. {currentServicePrice}</strong>
      </div>
      <div className="receipt-line">
        <span>Time:</span>{" "}
        <strong>
          {watchAll.date} @ {watchAll.time}
        </strong>
      </div>
    </div>
    <Link to="/services/cleaningPage" className="return-home">
      Back to Services
    </Link>
  </div>
);
