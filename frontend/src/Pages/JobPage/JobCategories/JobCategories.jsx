import React from "react";
import {
  Search,
  Briefcase,
  Home,
  Bug,
  ChefHat,
  Shirt,
  Baby,
  HeartPulse,
  User,
  Car,
  Package,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./JobCategories.css";
import { BackNavigation } from "../../../Components/Jobportion/JobComponents/JobBackNavigation/BackNavigation";

const JobCategories = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const categories = [
    {
      id: "cleaning",
      name: "Cleaning Jobs",
      icon: Home,
      description: "Professional cleaning jobs for homes and businesses",
      color: "blue",
      types: [
        {
          title: "Home Cleaning",
          description:
            "Regular cleaning tasks for houses including dusting, mopping, and organizing",
        },
        {
          title: "Office Cleaning",
          description: "Maintaining cleanliness in offices and workplaces",
        },
        {
          title: "Deep Cleaning",
          description:
            "Thorough cleaning of all areas including kitchens, bathrooms, and hidden spots",
        },
        {
          title: "Post-Construction Cleaning",
          description: "Cleaning after renovation or construction work",
        },
      ],
    },
    {
      id: "fumigation",
      name: "Fumigation Jobs",
      icon: Bug,
      description: "Jobs related to pest control and fumigation services",
      color: "green",
      types: [
        {
          title: "Pest Control",
          description: "Removing insects like cockroaches, ants, and bugs",
        },
        {
          title: "Termite Treatment",
          description:
            "Specialized treatment to eliminate termites from property",
        },
        {
          title: "Rodent Control",
          description: "Handling rats and mice problems in homes or offices",
        },
        {
          title: "Mosquito Control",
          description: "Reducing mosquito population using safe chemicals",
        },
      ],
    },
    {
      id: "cooking",
      name: "Cooking Jobs",
      icon: ChefHat,
      description: "Professional cooking and meal preparation opportunities",
      color: "orange",
      types: [
        {
          title: "Home Chef",
          description: "Prepare daily meals for households",
        },
        {
          title: "Event Cooking",
          description: "Cooking for parties, weddings, or events",
        },
        {
          title: "Meal Preparation",
          description: "Preparing pre-planned meals for clients",
        },
      ],
    },
    {
      id: "laundry",
      name: "Laundry Jobs",
      icon: Shirt,
      description: "Laundry and garment care services",
      color: "purple",
      types: [
        {
          title: "Washing & Ironing",
          description: "Cleaning clothes and ironing them properly",
        },
        {
          title: "Dry Cleaning Assistance",
          description: "Handling delicate fabrics and dry-cleaning tasks",
        },
      ],
    },
    {
      id: "babysitting",
      name: "Babysitting Jobs",
      icon: Baby,
      description: "Child care and babysitting opportunities",
      color: "pink",
      types: [
        {
          title: "Child Care",
          description:
            "Taking care of children including feeding and activities",
        },
        {
          title: "Part-time Babysitting",
          description: "Short-hour babysitting services for working parents",
        },
      ],
    },
    {
      id: "elderly-care",
      name: "Elderly Care Jobs",
      icon: HeartPulse,
      description: "Care and assistance services for elderly individuals",
      color: "red",
      types: [
        {
          title: "Home Nursing",
          description: "Providing basic medical and health support at home",
        },
        {
          title: "Personal Assistance",
          description: "Helping elderly people with daily activities",
        },
      ],
    },
    {
      id: "other-services",
      name: "Other Service Jobs",
      icon: Briefcase,
      description: "Various household and service job opportunities",
      color: "teal",
      types: [
        {
          title: "House Helper",
          description: "General household support and chores",
        },
        {
          title: "Driver",
          description: "Driving services for personal or professional needs",
        },
        {
          title: "Delivery Jobs",
          description: "Delivering goods to customers",
        },
      ],
    },
  ];

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.types.some(
        (type) =>
          type.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          type.description.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
  );

  const handleViewJobs = (categoryId) => {
    navigate(`/jobs?category=${categoryId}`);
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <>
    <BackNavigation/>
      <div className="job_categories">
        {/* Hero Section */}
        <section className="job_hero">
          <div className="job_hero_container">
            <div className="job_hero_content">
              <h1 className="job_hero_title">Explore Job Categories</h1>
              <p className="job_hero_subtitle">
                Find jobs based on your skills and interests
              </p>

              {/* Search Bar */}
              <div className="job_search_bar">
                <div className="job_search_wrapper">
                  <Search className="job_search_icon" />
                  <input
                    type="text"
                    placeholder="Search job categories..."
                    className="job_search_input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="job_search_btn">Search</button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="job_categories_section">
          <div className="job_categories_container">
            <div className="job_categories_grid">
              {filteredCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.id}
                    className={`job_category_card job_category_card_${category.color}`}
                  >
                    {/* Category Header */}
                    <div className="job_category_header">
                      <div className="job_category_icon_wrapper">
                        <Icon className="job_category_icon" />
                      </div>
                      <div className="job_category_info">
                        <h2 className="job_category_name">{category.name}</h2>
                        <p className="job_category_description">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Job Types List */}
                    <div className="job_category_body">
                      <div className="job_types_list">
                        {category.types.map((type, index) => (
                          <div key={index} className="job_type_item">
                            <h3 className="job_type_title">{type.title}</h3>
                            <p className="job_type_description">
                              {type.description}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* View Jobs Button */}
                      <button
                        onClick={() => handleViewJobs(category.id)}
                        className="job_view_btn"
                      >
                        View Jobs
                        <ArrowRight className="job_view_btn_icon" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* No Results */}
            {filteredCategories.length === 0 && (
              <div className="job_empty_state">
                <Briefcase className="job_empty_icon" />
                <h3 className="job_empty_title">No categories found</h3>
                <p className="job_empty_text">
                  Try adjusting your search terms
                </p>
                <button onClick={clearSearch} className="job_empty_btn">
                  Clear Search
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="job_cta">
          <div className="job_cta_container">
            <h2 className="job_cta_title">Ready to Start Your Job Search?</h2>
            <p className="job_cta_subtitle">
              Browse available jobs in your preferred category and apply today
            </p>
            <button onClick={() => navigate("/jobs")} className="job_cta_btn">
              Browse All Jobs
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { JobCategories };
