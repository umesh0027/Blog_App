import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useBlog } from "../context/BlogContext";

export default function HomeSlider() {
  const { blogs } = useBlog();

  const permanentBlogs = blogs.filter((b) => b.permanent);
  const latestBlogs = blogs
    .filter((b) => !b.permanent && !b.deleted)
    .slice(-4); 

  const slides = [...permanentBlogs, ...latestBlogs];

  if (slides.length === 0) return null;

  return (
    <div className="w-full min-w-6xl max-w-4xl mx-auto px-4">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        className="rounded-xl overflow-hidden shadow-lg"
      >
        {slides.map((b) => (
          <SwiperSlide key={b.id}>
            <div className="relative h-80">
              <img
                src={b.image}
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-0 left-0 bg-black bg-opacity-60 text-white p-4 w-full">
                <h2 className="text-xl font-bold">{b.title}</h2>
                <p className="text-sm">
                  {b.category} • By {b.author}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
