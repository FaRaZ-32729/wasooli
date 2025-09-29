import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const testimonials = [
    {
        text: "“Experienced well”",
        name: "Judith Black",
        image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
        text: "“Great support and amazing design quality!”",
        name: "Michael Scott",
        image:
            "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        text: "“Very easy to manage and the service is fantastic.”",
        name: "Sarah Lee",
        image:
            "https://randomuser.me/api/portraits/women/44.jpg",
    },
];

const Reviews = () => {
    return (
        <section className="max-w-[1400px] mx-auto px-10 py-20">
            <div className="w-fit mx-auto mb-12">
                <h2 className="md:text-3xl text-xl font-bold text-center">
                    What Clients Say About Us
                </h2>
            </div>

            <div className="relative isolate overflow-hidden bg-blue-900 px-6 py-16 sm:py-24 lg:px-8 rounded-xl">
                <Swiper
                    modules={[Pagination, Autoplay]}
                    // pagination={{ clickable: true }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    spaceBetween={100}
                    slidesPerView={1}
                    className="max-w-2xl lg:max-w-4xl mx-auto"
                >
                    {testimonials.map((review, index) => (
                        <SwiperSlide key={index}>
                            <figure>
                                <blockquote className="text-center text-xl md:text-2xl font-semibold text-white">
                                    <p>{review.text}</p>
                                </blockquote>
                                <figcaption className="mt-10 text-center">
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="mx-auto size-16 rounded-full shadow-lg"
                                    />
                                    <div className="mt-4 flex items-center justify-center text-base">
                                        <div className="font-semibold text-white">
                                            {review.name}
                                        </div>
                                    </div>
                                </figcaption>
                            </figure>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Reviews;
