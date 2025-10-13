import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Banner = () => {
  const images = [
    "https://i.ibb.co.com/LhnhwdQq/ode14q7-Wt-Dug-FDp78fo9l-Csmay9.webp",
    "https://i.ibb.co.com/yBWYkF3N/stranger-things.jpg",
    "https://i.ibb.co.com/R4ghc4nj/images.jpg",
    "https://i.ibb.co.com/8gZLm7cX/1-Qd-Xd-RYfkt-USONkl1o-D5gc6-Be0s.webp",
    "https://i.ibb.co.com/VYxP6LLn/7c5-VBu-Cbj-ZOk7l-Sfj9s-Mpm-DIa-KX.webp",
    "https://i.ibb.co.com/zW4D7dtn/v-GXpt-Edg-ZIh-Pg3c-Glc7e8s-NPC2e.webp",
    "https://i.ibb.co.com/spZn0qNz/jf-S5-KEfiws-S35ie-Zvd-Ud-JKkw-Ll-Z.webp",
  ];

  return (
    <div className="pb-24">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 1000, disableOnInteraction: false }}
        loop={true}
        className="rounded-xl shadow-lg"
      >
        {images.map((src, index) => (
          <SwiperSlide key={index}>
            <div className="md:h-[500px]">
              <img
                className="w-full h-full object-cover rounded-lg"
                src={src}
                alt={`slide-${index + 1}`}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

    
  );
};

export default Banner;
