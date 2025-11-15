import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import TaskOutlinedIcon from '@mui/icons-material/TaskOutlined';
import NoteAddOutlinedIcon from '@mui/icons-material/NoteAddOutlined';
import DataTable from 'react-data-table-component';
import { ArrowBack, ArrowForward } from '@mui/icons-material';

import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';

import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';

// chat support
import ChatSupport from "../Pages/ChatSupport";
// suggestions
import Suggestions from "../Pages/Suggestion";
import DocumentList from "../Styling/DocumentsList";
import BarangayStaffs from "../Styling/BarangayStaffs";
import JoinUsNow from "../Styling/JoinUsNow";
import Faq from "../Styling/Faq";
import BarangayMap from "../Styling/BarangayMap";
import AboutUs from "../Styling/AboutUs";
import WeatherDisplay from "../Styling/WeatherDisplay";
import Instructions from "../Styling/Instructions";


import Narrator from "../Styling/Narrator";
import AnimatedSlider from "../Styling/AnimatedSlider";


import axios from 'axios';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { motion } from "framer-motion";

//images
import one from '../assets/brgyhall.jpg';
import two from '../assets/church.jpg';
import three from '../assets/1.jpg';
import heroPng from "../assets/pnglogo.png";
import kap from '../assets/defaultprofile.jpg';



import stock1 from '../assets/stock1.jpg';
import stock2 from '../assets/stock2.jpg';
import stock3 from '../assets/stock3.jpg';
import stock4 from '../assets/stock4.jpg';



import ConstructionIcon from "@mui/icons-material/Construction";
import ParkIcon from "@mui/icons-material/Park";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import { DialogActions } from '@mui/material';

// Next Arrow Component
const NextArrow = ({ onClick }) => {


  return (
    <div
      className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white bg-black/30 rounded-full p-3 opacity-70 hover:opacity-100 transition duration-300 cursor-pointer z-10"
      onClick={onClick}
    >
      <KeyboardArrowRightIcon size={20} />
    </div>
  );
};

// Prev Arrow Component
const PrevArrow = ({ onClick }) => {
  return (
    <div
      className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white bg-black/30 rounded-full p-3 opacity-70 hover:opacity-100 transition duration-300 cursor-pointer z-10"
      onClick={onClick}
    >
      <KeyboardArrowLeftIcon size={20} />
    </div>
  );
};


const navLinks = [
  { name: 'About', to: '/About' },
  // Add more if needed
];

// Homepage Component
const Homepage = () => {
  const navigate = useNavigate();
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [validationCode, setValidationCode] = useState('');
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [events, setEvents] = useState([]);

  const [fullname, setFullName] = useState(null);
  const [docType, setDocType] = useState(null);
  const [purpose, setPurpose] = useState(null);

  const [currentPage, setCurrentPage] = useState(1); // Track the current page
  const eventsPerPage = 2; // Number of events per page

  //pagination logic
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(events.length / eventsPerPage);


  const handleLearnMore = () => {
    const aboutLink = navLinks.find(link => link.name === 'About');
    if (aboutLink) {
      navigate(aboutLink.to);
    }
  };


  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prevPage => prevPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prevPage => prevPage - 1);
    }
  };

  const handleInputChange = (e) => {
    setValidationCode(e.target.value);
  };

  const handleValidateDocument = async () => {
    try {
      const response = await axios.post('http://localhost/portal-backend/validateDocument.php', {
        documentID: validationCode
      });

      setStatus(response.data.status);

      setMessage(response.data.message);
      setFullName(response.data.user.first_name + ' ' + response.data.user.last_name);
      setDocType(response.data.document.file_type);
      setPurpose(response.data.document.purpose);
      setShowModal(true); // Show the modal on response
    } catch (error) {
      console.error("Error validating document:", error);
      setStatus("error");

      setShowModal(true);
    }
  };

  const fetchReports = async () => {

    try {
      const response = await axios.get('http://localhost/portal-backend/getDocuments.php');
      if (response.data.success) {
        setDocs(response.data.data);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('An error occurred while fetching accounts.');
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost/portal-backend/events.php');
      if (response.data.success) {
        setEvents(response.data.events);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('An error occurred while fetching events.');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchReports();
    fetchEvents();
  }, []); // Only run once on mount

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000, // slower to give time to appreciate the slide
    speed: 1500,         // smoother transition duration
    cssEase: "ease-in-out", // smoother easing function
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    pauseOnHover: false, // optional: keep autoplay smooth even when hovered
  };

  const slideVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const columns = [
    { name: 'Request ID', selector: row => row.id, sortable: true },
    { name: 'Document Type', selector: row => row.file_type, sortable: true },
    { name: 'Date of Request', selector: row => row.date_requested, sortable: true },
    {
      name: 'Status',
      selector: row => row.status,
      cell: row => {
        let badgeColor = '';
        let statusText = '';

        // Apply different styles based on the status value
        if (row.status === 'pending') {
          badgeColor = 'bg-yellow-500 text-white';
          statusText = 'Pending';
        } else if (row.status === 'completed') {
          badgeColor = 'bg-green-500 text-white';
          statusText = 'Completed';
        } else if (row.status === 'rejected') {
          badgeColor = 'bg-red-500 text-white';
          statusText = 'Rejected';
        }

        return (
          <span className={`px-3 py-1 rounded-full text-sm ${badgeColor}`}>
            {statusText}
          </span>
        );
      },
      sortable: true,
    },
  ];



  return (

    <div className="min-h-screen relative overflow-hidden">

      <motion.svg
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute left-0 bottom-0 w-full h-full z-0 pointer-events-none"
      >
        <motion.path
          fill="#00cba9"
          fillOpacity="0.2"
          d="M0,160L48,170.7C96,181,192,203,288,192C384,181,480,139,576,144C672,149,768,203,864,202.7C960,203,1056,149,1152,144C1248,139,1344,181,1392,202.7L1440,224L1440,320L0,320Z"
          animate={{
            d: [
              "M0,160L48,170.7C96,181,192,203,288,192C384,181,480,139,576,144C672,149,768,203,864,202.7C960,203,1056,149,1152,144C1248,139,1344,181,1392,202.7L1440,224L1440,320L0,320Z",
              "M0,140L48,150C96,160,192,190,288,180C384,170,480,130,576,140C672,150,768,190,864,180C960,170,1056,130,1152,120C1248,110,1344,150,1392,180L1440,200L1440,320L0,320Z",
              "M0,160L48,170.7C96,181,192,203,288,192C384,181,480,139,576,144C672,149,768,203,864,202.7C960,203,1056,149,1152,144C1248,139,1344,181,1392,202.7L1440,224L1440,320L0,320Z",
            ],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
        />
      </motion.svg>

      <div
        className="w-full overflow-hidden relative z-10 pt-16"
        style={{ marginTop: '50px' }}
      >

        {/* Hero Banner and Contents */}
        <div className="relative w-full h-screen max-w-full mx-auto px-6 md:px-12 py-16 overflow-hidden bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900">
          {/* Slider behind hero content */}
          <div className="absolute inset-0 z-0">
            <Slider {...settings} className="w-full h-full">
              {[one, two, three].map((src, i) => (
                <div key={i}>
                  <img
                    className="w-full h-screen object-cover rounded-lg transition-transform duration-700 ease-in-out hover:scale-105"
                    src={src}
                    alt={`Slide ${i + 1}`}
                  />
                </div>
              ))}
            </Slider>
            {/* Overlay for better text visibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
          </div>

          {/* Hero content on top */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full max-w-7xl mx-auto">
            {/* Left side: Hero content */}
            <div className="w-full md:w-1/2 pr-0 md:pr-12 text-white space-y-6 px-4 md:px-0 text-center md:text-left">
              <p className="text-sm sm:text-base max-w-lg opacity-90 leading-relaxed">
                Discover The District
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight transform transition-transform duration-1000 hover:scale-105 hover:text-emerald-400">
                Barangay <br /> San Roque
              </h1>
              <p className="text-lg sm:text-xl max-w-lg opacity-90 leading-relaxed">
                The most exciting district of Sta Ana, Pampanga, get your opportunity to move forward together.
              </p>
              <button
                onClick={handleLearnMore}
                className="bg-emerald-600 px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:bg-emerald-700 hover:scale-105 transform transition duration-300 ease-in-out"
                aria-label="Learn More"
              >
                Learn More
              </button>
            </div>

            {/* Right side: Hero PNG image */}
            <div className="w-full md:w-1/2 flex justify-center mt-12 md:mt-0">
              <img
                src={heroPng}
                alt="Hero"
                className="w-[280px] sm:w-[350px] md:w-[450px] h-auto drop-shadow-2xl transition-transform duration-700 ease-in-out hover:scale-110 hover:rotate-3"
              />
            </div>
          </div>
        </div>




        <div className="grid grid-cols-1 lg:flex mt-10 gap-4 rounded-2xl mb-6 transition-all duration-300 ease-in-out">
          {/* Request Section */}
          <div className='bg-white w-full lg:w-2/3 h-auto rounded-2xl'>
            <div className='h-auto w-auto bg-slate-50 m-4 rounded-lg px-2'>
              <h1 className='p-2 text-2xl font-semibold'>Portal Overview</h1>
              <hr />
              <p className='p-2 text-sm'>The Barangay Portal is an innovative web-based platform designed to streamline and digitalize the process of requesting, managing, and issuing essential barangay documents. It eliminates the need for residents to visit the barangay hall physically for document requests, making services more accessible, efficient, and transparent.</p>
              <h1 className='p-2 text-2xl font-semibold'>Available Files for Request</h1>
              <hr />
              <p className='p-2 text-sm'>Tap on a document to see more details or to request it.</p>

              <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
                {/* Render the Document List */}
                <DocumentList />
              </div>
              <h1 className='p-2 text-2xl font-semibold'>Barangay Location</h1>
              <div className="">
                <BarangayMap />
              </div>
            </div>
          </div>


          {/* Contact Section */}
          
          <div className="bg-white w-full lg:w-1/3 h-auto p-4 top-16 animate-fade-in rounded-2xl">
           

 <div className="">
              <Suggestions />
            </div>


            <div className="bg-slate-50 p-4 rounded-lg mt-2 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl animate-fade-in">
              <h1 className="mb-2 text-xl font-semibold text-gray-800">Contact Us:</h1>

              {/* Contact Info */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={kap}
                    alt="Avatar"
                    className="rounded-full w-14 h-14 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute bottom-0 right-0 bg-green-500 w-3 h-3 rounded-full border border-white animate-pulse"></div>
                </div>
                <div>
                  <h1 className="font-semibold text-gray-900 transition-transform duration-300 hover:translate-x-1">
                    Hon. Leonel C. Pogi JR
                  </h1>
                  <p className="text-sm text-gray-500">Barangay Captain</p>
                </div>
              </div>

              {/* Contact Details */}
              <div className="mt-4 grid grid-rows-2 gap-2">
                <a
                  href="tel:+639994567743"
                  className="text-sm text-emerald-600 font-semibold transition-all duration-300 hover:text-emerald-800 hover:scale-105 hover:underline"
                >
                  (+63) 999-456-7743
                </a>
                <a
                  href="mailto:Brgysample@email.com"
                  className="text-sm text-sky-800 font-semibold transition-all duration-300 hover:text-sky-900 hover:scale-105 hover:underline"
                >
                  Brgysample@email.com
                </a>
              </div>
            </div>


            <div className="bg-slate-50 mt-4 p-4 rounded-lg">
              <h1 className="mb-2 text-xl font-semibold">Announcements:</h1>
              <hr />
              <div className="mt-4">
                {loading ? (
                  <p>Loading events...</p>
                ) : error ? (
                  <p>{error}</p>
                ) : (
                  <div>
                    {currentEvents.map((event) => (
                      <div className="bg-white shadow-md rounded-lg mb-4" key={event.id}>
                        <div className="bg-red-500 rounded-t-lg p-2">
                          <h2 className="text-sm font-semibold text-white">
                            {event.event_title}
                          </h2>
                        </div>
                        <div className="p-2">
                          <p className="text-gray-600">Date: {event.event_date}</p>
                          <p className="text-gray-600">
                            Time: {event.start_time} - {event.end_time}
                          </p>
                          <p className="text-gray-600">Location: {event.event_place}</p>
                          <p className="mt-2">{event.event_details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-4 justify-end mt-4">
                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className={`${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                    } p-2 bg-slate-600 text-white rounded-full hover:bg-slate-800 transition`}
                >
                  <ArrowBack />
                </button>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className={`${currentPage === totalPages
                    ? 'opacity-50 cursor-not-allowed'
                    : 'cursor-pointer'
                    } p-2 bg-slate-600 text-white rounded-full hover:bg-slate-800 transition`}
                >
                  <ArrowForward />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Instruction Section */}
        <div className="">
          <Instructions />
        </div>
        <div className="">
          <WeatherDisplay />
        </div>
        <div className="">
          <AboutUs />

        </div>


        {/* Project Highlights */}
        <section className="bg-gradient-to-r from-emerald-300 via-emerald-100 to-emerald-300 py-20 relative overflow-hidden">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-emerald-700 font-semibold text-sm uppercase tracking-wider animate-pulse">
                Our Community Projects
              </p>
              <h2
                className="
    text-4xl lg:text-6xl font-extrabold
    text-gray-900 bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-700
    bg-clip-text text-transparent animate-gradient-x
    leading-snug pb-2
  "
              >
                Barangay Project Highlights
              </h2>

            </div>

            {/* Project 1 */}
            <div className="flex flex-col lg:flex-row items-center mb-20 animate-fadeInUp">
              <img
                src={stock1}
                alt="Road Project"
                className="w-full lg:w-1/2 rounded-2xl shadow-xl transform transition duration-700 hover:scale-105 hover:shadow-2xl hover:rotate-1"
              />
              <div className="mt-8 lg:mt-0 lg:ml-16 text-center lg:text-left">
                <h3 className="text-3xl font-extrabold text-gray-900 mb-3 group cursor-pointer relative inline-block transition-colors duration-500 hover:text-emerald-700">
                  Road Rehabilitation
                  <span className="absolute left-0 bottom-0 w-full h-1 bg-emerald-600 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 rounded"></span>
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed tracking-wide">
                  Upgraded and repaired several inner roads to ensure safer transportation for all residents.
                </p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="flex flex-col-reverse lg:flex-row items-center mb-20 animate-fadeInUp animation-delay-200">
              <div className="mt-8 lg:mt-0 lg:mr-16 text-center lg:text-left">
                <h3 className="text-3xl font-extrabold text-gray-900 mb-3 group cursor-pointer relative inline-block transition-colors duration-500 hover:text-emerald-700">
                  New Barangay Health Center
                  <span className="absolute left-0 bottom-0 w-full h-1 bg-emerald-600 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 rounded"></span>
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed tracking-wide">
                  A newly built health center equipped with consultation rooms, dental chairs, and a pharmacy.
                </p>
              </div>
              <img
                src={stock2}
                alt="Health Center"
                className="w-full lg:w-1/2 rounded-2xl shadow-xl transform transition duration-700 hover:scale-105 hover:shadow-2xl hover:-rotate-1"
              />
            </div>

            {/* Project 3 */}
            <div className="flex flex-col lg:flex-row items-center mb-20 animate-fadeInUp animation-delay-400">
              <img
                src={stock3}
                alt="Eco Park"
                className="w-full lg:w-1/2 rounded-2xl shadow-xl transform transition duration-700 hover:scale-105 hover:shadow-2xl hover:rotate-1"
              />
              <div className="mt-8 lg:mt-0 lg:ml-16 text-center lg:text-left">
                <h3 className="text-3xl font-extrabold text-gray-900 mb-3 group cursor-pointer relative inline-block transition-colors duration-500 hover:text-emerald-700">
                  Community Eco-Park
                  <span className="absolute left-0 bottom-0 w-full h-1 bg-emerald-600 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 rounded"></span>
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed tracking-wide">
                  Developed a green park with native trees, benches, and solar-powered lights for family relaxation.
                </p>
              </div>
            </div>

            {/* Project 4 */}
            <div className="flex flex-col-reverse lg:flex-row items-center animate-fadeInUp animation-delay-600">
              <div className="mt-8 lg:mt-0 lg:mr-16 text-center lg:text-left">
                <h3 className="text-3xl font-extrabold text-gray-900 mb-3 group cursor-pointer relative inline-block transition-colors duration-500 hover:text-emerald-700">
                  Youth Learning Hub
                  <span className="absolute left-0 bottom-0 w-full h-1 bg-emerald-600 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 rounded"></span>
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed tracking-wide">
                  A center with free internet access, computers, and study rooms to help students and out-of-school youth.
                </p>
              </div>
              <img
                src={stock4}
                alt="Youth Hub"
                className="w-full lg:w-1/2 rounded-2xl shadow-xl transform transition duration-700 hover:scale-105 hover:shadow-2xl hover:-rotate-1"
              />
            </div>
          </div>

          {/* Custom animations */}
          <style>{`
    @keyframes fadeInUp {
      0% {
        opacity: 0;
        transform: translateY(30px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fadeInUp {
      animation: fadeInUp 1s ease forwards;
    }
    .animation-delay-200 {
      animation-delay: 0.2s;
    }
    .animation-delay-400 {
      animation-delay: 0.4s;
    }
    .animation-delay-600 {
      animation-delay: 0.6s;
    }
    @keyframes gradient-x {
      0% {
        background-position: 0% 50%;
      }
      50% {
        background-position: 100% 50%;
      }
      100% {
        background-position: 0% 50%;
      }
    }
    .animate-gradient-x {
      background-size: 200% 200%;
      animation: gradient-x 5s ease infinite;
    }
  `}</style>
        </section>
       
        <div className="">
          <BarangayStaffs />
        </div>

        <div className="">
          <JoinUsNow />
        </div>

        <div className="">
          <Faq />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-10">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <div className="text-center">
              {status === "found" && message && (
                <div>
                  {message === 'The document is valid and requested by a verified user.' && (
                    <div>
                      <h1 className="text-green-600 text-5xl">
                        <VerifiedOutlinedIcon style={{ fontSize: '48px' }} />
                      </h1>
                      <p className="text-green-600 text-lg font-semibold">{message}</p>
                      {/* Document Information */}
                      <div className="bg-white rounded-lg mt-2 shadow-lg w-[400px] p-6 relative border-2 border-gray-300">
                        <div className="flex flex-col items-center">

                          {/* User Details */}
                          <div className="text-center">
                            <h2 className="text-sm text-gray-400">Document Details</h2>
                          </div>

                          {/* ID-like Display */}
                          <div className="mt-4 w-full bg-gray-100 p-4 rounded-lg">
                            <div className="flex justify-between">
                              <span className="font-medium text-gray-600">Requested By: </span>
                              <span className="font-sm text-gray-600">{fullname}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-gray-600">File Type:</span>
                              <span className="font-sm text-gray-600">{docType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-gray-600">Purpose:</span>
                              <span className="font-sm text-gray-600">{purpose}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {message === 'The document is requested using the portal however the account is not yet verified by the system.' && (
                    <div>
                      <h1 className="text-yellow-600 text-5xl">
                        <WarningAmberOutlinedIcon style={{ fontSize: '48px' }} />
                      </h1>

                      <p className="text-yellow-600 text-lg font-semibold">{message}</p>

                      {/* Document Information */}
                      <div className="bg-white rounded-lg mt-2 shadow-lg w-[400px] p-6 relative border-2 border-gray-300">
                        <div className="flex flex-col items-center">

                          {/* User Details */}
                          <div className="text-center">
                            <h2 className="text-sm text-gray-400">Document Details</h2>
                          </div>

                          {/* ID-like Display */}
                          <div className="mt-4 w-full bg-gray-100 p-4 rounded-lg">
                            <div className="flex justify-between">
                              <span className="font-medium text-gray-600">Requested By: </span>
                              <span className="font-sm text-gray-600">{fullname}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-gray-600">File Type:</span>
                              <span className="font-sm text-gray-600">{docType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium text-gray-600">Purpose:</span>
                              <span className="font-sm text-gray-600">{purpose}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-left text-yellow-600 text-sm font-sm">Please reach out to the Barangay for further validation of this Document. Contact Number: 09994567743</p>
                    </div>
                  )}
                </div>
              )}
              {status === "not_found" && (
                <div>
                  <h1 className="text-red-600 text-5xl">
                    <ErrorOutlineOutlinedIcon style={{ fontSize: '48px' }} />
                  </h1>
                  <p className="text-red-600 text-lg font-semibold">No document found; This document is not valid.</p>
                </div>
              )}
              {status === "error" && (
                <div>
                  <h1 className="text-red-600 text-5xl">
                    <ErrorOutlineOutlinedIcon style={{ fontSize: '48px' }} />
                  </h1>
                  <p className="text-red-600 text-lg font-semibold">{message}</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-800 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Homepage;
