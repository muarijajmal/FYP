import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./HeroSection.css";

const slides = [
  {
    id: 1,
    title: "Welcome to EliteHome",
    description:
      "Your comprehensive ecosystem for a modern, professional, and well-managed household. Excellence in every corner.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1600",
    link: "/pages/about",
    linkText: "Learn More",
    category: "INTRODUCTION",
  },
  {
    id: 2,
    title: "Premium Home Services",
    description:
      "From deep cleaning to specialized maintenance, our certified professionals ensure your home stays pristine.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695ce6958?auto=format&fit=crop&q=80&w=1600",
    link: "/services/services",
    linkText: "Book a Service",
    category: "SERVICES",
  },
  {
    id: 3,
    title: "Elite Career Opportunities",
    description:
      "Discover high-end job placements in the domestic sector. Connect with distinguished households seeking your expertise.",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=1600",
    link: "/jobs/jobs",
    linkText: "Find Jobs",
    category: "CAREERS",
  },
  {
    id: 4,
    title: "Curated Marketplace",
    description:
      "Shop artisanal products and boutique essentials specially selected for the EliteHome lifestyle.",
    image:
      "https://images.unsplash.com/photo-1511317551221-df69d598d41c?auto=format&fit=crop&q=80&w=1600",
    link: "market/markethomepage",
    linkText: "Go to Shop",
    category: "BOUTIQUE",
  },
  {
    id: 5,
    title: "Professional CV & Training",
    description:
      "Stand out with our professional CV builder and world-class training modules designed for domestic professionals.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1600",
    link: "/pages/cvbuilder",
    linkText: "Build My CV",
    category: "EDUCATION",
  },
];

const HeroSection = () => {
  return (
    <section className="hero-slider-section">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        // navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="hero-slide-item">
              <div
                className="slide-bg"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="slide-overlay"></div>
              </div>

              <div className="slide-content-wrapper">
                <div className="slide-content">
                  <span className="slide-category">{slide.category}</span>
                  <h1 className="slide-title">{slide.title}</h1>
                  <p className="slide-description">{slide.description}</p>
                  <div className="slide-actions">
                    <Link to={slide.link} className="slide-btn-primary">
                      {slide.linkText}
                    </Link>
                    <Link to="/signup" className="slide-btn-secondary">
                      Join Our Community
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export { HeroSection };
