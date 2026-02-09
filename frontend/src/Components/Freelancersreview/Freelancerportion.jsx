import React, { useState } from "react";
import "./Freelancerportion.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css";

const Freelancerportion = () => {
  const [like, setLike] = useState("false");
  return (
    <>
      <div className="freelancer-container">
        <div className="freelancer-head">
          <div className="left-side">
            <h1>Highest Rated Freelancers</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
          </div>
          <div className="right-side">
            <button>
              all freelancers<i className="fa-solid fa-square-arrow-up-right"></i>
            </button>
          </div>
        </div>
        <Swiper
          className="freelancer-slider"
          modules={[Navigation, Pagination, Autoplay]} // enable modules
          //   navigation // enable arrows
        //   pagination={{ clickable: true }} // enable dots
          autoplay={{ delay: 3000 }}
          slidesPerView={4}
          spaceBetween={5}
          //   loop={true}
        >
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
          <SwiperSlide className="slider">
            <div className="like-icon" onClick={() => setLike((prev) => !prev)}>
              <i
                className="fa-solid fa-heart"
                style={{
                  color: like ? "gray" : "red",
                }}
              ></i>
            </div>
            <div className="profie-image">
              <img src="/serviesphoto/male.jpg" alt="" />
            </div>
            <div className="profile-data">
              <h1>jones dallas</h1>
              <p>profession</p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star"></i>
              <p>4.5(2 reviews)</p>
            </div>
            <div className="location">
              <p>location:new york</p>
            </div>
            <div className="price">
              <p>rate: $45-$60</p>
            </div>
            <div className="profile-btn">
              <button>
                view profile <i className="fa-solid fa-square-arrow-up-right"></i>
              </button>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
};

export { Freelancerportion };
