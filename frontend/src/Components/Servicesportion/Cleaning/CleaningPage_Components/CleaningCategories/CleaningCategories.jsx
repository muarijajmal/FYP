import React from "react";
import {
  Home,
  UtensilsCrossed,
  Bath,
  Bed,
  Sofa,
  Briefcase,
  Truck,
  Users,
  Clock,
} from "lucide-react";
import "./CleaningCategories.css";
import { Link } from "react-router-dom";

const CleaningCategories = () => {
  const categories = [
    {
      id: "home-deep-cleaning",
      title: "Home Deep Cleaning",
      description: "Complete deep cleaning for your entire home",
      icon: Home,
    },
    {
      id: "kitchen-cleaning",
      title: "Kitchen Cleaning",
      description: "Professional kitchen and appliance cleaning",
      icon: UtensilsCrossed,
    },
    {
      id: "bathroom-cleaning",
      title: "Bathroom Cleaning",
      description: "Thorough bathroom sanitization and cleaning",
      icon: Bath,
    },
    {
      id: "room-cleaning",
      title: "Room Cleaning",
      description: "Individual room cleaning services",
      icon: Bed,
    },
    {
      id: "sofa-carpet-cleaning",
      title: "Sofa & Carpet Cleaning",
      description: "Deep cleaning for upholstery and carpets",
      icon: Sofa,
    },
    {
      id: "office-cleaning",
      title: "Office Cleaning",
      description: "Commercial office space cleaning",
      icon: Briefcase,
    },
    {
      id: "move-in-out-cleaning",
      title: "Move-in / Move-out",
      description: "Complete cleaning for moving transitions",
      icon: Truck,
    },
    {
      id: "full-time-maid",
      title: "Full-Time Maid",
      description: "Full-time housekeeping services",
      icon: Users,
    },
    {
      id: "part-time-maid",
      title: "Part-Time Maid",
      description: "Part-time housekeeping assistance",
      icon: Clock,
    },
  ];
  return (
    <>
      <main className="services">
        <section className="services-container">
          <header className="services-header">
            <h2>Our Cleaning Services</h2>
            <p>
              Choose from our wide range of professional cleaning services
              tailored to your needs
            </p>
          </header>

          <section className="services-grid">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <article key={category.id} className="service-card">
                  <Link
                    to={`/cleaning/category/${category.id}`}
                    className="service-card-link"
                  >
                    <div className="service-card-content">
                      <div className="service-card-icon">
                        <Icon />
                      </div>

                      <h3>{category.title}</h3>
                      <p>{category.description}</p>

                      <span className="service-card-btn">View Details →</span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </section>
        </section>
      </main>
    </>
  );
};

export { CleaningCategories };
