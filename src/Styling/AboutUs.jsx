import { useState, useEffect } from "react";
import Church from "../assets/church.jpg";

const aboutContent = {
  vision: "Our vision is to be the most trusted and community-centered barangay, fostering sustainable growth and well-being for all residents.",
  mission: "Our mission is to provide excellent public service, ensure safety, promote social development, and empower every member of our community.",
  goal: "Our goal is to enhance the quality of life in our barangay by improving infrastructure, education, health, and environmental stewardship.",
};

const title = "About Us";
const quote = "“Community is not just a place, it's a commitment to each other.”";

const AboutUs = () => {
  const [active, setActive] = useState("vision");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timeout = setTimeout(() => setAnimate(false), 500);
    return () => clearTimeout(timeout);
  }, [active]);

  return (
<section className="w-full flex flex-col md:flex-row">



      {/* Left image */}
      <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden">
        <img
          src={Church}
          alt="Community"
          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105 brightness-90 hover:brightness-100"
          loading="lazy"
        />
      </div>

      {/* Right content */}
{/* Right content */}
<div className="w-full md:w-1/2 flex flex-col justify-center px-6 sm:px-8 py-6 md:py-10 bg-emerald-50">

  <div className="transition-all duration-700 transform hover:scale-[1.01]">
    <h2 className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-2 animate-fadeSlideIn">
      {title}
    </h2>
    <p className="text-sm sm:text-base italic text-emerald-600 mb-4 animate-fadeSlideIn delay-200">
      {quote}
    </p>

    {/* Buttons */}
    <div className="flex flex-wrap gap-3 mb-3">
      {["vision", "mission", "goal"].map((key) => (
        <button
          key={key}
          onClick={() => setActive(key)}
          className={`px-4 py-2 rounded-full font-medium text-sm sm:text-base transition duration-300 ease-in-out
          ${
            active === key
              ? "bg-emerald-600 text-white shadow-md animate-pulse-sm"
              : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 hover:scale-105"
          }`}
        >
          {key.charAt(0).toUpperCase() + key.slice(1)}
        </button>
      ))}
    </div>

    {/* Active content */}
    <div
      key={active}
      className={`text-gray-700 text-sm sm:text-base leading-relaxed transition-all duration-500 ease-in-out transform
        ${animate ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}
      `}
      style={{ transitionProperty: "opacity, transform" }}
    >
      {aboutContent[active]}
    </div>
  </div>
</div>



      {/* Custom animations */}
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeSlideIn {
          animation: fadeSlideIn 0.8s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }

        @keyframes pulse-sm {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse-sm {
          animation: pulse-sm 1.2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutUs;
