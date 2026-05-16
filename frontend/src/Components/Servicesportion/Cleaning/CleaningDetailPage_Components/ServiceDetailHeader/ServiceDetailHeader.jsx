import React from "react";
import { ArrowLeft, CheckCircle, Star, Calendar } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import "./ServiceDetailHeader.css";

const ServiceDetailHeader = () => {
  const { categoryId } = useParams();
  console.log("Category ID from URL:", categoryId);

  const serviceData = {
    "home-deep-cleaning": {
      title: "Home Deep Cleaning",
      description:
        "Complete deep cleaning service for your entire home. Our professional cleaners will thoroughly clean every corner of your house, leaving it spotless and fresh.",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
      features: [
        "Complete home cleaning from top to bottom",
        "All rooms, kitchen, and bathrooms included",
        "Dusting, mopping, and vacuuming",
        "Window and door cleaning",
        "Eco-friendly cleaning products",
        "Professional equipment provided",
      ],
    },
    "kitchen-cleaning": {
      title: "Kitchen Cleaning",
      description:
        "Professional kitchen cleaning service including appliances, countertops, and floors. We ensure your kitchen is hygienic and sparkling clean.",
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800",
      features: [
        "Deep cleaning of countertops and cabinets",
        "Appliance cleaning (oven, microwave, refrigerator)",
        "Sink and faucet sanitization",
        "Floor mopping and sweeping",
        "Grease and stain removal",
        "Disposal of kitchen waste",
      ],
    },
    "bathroom-cleaning": {
      title: "Bathroom Cleaning",
      description:
        "Thorough bathroom sanitization and cleaning service. We focus on hygiene and make your bathroom fresh and clean.",
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800",
      features: [
        "Toilet, sink, and bathtub deep cleaning",
        "Tile and grout scrubbing",
        "Mirror and fixture polishing",
        "Floor sanitization",
        "Mold and mildew removal",
        "Air freshening",
      ],
    },
    "room-cleaning": {
      title: "Room Cleaning",
      description:
        "Individual room cleaning services tailored to your needs. Perfect for bedrooms, living rooms, or any specific room.",
      image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800",
      features: [
        "Dusting all surfaces",
        "Vacuuming and floor cleaning",
        "Bed making and linen change",
        "Organizing and decluttering",
        "Window cleaning",
        "Furniture polishing",
      ],
    },
    "sofa-carpet-cleaning": {
      title: "Sofa & Carpet Cleaning",
      description:
        "Deep cleaning for upholstery and carpets using professional equipment. Remove stains, odors, and allergens effectively.",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
      features: [
        "Steam cleaning for deep sanitization",
        "Stain and odor removal",
        "Allergen elimination",
        "Fabric protection treatment",
        "Fast drying technology",
        "Eco-friendly cleaning solutions",
      ],
    },
    "office-cleaning": {
      title: "Office Cleaning",
      description:
        "Commercial office space cleaning services. Keep your workplace clean, hygienic, and professional for employees and clients.",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      features: [
        "Desk and workstation cleaning",
        "Common area maintenance",
        "Restroom sanitization",
        "Floor cleaning and polishing",
        "Window and glass cleaning",
        "Trash removal and recycling",
      ],
    },
    "move-in-out-cleaning": {
      title: "Move-in / Move-out Cleaning",
      description:
        "Complete cleaning service for moving transitions. Perfect for empty properties to ensure everything is spotless.",
      image:
        "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800",
      features: [
        "Empty property deep cleaning",
        "All rooms, kitchen, and bathrooms",
        "Appliance cleaning inside and out",
        "Cabinet and closet cleaning",
        "Wall and baseboard wiping",
        "Final inspection included",
      ],
    },
    "full-time-maid": {
      title: "Full-Time Maid Service",
      description:
        "Full-time housekeeping services for comprehensive home management. Daily cleaning, cooking, and household tasks.",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
      features: [
        "8-10 hours daily service",
        "Complete housekeeping duties",
        "Meal preparation available",
        "Laundry and ironing",
        "Grocery shopping assistance",
        "Dedicated staff member",
      ],
    },
    "part-time-maid": {
      title: "Part-Time Maid Service",
      description:
        "Part-time housekeeping assistance for daily or weekly cleaning needs. Flexible hours to suit your schedule.",
      image:
        "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=800",
      features: [
        "4-6 hours daily or as needed",
        "Regular cleaning tasks",
        "Flexible scheduling",
        "Daily, weekly, or bi-weekly options",
        "Trusted and verified staff",
        "Customizable service plan",
      ],
    },
  };

  const service =
    serviceData[categoryId || ""] || serviceData["home-deep-cleaning"];

  return (
    <>
      <main className="service-page">
        {/* Back Navigation */}
        <nav className="service-nav">
          <div className="container">
            <Link to="/services/cleaningPage" className="back-link">
              <ArrowLeft />
              Back to Services
            </Link>
          </div>
        </nav>

        {/* Service Header */}
        <section className="service-header">
          <div className="container grid">
            {/* Left Content */}
            <article className="service-content">
              <h1>{service.title}</h1>
              <p className="description">{service.description}</p>

              <div className="features">
                {service.features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <CheckCircle className=" green" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="meta">
                <div className="meta-item">
                  <Star className="yellow" />
                  <span>4.8+ Average Rating</span>
                </div>

                <div className="meta-item">
                  <Calendar className="blue" />
                  <span>Flexible Scheduling</span>
                </div>
              </div>
            </article>

            {/* Right Image */}
            <figure className="service-image">
              <img src={service.image} alt={service.title} />
            </figure>
          </div>
        </section>
      </main>
    </>
  );
};

export { ServiceDetailHeader };
