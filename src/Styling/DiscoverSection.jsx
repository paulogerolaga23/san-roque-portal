import React from "react";
import Slider from "react-slick";
import bgOne from "../assets/bg1.jpg"; // Background image
import personOne from "../assets/person1.png"; // Foreground image with transparent background

const slides = [
  {
    title: "Discover The District",
    barangay: "Barangay San Roque",
    description:
      "The most exciting district of Sta Ana, Pampanga, get your opportunity to move forward together.",
    bg: bgOne,
    person: personOne,
  },
  // Add more slides here
];

const settings = {
  dots: true,
  infinite: true,
  speed: 800,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 6000,
};

const HeroSlider = () => {
  return (
    <Slider {...settings}>
      {slides.map((slide, index) => (
        <div key={index}>
          <div
            className="relative w-full h-[600px] flex items-center justify-center"
            style={{
              backgroundImage: `url(${slide.bg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between w-full h-full">
              {/* Left Text */}
              <div className="text-white max-w-xl space-y-4 pt-24 lg:pt-0">
                <p className="text-emerald-400 text-sm font-semibold uppercase tracking-wider">
                  {slide.title}
                </p>
                <h1 className="text-4xl md:text-5xl font-extrabold">
                  {slide.barangay}
                </h1>
                <p className="text-lg md:text-xl text-gray-200">
                  {slide.description}
                </p>
                <button className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 mt-4 rounded-full text-white font-semibold shadow-lg">
                  Learn More →
                </button>
              </div>

              {/* Right Image */}
              <div className="mt-10 lg:mt-0 lg:ml-12">
                <img
                  src={slide.person}
                  alt="Barangay Captain"
                  className="h-[400px] object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default HeroSlider;
