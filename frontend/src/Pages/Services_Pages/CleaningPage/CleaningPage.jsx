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
            <button type="submit" className="search-btn">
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
      title: "Deep Home Cleaning",
      icon: <Home />,
      desc: "Complete cleaning of your entire home.",
    },
    {
      id: "kitchen",
      title: "Kitchen Cleaning",
      icon: <UtensilsCrossed />,
      desc: "Remove grease, dirt, and germs from kitchen.",
    },
    {
      id: "bath",
      title: "Bathroom Cleaning",
      icon: <Bath />,
      desc: "Deep cleaning and disinfection of bathrooms.",
    },
    {
      id: "sofa",
      title: "Sofa & Carpet Cleaning",
      icon: <Sofa />,
      desc: "Deep cleaning of sofas, carpets, and upholstery.",
    },
    {
      id: "office",
      title: "Office Cleaning",
      icon: <Briefcase />,
      desc: "Keep your workspace clean and professional.",
    },
    {
      id: "move",
      title: "Move In/Out Cleaning",
      icon: <Truck />,
      desc: "Complete cleaning when moving in or out.",
    },
  ];

  return (
    <section className="cleaning-categories">
      <div className="container">
        <div className="section-header">
          <h2>Our Cleaning Services</h2>
          <p>Choose the cleaning service that fits your needs.</p>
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
                  View Details <ChevronRight size={14} />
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
          See All Services <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

const TopProviders = () => {
  const providers = [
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
                  <input type="checkbox" /> PKR0 - PKR30
                </label>
                <label>
                  <input type="checkbox" /> PKR30 - PKR50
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
                        <span className="val">PKR {p.price}</span>
                        <span className="lab">/hr</span>
                      </div>
                      <div className="p-actions">
                        <Link
                          to={`/services/providerProfile/${p.id}`}
                          state={{ provider: p }}
                          className="btn-sec"
                        >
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
            <span className="badge">Why EliteHome?</span>
            <h2>
              Why Our Customers <span className="highlight">Choose Us</span>
            </h2>
            <p>We care about quality and safety in every cleaning job we do.</p>

            <div className="features-list">
              <div className="f-item">
                <div className="f-icon blue">
                  <ShieldCheck />
                </div>
                <div className="f-text">
                  <h4>Trusted Professionals</h4>
                  <p>
                    Every cleaner is background checked and verified before they
                    start working.
                  </p>
                </div>
              </div>
              <div className="f-item">
                <div className="f-icon green">
                  <Sparkles />
                </div>
                <div className="f-text">
                  <h4>Safe & Eco-Friendly</h4>
                  <p>
                    We use safe, non-toxic cleaning products that are good for
                    your family and the environment.
                  </p>
                </div>
              </div>
              <div className="f-item">
                <div className="f-icon purple">
                  <Clock />
                </div>
                <div className="f-text">
                  <h4>Flexible Timing</h4>
                  <p>
                    We work around your schedule. Pick a date and time that
                    suits you best.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="why-visual">
            <img
              src="/imges/happy.avif"
              alt="Professional Cleaning"
            />
            <div className="stat-float">
              <span className="num">10,000+</span>
              <span className="txt">Happy Customers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { CleaningPage };
