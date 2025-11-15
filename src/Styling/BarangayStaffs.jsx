import React, { useRef, useEffect, useState } from "react";
import staff1 from "../assets/defaultprofile.jpg";
import staff2 from "../assets/defaultprofile.jpg";
import staff3 from "../assets/defaultprofile.jpg";
import staff4 from "../assets/defaultprofile.jpg";

const StaffSection = () => {
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef(null);

  // Drag scroll logic
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const wasDragged = useRef(false); // To prevent accidental click when dragging

  useEffect(() => {
    const slider = scrollRef.current;

    const handleMouseDown = (e) => {
      isDragging.current = true;
      startX.current = e.pageX - slider.offsetLeft;
      scrollLeft.current = slider.scrollLeft;
      wasDragged.current = false;
    };

    const handleMouseLeave = () => {
      isDragging.current = false;
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX.current) * 1.5; // drag speed
      if (Math.abs(walk) > 5) wasDragged.current = true;
      slider.scrollLeft = scrollLeft.current - walk;
    };

    slider.addEventListener("mousedown", handleMouseDown);
    slider.addEventListener("mouseleave", handleMouseLeave);
    slider.addEventListener("mouseup", handleMouseUp);
    slider.addEventListener("mousemove", handleMouseMove);

    return () => {
      slider.removeEventListener("mousedown", handleMouseDown);
      slider.removeEventListener("mouseleave", handleMouseLeave);
      slider.removeEventListener("mouseup", handleMouseUp);
      slider.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;
    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    const progress = (scrollLeft / maxScrollLeft) * 100;
    setScrollProgress(progress);
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const staffList = [
    {
      name: "Christian L. Bautista",
      title: "Barangay Captain",
      img: staff1,
      description: "Juan has served the barangay for over 10 years with excellence in leadership.",
    },
    {
      name: "Leonel R. Maglalang",
      title: "Barangay Secretary",
      img: staff2,
      description: "Maria is responsible for administrative operations and document processing.",
    },
    {
      name: "Paulo Gerolaga",
      title: "Barangay Treasurer",
      img: staff3,
      description: "Pedro manages all financial records and budgeting for the barangay.",
    },
    {
      name: "Arkin Vincent Pangan",
      title: "SK Chairman",
      img: staff4,
      description: "Ana leads the youth programs and SK initiatives in the community.",
    },
    {
      name: "Kenneth Cui",
      title: "SK Kagawad",
      img: staff4,
      description: "Nmax first project.",
    },
  ];

  return (
<section className="bg-gradient-to-b from-emerald-100 via-white to-emerald-50 py-20 px-8 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-emerald-700 font-semibold text-sm uppercase tracking-widest animate-pulse">
            Meet Our Team
          </p>
          <h2 className="text-4xl lg:text-6xl font-extrabold text-gray-900 bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-700 bg-clip-text text-transparent animate-gradient-x leading-snug pb-2">
            Barangay Official Staffs
          </h2>
        </div>

        {/* Scrollable Staff List */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing">
          <div
            ref={scrollRef}
  className="flex space-x-6 overflow-x-auto pb-4 pt-10 scroll-smooth snap-x snap-mandatory scrollbar-hide"
          >
            {staffList.map((staff, index) => (
              <div
                key={index}
                onClick={() => {
                  if (!wasDragged.current) setSelectedStaff(staff);
                }}
                className="min-w-[250px] flex-shrink-0 bg-white p-6 rounded-3xl shadow-xl snap-start transition-transform duration-500 ease-out hover:scale-105 hover:-translate-y-1 hover:shadow-2xl border border-transparent hover:border-emerald-300 animate-float cursor-pointer"
              >
                <img
                  src={staff.img}
                  alt={staff.name}
                  className="w-24 h-24 mx-auto rounded-full object-cover shadow-md mb-4 transition duration-300"
                />
                <h3 className="text-lg font-semibold text-gray-800 text-center">{staff.name}</h3>
                <p className="text-emerald-600 text-sm text-center font-medium">{staff.title}</p>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-emerald-100 rounded-full mt-4 relative">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${scrollProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl transform scale-95 opacity-0 animate-fade-in relative">
            <button
              onClick={() => setSelectedStaff(null)}
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
            >
              &times;
            </button>
            <img
              src={selectedStaff.img}
              alt={selectedStaff.name}
              className="w-24 h-24 mx-auto rounded-full mb-4 shadow-md"
            />
            <h3 className="text-2xl font-bold text-center mb-1">{selectedStaff.name}</h3>
            <p className="text-emerald-600 text-center font-medium mb-4">{selectedStaff.title}</p>
            <p className="text-gray-700 text-center">{selectedStaff.description}</p>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 3.5s ease-in-out infinite;
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default StaffSection;
