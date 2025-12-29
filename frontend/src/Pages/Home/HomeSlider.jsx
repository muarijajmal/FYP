import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const HomeSlider = () => {
  return (
    <>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
      >
        <SwiperSlide>
          <img src="/serviesphoto/slider1" alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/serviesphoto/slider2" alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/serviesphoto/slider3" alt="" />
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export { HomeSlider };
