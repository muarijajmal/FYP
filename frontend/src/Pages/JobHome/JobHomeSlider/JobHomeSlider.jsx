import React from "react";
import "./JobHomeSlider.css"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const JobHomeSlider = () => {
  return (
    <>
      <Swiper
        className="main-slider"
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        // pagination={{ clickable: true }}
        // autoplay={{ delay: 3000 }}
        loop= {true}
      >
        <SwiperSlide className="slider">
          <img src="/serviesphoto/slider1.avif" alt="slider" />
        </SwiperSlide>
        <SwiperSlide className="slider">
          <img src="/serviesphoto/slider2.avif" alt="slider" />
        </SwiperSlide>
        <SwiperSlide className="slider">
          <img src="/serviesphoto/slider3.avif" alt="slider" />
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export { JobHomeSlider };
