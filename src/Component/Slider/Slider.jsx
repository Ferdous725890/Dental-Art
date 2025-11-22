import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const InfinitySlider = () => {
  return (
    <div className="w-full container mx-auto">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop={true}            // 🔥 Infinite Loop
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        navigation={true}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        speed={800}             // smoother transition
      >
        <SwiperSlide>
          <img
            src="https://i.ibb.co.com/gbXXT5c6/woman-patient-dentist.jpg"
            className="rounded-lg h-[calc(100vh-100px)] w-screen"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://i.ibb.co.com/PvgqHsTH/dental-implants-surgery-concept-pen-tool-created-clipping-path-included-jpeg-easy-composite.jpg"
            className="rounded-lg h-[calc(100vh-100px)] w-screen"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://i.ibb.co.com/gbXXT5c6/woman-patient-dentist.jpg"
            className="rounded-lg h-[calc(100vh-100px)] w-screen"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default InfinitySlider;
