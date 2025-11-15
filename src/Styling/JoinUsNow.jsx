import { useState } from "react";
import { Play, X, Rocket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import bannerImage from "../assets/brgyhall.jpg"; // Adjust path based on your folder structure

export default function PromoSection() {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <section className="relative bg-gradient-to-br from-emerald-100 to-emerald-300 p-32 rounded-2xl shadow-lg overflow-hidden">
        <img
  src={bannerImage}
  alt="Background Banner"
  className="absolute inset-0 w-full h-full object-cover opacity-10 z-0"
/>


      {/* Main Content */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-14 z-10 relative text-center md:text-left">
        {/* Left Text */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="max-w-xl"
        >
          <h2 className="text-4xl font-bold text-gray-800 leading-snug">
            You're not alone.<br />Be the first who see it!
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            Join the ride to our success.
          </p>
        </motion.div>

        {/* Right Side: Animated Play Button with Aura */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
          className="relative flex justify-center items-center"
        >
          {/* Aura Animation */}
          <div className="absolute w-32 h-32 rounded-full bg-emerald-400 blur-2xl opacity-50 animate-ping"></div>
          <motion.button
            onClick={() => setPlayVideo(true)}
            whileHover={{ scale: 1.12 }}
            animate={{ scale: [1, 1.06, 1], transition: { repeat: Infinity, duration: 2.2, ease: "easeInOut" } }}
            className="bg-emerald-500 hover:bg-emerald-600 text-white p-6 rounded-full shadow-2xl relative z-10"
            aria-label="Play Video"
          >
            <Play size={32} />
          </motion.button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {playVideo && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="relative bg-white rounded-xl overflow-hidden shadow-lg w-full max-w-3xl aspect-video"
            >
            <iframe  className="w-full h-full" src="https://www.youtube.com/embed/3d2OK-HHtkU" title="Neverita meme (911 version)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

              {/* Close Button */}
              <button
                onClick={() => setPlayVideo(false)}
                className="absolute top-2 right-2 bg-black bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-full z-10"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
