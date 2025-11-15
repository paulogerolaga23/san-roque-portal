import React, { useEffect, useState } from 'react';
import { ArrowBack, ArrowForward, Refresh } from '@mui/icons-material';
import { HiCalendar, HiClock, HiLocationMarker, HiSpeakerphone } from 'react-icons/hi';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import bannerImage from '../assets/brgyhall.jpg';

const DailyNews = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const fetchAnnouncements = async () => {
    setRefreshing(true);
    try {
      const response = await fetch('http://localhost/portal-backend/events.php');
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Failed to load announcements');
      }

      setAnnouncements(data.events);
      Swal.fire({
        icon: 'success',
        title: 'Refreshed!',
        text: 'Announcements successfully updated.',
        timer: 1500,
        showConfirmButton: false,
        position: 'top-end',
        toast: true,
        timerProgressBar: true,
      });
    } catch (err) {
      setError(err.message);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Failed to refresh announcements!',
        position: 'top-end',
        toast: true,
        timer: 2500,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const today = new Date().toISOString().split('T')[0];

  const upcomingEvents = announcements.filter((event) => event.event_date >= today);
  const recentEvents = announcements
    .filter((event) => event.event_date < today)
    .sort((a, b) => new Date(b.event_date) - new Date(a.event_date));

  const totalPages = Math.ceil(upcomingEvents.length / itemsPerPage);
  const currentEvents = upcomingEvents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    hover: { scale: 1.05, boxShadow: '0 10px 20px rgba(0,0,0,0.15)', transition: { duration: 0.3 } },
  };

  const buttonVariants = {
    hover: { scale: 1.2, backgroundColor: '#065f46', transition: { duration: 0.3 } },
    tap: { scale: 0.9 },
  };

  return (
    <div className="min-h-screen bg-emerald-50 p-6">
      {/* HEADER */}
      <div
        className="relative h-[40vh] md:h-[60vh] bg-cover bg-center rounded-xl overflow-hidden shadow-lg"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: 'spring', stiffness: 120 }}
            className="text-white text-4xl md:text-6xl font-bold tracking-widest"
            whileHover={{ scale: 1.1, rotate: [0, 5, -5, 5, 0] }}
          >
            Daily <span className="text-emerald-400">News</span>
          </motion.h1>
        </div>
      </div>

      {/* ANNOUNCEMENTS */}
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-10 relative">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold text-emerald-600 flex items-center gap-2">
            <HiSpeakerphone className="text-emerald-500" /> Upcoming Announcements
          </h2>
          <motion.button
            onClick={fetchAnnouncements}
            disabled={refreshing}
            className="flex items-center gap-2 text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded transition disabled:opacity-50"
            whileHover={!refreshing ? { scale: 1.1 } : {}}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={refreshing ? { rotate: 360 } : { rotate: 0 }}
              transition={refreshing ? { duration: 1, ease: 'linear', repeat: 1 } : { duration: 0 }}
            >
              <Refresh />
            </motion.div>
            {!refreshing && 'Refresh'}
          </motion.button>
        </div>
        <hr />

        <div className="mt-4">
          {loading ? (
            <p className="text-center text-gray-600 animate-pulse">Loading events...</p>
          ) : error ? (
            <p className="text-red-500 text-center">{error}</p>
          ) : currentEvents.length === 0 ? (
            <p className="text-center text-gray-500">No upcoming announcements.</p>
          ) : (
            <motion.div layout>
              {currentEvents.map((event) => (
                <motion.div
                  layout
                  key={event.id}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className="bg-slate-100 rounded-lg mb-4 cursor-pointer"
                >
                  <div className="bg-emerald-500 rounded-t-lg p-2">
                    <h3 className="text-white font-semibold text-sm">{event.event_title}</h3>
                  </div>
                  <div className="p-3 text-sm text-gray-700 space-y-1">
                    <p className="flex items-center gap-1">
                      <HiCalendar /> {event.event_date}
                    </p>
                    <p className="flex items-center gap-1">
                      <HiClock /> {event.start_time} - {event.end_time}
                    </p>
                    <p className="flex items-center gap-1">
                      <HiLocationMarker /> {event.event_place}
                    </p>
                    <p className="mt-2">{event.event_details}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* PAGINATION */}
        {upcomingEvents.length > 0 && (
          <div className="flex gap-4 justify-end mt-4">
            <motion.button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className={`p-2 rounded-full bg-slate-600 text-white hover:bg-slate-800 transition ${
                currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              variants={buttonVariants}
              whileHover={currentPage !== 1 ? 'hover' : ''}
              whileTap="tap"
            >
              <ArrowBack />
            </motion.button>
            <motion.button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-full bg-slate-600 text-white hover:bg-slate-800 transition ${
                currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              variants={buttonVariants}
              whileHover={currentPage !== totalPages ? 'hover' : ''}
              whileTap="tap"
            >
              <ArrowForward />
            </motion.button>
          </div>
        )}
      </div>

      {/* RECENT ANNOUNCEMENTS */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-10"
      >
        <h2 className="text-xl font-bold text-gray-700 mb-2 flex items-center gap-2">
          <HiClock className="text-gray-500" /> Recent Announcements
        </h2>
        <hr />
        <div className="mt-4">
          {recentEvents.length === 0 ? (
            <p className="text-center text-gray-500">No past announcements found.</p>
          ) : (
            recentEvents.map((event) => (
              <motion.div
                key={event.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                className="bg-gray-100 shadow rounded-lg mb-4 cursor-pointer"
              >
                <div className="bg-gray-500 rounded-t-lg p-2">
                  <h3 className="text-white font-semibold text-sm">{event.event_title}</h3>
                </div>
                <div className="p-3 text-sm text-gray-700 space-y-1">
                  <p className="flex items-center gap-1">
                    <HiCalendar /> {event.event_date}
                  </p>
                  <p className="flex items-center gap-1">
                    <HiClock /> {event.start_time} - {event.end_time}
                  </p>
                  <p className="flex items-center gap-1">
                    <HiLocationMarker /> {event.event_place}
                  </p>
                  <p className="mt-2">{event.event_details}</p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default DailyNews;
