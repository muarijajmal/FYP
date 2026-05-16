import React from "react";
import "./CleaningPage.css";
import {
  Sparkles,
  Search,
  MapPin,
  Calendar,
  Home,
  UtensilsCrossed,
  Bath,
  Bed,
  Sofa,
  Briefcase,
  Truck,
  Users,
  Clock,
  Star,
  CheckCircle,
  Filter,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { CleaningServices } from "../CleaningServicesPage/CleaningServices";

const searchSchema = z.object({
  serviceType: z.string().min(1, "Service type is required"),
  location: z.string().min(1, "Location is required"),
  date: z.string().min(1, "Date is required"),
});

const CleaningPage = () => {
 
  return (
    <main className="elite-cleaning-page">
      <CleaningHero />
      <CleaningCategories />
      <TopProviders />
      <CleaningWhyChooseUs />
    </main>
  );
};

const CleaningHero = () => {
   const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(searchSchema),
  });

  const onSearch = (data) => {
    console.log("Search Protocol Initiated:", data);
    navigate("/services/cleaning-service");
  };

  return (
    <section className="cleaning-hero">
      <div className="container">
        <header className="hero-header">
          <div className="badge">
            <Sparkles size={14} />
            <span>Premium Sanitation Verified</span>
          </div>
          <h1>
            World-Class <span className="highlight">Cleaning</span> Services
          </h1>
          <p>
            Institutional grade hygiene protocols for your private residence or
            commercial estate.
          </p>
        </header>

        <div className="search-console">
          <form onSubmit={handleSubmit(onSearch)} className="search-grid">
            <div className="form-group">
              <label>
                <Search size={14} /> Specialization
              </label>
              <input
                type="text"
                placeholder="Deep Cleaning, Sofa..."
                {...register("serviceType")}
                className={errors.serviceType ? "error" : ""}
              />
            </div>

            <div className="form-group">
              <label>
                <MapPin size={14} /> Geography
              </label>
              <input
                type="text"
                placeholder="Enter postal area..."
                {...register("location")}
                className={errors.location ? "error" : ""}
              />
            </div>

            <div className="form-group">
              <label>
                <Calendar size={14} /> Protocol Date
              </label>
              <input
                type="date"
                {...register("date")}
                className={errors.date ? "error" : ""}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <button type="submit" className="search-btn"  >
              Book Service <ArrowRight size={18} />
            </button>
          </form>
          {(errors.serviceType || errors.location || errors.date) && (
            <div className="error-summary">
              Please complete all required security credentials.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const CleaningCategories = () => {
  const navigate = useNavigate();
  const categories = [
    {
      id: "h-deep",
      title: "Estate Deep Clean",
      icon: <Home />,
      desc: "Top-to-bottom institutional sanitation.",
    },
    {
      id: "kitchen",
      title: "Culinary Hygiene",
      icon: <UtensilsCrossed />,
      desc: "Grease and microbial eradication.",
    },
    {
      id: "bath",
      title: "Sanitary Suite",
      icon: <Bath />,
      desc: "Medical-grade sterilization.",
    },
    {
      id: "sofa",
      title: "Upholstery Sync",
      icon: <Sofa />,
      desc: "Deep fiber revitalization.",
    },
    {
      id: "office",
      title: "Corporate Care",
      icon: <Briefcase />,
      desc: "High-productivity environments.",
    },
    {
      id: "move",
      title: "Transition Protocol",
      icon: <Truck />,
      desc: "Move-in/out rigorous cleaning.",
    },
  ];

  return (
    <section className="cleaning-categories">
      <div className="container">
        <div className="section-header">
          <h2>Service Specializations</h2>
          <p>Curated maintenance tiers for every facet of your environment.</p>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/services/cleaning/category/${cat.id}`}
              className="cat-card"
            >
              <div className="cat-icon">{cat.icon}</div>
              <div className="cat-info">
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <div className="view-more">
                  Analyze Details <ChevronRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="search-btn"
          onClick={() => navigate("/services/cleaning-service")}
        >
         All Available Services<ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

const TopProviders = () => {
  const providers = [
    {
      id: 1,
      name: "Sarah Johnson",
      exp: "5 Years",
      rating: 4.9,
      reviews: 324,
      price: 25,
      loc: "Downtown",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    },
    {
      id: 2,
      name: "Michael Chen",
      exp: "7 Years",
      rating: 4.8,
      reviews: 298,
      price: 30,
      loc: "Midtown",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      exp: "4 Years",
      rating: 4.9,
      reviews: 412,
      price: 28,
      loc: "Uptown",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    },
    {
      id: 4,
      name: "David Kim",
      exp: "6 Years",
      rating: 4.7,
      reviews: 256,
      price: 27,
      loc: "Westside",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    },
  ];

  return (
    <section className="top-providers">
      <div className="container">
        <div className="providers-layout">
          <aside className="filter-sidebar">
            <div className="filter-header">
              <Filter size={18} />
              <h4>Refine Search</h4>
            </div>
            <div className="filter-group">
              <h5>Price Bracket</h5>
              <div className="options">
                <label>
                  <input type="checkbox" /> $0 - $30
                </label>
                <label>
                  <input type="checkbox" /> $30 - $50
                </label>
                <label>
                  <input type="checkbox" /> Premium
                </label>
              </div>
            </div>
            <div className="filter-group">
              <h5>Expert Rating</h5>
              <div className="options">
                <label>
                  <input type="radio" name="rating" /> 4.5+ Stars
                </label>
                <label>
                  <input type="radio" name="rating" /> All Verified
                </label>
              </div>
            </div>
          </aside>

          <main className="providers-feed">
            <header className="feed-header">
              <h2>Elite Service Technicians</h2>
              <div className="feed-controls">
                <span>{providers.length} Verified Match Profiles</span>
                <select>
                  <option>Sort by: Institutional Ranking</option>
                  <option>Expedited Availability</option>
                  <option>Economy First</option>
                </select>
              </div>
            </header>

            <div className="providers-grid">
              {providers.map((p) => (
                <article key={p.id} className="provider-card">
                  <div className="p-visual">
                    <img src={p.img} alt={p.name} />
                    <div className="verified-badge">
                      <CheckCircle size={12} /> Elite Tier
                    </div>
                  </div>
                  <div className="p-content">
                    <div className="p-main">
                      <h4>{p.name}</h4>
                      <p className="p-exp">{p.exp} Experience</p>
                      <div className="p-stats">
                        <div className="stat">
                          <Star
                            size={14}
                            className="fill-emerald text-emerald"
                          />{" "}
                          {p.rating} <span>({p.reviews})</span>
                        </div>
                        <div className="stat">
                          <MapPin size={14} /> {p.loc}
                        </div>
                      </div>
                    </div>
                    <div className="p-footer">
                      <div className="price">
                        <span className="val">${p.price}</span>
                        <span className="lab">/hr</span>
                      </div>
                      <div className="p-actions">
                        <Link to="/services/providerProfile" className="btn-sec">
                          Profile
                        </Link>
                        <Link to="/services/maidbooking" className="btn-pri">
                          Book
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

const CleaningWhyChooseUs = () => {
  return (
    <section className="cleaning-why">
      <div className="container">
        <div className="why-box">
          <div className="why-content">
            <span className="badge">EliteHome Advantage</span>
            <h2>
              Why Distinguished Clients{" "}
              <span className="highlight">Choose Us</span>
            </h2>
            <p>
              Our commitment to environmental integrity and professional
              excellence defines every session.
            </p>

            <div className="features-list">
              <div className="f-item">
                <div className="f-icon blue">
                  <ShieldCheck />
                </div>
                <div className="f-text">
                  <h4>Vetted Expertise</h4>
                  <p>
                    All technicians undergo rigorous institutional background
                    checks.
                  </p>
                </div>
              </div>
              <div className="f-item">
                <div className="f-icon green">
                  <Sparkles />
                </div>
                <div className="f-text">
                  <h4>Bio-Security Standards</h4>
                  <p>
                    Hospital-grade, eco-validated cleaning agents as a standard
                    protocol.
                  </p>
                </div>
              </div>
              <div className="f-item">
                <div className="f-icon purple">
                  <Clock />
                </div>
                <div className="f-text">
                  <h4>Temporal Flexibility</h4>
                  <p>
                    Responsive scheduling to align with your elite calendar
                    requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="why-visual">
            <img
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800"
              alt="Professional Cleaning"
            />
            <div className="stat-float">
              <span className="num">10k+</span>
              <span className="txt">Sessions Completed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { CleaningPage };
