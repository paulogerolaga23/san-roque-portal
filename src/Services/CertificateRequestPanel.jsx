import React from "react";
import { motion } from "framer-motion";
import { BadgeCheck, FileText, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

import bannerImage from "../assets/brgyhall.jpg";


const certificates = [
  {
    title: "Barangay Clearance",
    description: "Issued for job application, ID processing, or other legal purposes.",
  },
  {
    title: "Certificate of Residency",
    description: "Proof of your residence in the barangay.",
  },
  {
    title: "Indigency Certificate",
    description: "Request this for medical, school, or financial assistance purposes.",
  },
];

const animation = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const CertificateRequestPanel = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-br from-emerald-50 via-white to-purple-50 min-h-screen">
      {/* Banner Section */}
      <div
        className="relative h-[50vh] md:h-[65vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-3xl sm:text-5xl font-bold tracking-wider"
          >
            Online Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white text-sm sm:text-lg md:text-xl max-w-3xl mt-4"
          >
            Effortless Access, One Click Away: Barangay San Roque, Sta. Ana launches online services
            for seamless barangay certification.
          </motion.p>
        </div>
      </div>

      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center px-4 py-10">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-700 mb-3"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Request Barangay Certificates
        </motion.h2>
        <motion.p
          className="text-gray-600 text-base sm:text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Choose a document and request online. More services will be added soon!
        </motion.p>
      </div>

      {/* Certificate Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 pb-20 max-w-7xl mx-auto">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={animation}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 transform hover:scale-[1.02]"
          >
            <div className="flex items-center justify-between mb-4">
              <FileText className="text-emerald-600 w-6 h-6" />
              <BadgeCheck className="text-emerald-500 w-5 h-5" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{cert.title}</h3>
            <p className="text-gray-600 text-sm">{cert.description}</p>
            <motion.button
              onClick={() => {
                const userId = localStorage.getItem("userId");
                const role = localStorage.getItem("role");

                if (userId && role === "user") {
                  navigate("/dashboard");
                } else {
                  navigate("/login");
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-5 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors duration-300"
            >
              Request Now
            </motion.button>


          </motion.div>
        ))}

        {/* Coming Soon Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={animation}
          custom={certificates.length}
          className="bg-gradient-to-br from-gray-100 to-white rounded-2xl p-6 shadow-inner border border-dashed border-gray-300 flex flex-col items-center justify-center text-center hover:shadow-lg transition"
        >
          <Clock className="text-gray-400 w-8 h-8 mb-2 animate-pulse" />
          <h3 className="text-lg font-medium text-gray-500">More Certificates</h3>
          <p className="text-gray-400 text-sm">Coming Soon...</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificateRequestPanel;
