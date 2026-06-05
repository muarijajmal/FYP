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
      "Your one-stop platform for all household services. We help you find trusted help for your home - easy, safe, and professional.",
    image: "/imges/slider1.avif",
    link: "/pages/about",
    linkText: "Learn More",
    category: "INTRODUCTION",
  },
  {
    id: 2,
    title: "Home Cleaning & More",
    description:
      "Need deep cleaning, pest control, or maid service? Our verified professionals are ready to help you.",
    image: "/serviesphoto/cleaning.avif",
    link: "/services/services",
    linkText: "Book a Service",
    category: "SERVICES",
  },
  {
    id: 3,
    title: "Shop Homemade Products",
    description:
      "Buy homemade pickles, baked goods, crafts and more. Support local home-based sellers.",
    image: "/serviesphoto/market.jpg",
    link: "market/markethomepage",
    linkText: "Go to Shop",
    category: "BOUTIQUE",
  },
  {
    id: 4,
    title: "Find Jobs & Grow Your Career",
    description:
      "Looking for work? Find job opportunities with good families and companies. Build your future with us.",
    image: "/imges/slider3.avif",
    link: "/jobs/jobs",
    linkText: "Find Jobs",
    category: "CAREERS",
  },

  {
    id: 5,
    title: "Build Your CV & Get Training",
    description:
      "Create a professional CV easily and learn new skills with our free training courses.",
    image: "/imges/slider5.avif",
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
