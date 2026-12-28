import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { food_list, assets } from "../assets/assets";

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      image: assets.header_img,
      title: "Delicious Food, Anytime",
      description: "Order your favorite meals and get fast delivery",
    },
    {
      image: food_list[12].image,
      title: "Freshly Made for You",
      description: "Find a new favorite from our kitchen",
    },
    {
      image: food_list[24].image,
      title: "Good Food, Good Mood",
      description: "Explore the menu and order something delicious",
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const showSlide = (index) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <section className="relative flex h-[70vh] min-h-[360px] items-center justify-center overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <img
          key={slide.title}
          src={slide.image}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative mt-4 z-10 mx-14 flex max-w-2xl flex-col items-center rounded-xl bg-black/45 p-6 text-center text-white backdrop-blur-[2px] sm:p-8">
        <h2 className="text-3xl font-bold sm:text-4xl">
          {slides[activeSlide].title}
        </h2>
        <p className="mt-2">{slides[activeSlide].description}</p>
        <Link
          to="/menu"
          className="mt-5 inline-block rounded-lg bg-red-500 px-6 py-3 font-semibold hover:bg-red-600"
        >
          Order Now
        </Link>
      </div>

      <button
        type="button"
        onClick={() => showSlide(activeSlide - 1)}
        aria-label="Previous slide"
        className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-2xl text-gray-900 shadow transition hover:bg-white"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => showSlide(activeSlide + 1)}
        aria-label="Next slide"
        className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-2xl text-gray-900 shadow transition hover:bg-white"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => showSlide(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className={`h-2.5 rounded-full transition-all ${
              activeSlide === index
                ? "w-8 bg-white"
                : "w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
