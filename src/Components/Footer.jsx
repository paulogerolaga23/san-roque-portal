import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    
    <footer className="bg-gradient-to-r from-slate-100 to-slate-200 py-10 animate-fade-in shadow-lg">
      <div className="mx-auto px-6 max-w-6xl">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h4 className="text-xl font-semibold mb-3 text-gray-900">About Barangay Portal</h4>
            <p className="text-sm text-gray-700 leading-relaxed transition-opacity duration-300 hover:opacity-80">
              Barangay San Roque is committed to serving the community with honesty, transparency,
              and dedication to improving the lives of its residents.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h4 className="text-xl font-semibold mb-3 text-gray-900">Quick Links</h4>
            <ul className="space-y-3">
              {["About Us", "Services", "Contact Us", "News and Announcements"].map((text, index) => (
                <li key={index}>
                  <a
                    href={`/${text.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-gray-700 relative group transition-all duration-300 hover:text-gray-900"
                  >
                    {text}
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gray-900 transition-all duration-500 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h4 className="text-xl font-semibold mb-3 text-gray-900">Contact Information</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                { icon: "fas fa-map-marker-alt", text: "Barangay Hall, San Roque, Sta Ana, Pampanga" },
                { icon: "fas fa-phone", text: "+63 912 345 6789" },
                { icon: "fas fa-envelope", text: "info@barangaysanroque.ph" },
                { icon: "fas fa-clock", text: "Office Hours: Mon - Fri, 8:00 AM - 5:00 PM" },
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center transition-transform duration-300 hover:translate-x-2"
                >
                  <i className={`${item.icon} mr-3 text-gray-700`}></i>
                  {item.text}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.hr
          className="border-gray-300 my-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          {/* Copyright */}
          <p className="text-sm text-gray-500 mb-4 md:mb-0 transition-opacity duration-300 hover:opacity-70">
            © {new Date().getFullYear()} Barangay San Roque. All rights reserved.
          </p>

          {/* Social Media Links */}
          <div className="flex space-x-6">
            {[
              { icon: "fab fa-facebook-f", link: "https://facebook.com" },
              { icon: "fab fa-twitter", link: "https://twitter.com" },
              { icon: "fab fa-instagram", link: "https://instagram.com" },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-900 transition-transform duration-300 transform hover:scale-110"
                whileHover={{ y: -5 }}
              >
                <i className={item.icon}></i> {item.link.split("//")[1].split(".")[0]}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
