import React from "react";
import Slider from "react-slick";

import heroImage from "../assets/pnglogo.png";
import one from '../assets/brgyhall.jpg';
import two from '../assets/church.jpg';
import three from '../assets/1.jpg';

const settings = {
  dots: true,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 1500,
  cssEase: "ease-in-out",
  slidesToShow: 1,
  slidesToScroll: 1,
  fade: true,
  pauseOnHover: false,
};

export default function HeroSlider() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Slider */}
      <Slider {...settings} className="absolute inset-0 z-0">
        {[one, two, three].map((imgSrc, i) => (
          <div key={i}>
            <img
              src={imgSrc}
              alt={`Slide ${i + 1}`}
              className="w-full h-screen object-cover"
            />
          </div>
        ))}
      </Slider>

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black opacity-50 z-10 pointer-events-none"></div>

      {/* Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto h-full flex items-center justify-between px-8">
        {/* Left Hero Text */}
        <div className="max-w-lg text-white space-y-6">
          <h1 className="text-5xl font-bold drop-shadow-lg">Discover the District</h1>
          <h2 className="text-3xl text-indigo-400 font-semibold drop-shadow-lg">
            Highlighted Barangay San Roque
          </h2>
          <blockquote className="italic border-l-4 border-indigo-400 pl-4 drop-shadow-lg">
            "Experience the heart and soul of our community through its vibrant streets and warm people."
          </blockquote>
          <button className="bg-indigo-600 px-6 py-3 rounded hover:bg-indigo-700 transition shadow-lg">
            Learn More
          </button>
        </div>

        {/* Right PNG Image */}
        <div className="max-w-xs">
          <img src={heroImage} alt="Hero PNG" className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
}
