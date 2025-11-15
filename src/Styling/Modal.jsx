import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimesCircle } from '@fortawesome/free-solid-svg-icons';

export default function Modal({ isOpen, onClose, title, description }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex justify-center items-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] max-w-md mx-auto relative overflow-hidden"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-4 text-gray-400 hover:text-red-500 transition duration-300 text-xl focus:outline-none"
              aria-label="Close"
            >
              <FontAwesomeIcon icon={faTimesCircle} />
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold text-gray-800 mb-3">{title}</h2>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
