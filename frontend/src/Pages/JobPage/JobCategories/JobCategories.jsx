import React, { useState } from "react";
import {
  Search,
  Briefcase,
  Home,
  Bug,
  ChefHat,
  Shirt,
  Baby,
  HeartPulse,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import "./JobCategories.css";
import { BackNavigation } from "../../../Components/Jobportion/JobComponents/JobBackNavigation/BackNavigation";

const searchSchema = z.object({
  query: z.string().min(2, "Search query must be at least 2 characters."),
});

const JobCategories = () => {
  const [activeSearch, setActiveSearch] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(searchSchema),
    defaultValues: { query: "" },
  });

  const categories = [
    {
      id: "cleaning",
      name: "Cleaning Jobs",
      icon: Home,
      description: "Professional cleaning jobs for homes and businesses",
      color: "#3b82f6",
      types: [
        {
          title: "Home Cleaning",
          description: "Regular tasks like dusting, mopping, and organizing.",
        },
        {
          title: "Office Cleaning",
          description: "Maintaining cleanliness in workplaces.",
        },
        {
          title: "Deep Cleaning",
          description: "Thorough cleaning for kitchens and bathrooms.",
        },
      ],
    },
    {
      id: "fumigation",
      name: "Fumigation Jobs",
      icon: Bug,
      description: "Jobs related to pest control and fumigation services",
      color: "#10b981",
      types: [
        {
          title: "Pest Control",
          description: "Removing insects like cockroaches and ants.",
        },
        {
          title: "Termite Treatment",
          description: "Specialized treatment to eliminate termites.",
        },
        {
          title: "Rodent Control",
          description: "Handling rats and mice problems efficiently.",
        },
      ],
    },
    {
      id: "cooking",
      name: "Cooking Jobs",
      icon: ChefHat,
      description: "Professional cooking and meal preparation opportunities",
      color: "#f59e0b",
      types: [
        {
          title: "Home Chef",
          description: "Prepare daily meals for households.",
        },
        {
          title: "Event Cooking",
          description: "Cooking for parties, weddings, or events.",
        },
      ],
    },
    {
      id: "laundry",
      name: "Laundry Jobs",
      icon: Shirt,
      description: "Laundry and garment care services",
      color: "#8b5cf6",
      types: [
        {
          title: "Washing & Ironing",
          description: "Cleaning clothes and ironing them properly.",
        },
        {
          title: "Dry Cleaning",
          description: "Handling delicate fabrics and care.",
        },
      ],
    },
    {
      id: "babysitting",
      name: "Babysitting Jobs",
      icon: Baby,
      description: "Child care and babysitting opportunities",
      color: "#ec4899",
      types: [
        {
          title: "Child Care",
          description: "Taking care of children including feeding.",
        },
        {
          title: "Part-time",
          description: "Short-hour services for busy parents.",
        },
      ],
    },
    {
      id: "elderly-care",
      name: "Elderly Care Jobs",
      icon: HeartPulse,
      description: "Care and assistance services for elderly individuals",
      color: "#ef4444",
      types: [
        {
          title: "Home Nursing",
          description: "Providing basic medical support at home.",
        },
        {
          title: "Personal Prep",
          description: "Helping with daily tasks and movement.",
        },
      ],
    },
    {
      id: "other-services",
      name: "Other Services",
      icon: Briefcase,
      description: "Various household and service job opportunities",
      color: "#14b8a6",
      types: [
        {
          title: "Driver",
          description: "Driving services for personal needs.",
        },
        {
          title: "House Help",
          description: "General household support and chores.",
        },
      ],
    },
  ];

  const onSubmit = (data) => {
    setActiveSearch(data.query);
  };

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
      category.description.toLowerCase().includes(activeSearch.toLowerCase()) ||
      category.types.some(
        (type) =>
          type.title.toLowerCase().includes(activeSearch.toLowerCase()) ||
          type.description.toLowerCase().includes(activeSearch.toLowerCase()),
      ),
  );

  const clearSearch = () => {
    setActiveSearch("");
  };

  return (
    <div className="job-categories-page">
      <BackNavigation />

      <div className="page-container">
        {/* Hero Section */}
        <section className="categories-hero">
          <div className="hero-content">
            <h1 className="hero-title">Job Categories</h1>
            <p className="hero-subtitle">
              Find the best jobs that match your skills.
            </p>

            <form
              className="search-interface"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="input-group">
                <Search className="search-icon" size={20} />
                <input
                  type="text"
                  placeholder="Type to search..."
                  {...register("query")}
                  className={errors.query ? "error" : ""}
                />
                <button type="submit" className="search-button">
                  Search
                </button>
              </div>
              {errors.query && (
                <span className="error-hint">{errors.query.message}</span>
              )}
            </form>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="categories-main">
          <div className="grid-layout">
            {filteredCategories.map((category) => {
              const Icon = category.icon;
              return (
                <article
                  key={category.id}
                  className="category-card"
                  style={{ "--accent-color": category.color }}
                >
                  <div className="card-top">
                    <div className="icon-wrapper">
                      <Icon size={20} />
                    </div>
                    <span className="status-badge">Available</span>
                  </div>

                  <div className="card-content">
                    <h2 className="title">{category.name}</h2>
                    <p className="desc">{category.description}</p>

                    <div className="bullet-protocols">
                      {category.types.map((type, idx) => (
                        <div key={idx} className="protocol">
                          <strong>{type.title}:</strong>
                          <span>{type.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card-footer">
                    <button
                      onClick={() => navigate("/jobs/joblistings")}
                      className="view-jobs-btn"
                    >
                      <span>View Jobs</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredCategories.length === 0 && (
            <div className="empty-state">
              <Briefcase size={40} />
              <h3>No results found</h3>
              <p>Please try searching for something else.</p>
              <button onClick={clearSearch} className="reset-btn">
                Reset
              </button>
            </div>
          )}
        </section>

        {/* Global CTA */}
        <section className="global-cta">
          <div className="cta-card">
            <h2>Ready to Start?</h2>
            <p>
              Go to our jobs board and apply for your favorite positions now.
            </p>
            <button onClick={() => navigate("/jobs/jobs")} className="cta-action">
              Explore Jobs Feed
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export { JobCategories };
