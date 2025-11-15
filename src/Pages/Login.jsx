import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { ReactTyped } from 'react-typed';
import logo from '../assets/profilepic.jpg';
import Swal from 'sweetalert2';

// FontAwesome Imports
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEye,
  faEyeSlash,
  faArrowRight,
  faArrowLeft,
  faUserCircle,
  faLock,
} from '@fortawesome/free-solid-svg-icons';

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut', staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost/portal-backend/Login.php', {
        email,
        password,
      });

      if (response.data.success) {
        const { role, userId } = response.data;
        localStorage.setItem('userId', userId);
        localStorage.setItem('role', role);

        await Swal.fire({
          icon: 'success',
          title: 'Login Successful',
          showConfirmButton: true,
          timer: 1500,
          timerProgressBar: true,
        });

        if (role === 'admin') {
          navigate('/admin');
        } else if (role === 'user') {
          navigate('/dashboard');
        }
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: response.data.message,
          confirmButtonColor: '#10b981', // emerald-500
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'An error occurred. Please try again.',
        confirmButtonColor: '#10b981',
      });
    }
  };

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedRole = localStorage.getItem('role');

    if (storedUserId) {
      if (storedRole === 'admin') navigate('/admin');
      else if (storedRole === 'user') navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-tr from-emerald-100 via-emerald-200 to-white relative overflow-hidden font-sans">
      {/* Animated Background SVG */}
      <motion.svg
        initial={{ y: 70, opacity: 0 }}
        animate={{ y: 0, opacity: 0.25 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        className="absolute bottom-0 left-0 w-full pointer-events-none select-none"
      >
        <path
          fill="#10b981" // emerald-500
          fillOpacity="0.15"
          d="M0,128L48,138.7C96,149,192,171,288,192C384,213,480,235,576,218.7C672,203,768,149,864,144C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </motion.svg>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 w-full max-w-5xl flex flex-col md:flex-row bg-white rounded-xl shadow-2xl overflow-hidden"
      >
        {/* Left Side */}
        <motion.div
          variants={itemVariants}
          className="hidden md:flex w-full md:w-1/2 p-10 bg-gradient-to-br from-emerald-400 to-emerald-600 flex-col items-center justify-center text-white select-none"
        >
          <Link to="/" className="mb-8">
            <motion.img
              whileHover={{ scale: 1.15, rotate: 5 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              src={logo}
              alt="Logo"
              className="w-48 rounded-full shadow-lg"
            />
          </Link>
          <h1 className="text-center text-xl lg:text-2xl font-semibold leading-relaxed mb-4 tracking-wide">
            B-Serve: A Web-App Based Information Management and Service Portal For San Roque, Santa Ana, Pampanga
          </h1>
          <ReactTyped
            className="text-center text-lg lg:text-xl italic font-light tracking-wide"
            strings={[
              'Online Management and Service Portal',
              'Manage Your Account Online',
              'Access Services with Ease',
            ]}
            typeSpeed={50}
            backSpeed={40}
            loop
          />
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          variants={itemVariants}
          className="w-full md:w-1/2 p-10 bg-white flex flex-col justify-center"
        >
          <motion.h2
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold text-emerald-700 mb-8 text-center tracking-wide"
          >
            Login
          </motion.h2>
          <p className="text-emerald-600 mb-12 text-center font-medium tracking-wide">
            Enter your account details
          </p>
          <form onSubmit={handleLogin}>
            <motion.div
              whileFocus={{ scale: 1.04, boxShadow: '0 0 8px rgba(16,185,129,0.5)' }}
              className="relative mb-6"
            >
              <label className="flex items-center gap-2 text-emerald-600 mb-2 font-semibold tracking-wide cursor-text">
                <FontAwesomeIcon icon={faUserCircle} className="text-emerald-500" />
                Email
              </label>
              <motion.input
                type="email"
                className="w-full border-b-2 border-gray-300 focus:border-emerald-500 transition-colors px-4 py-2 text-gray-700 placeholder-gray-400 focus:outline-none rounded-sm shadow-sm"
                placeholder="Enter your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
            </motion.div>

            <motion.div className="relative mb-8">
              <label className="flex items-center gap-2 text-emerald-600 mb-2 font-semibold tracking-wide cursor-text">
                <FontAwesomeIcon icon={faLock} className="text-emerald-500" />
                Password
              </label>
              <motion.input
                type={showPassword ? 'text' : 'password'}
                className="w-full border-b-2 border-gray-300 focus:border-emerald-500 transition-colors px-4 py-2 text-gray-700 placeholder-gray-400 focus:outline-none rounded-sm shadow-sm"
                placeholder="Enter your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
              <span
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-10 text-gray-500 cursor-pointer hover:text-emerald-600 transition-colors select-none"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} size="lg" />
              </span>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.07, boxShadow: '0 0 14px rgba(16,185,129,0.8)' }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-700 text-white font-semibold py-3 rounded-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-300 transition-all tracking-wide"
            >
              Login <FontAwesomeIcon icon={faArrowRight} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.07, boxShadow: '0 0 14px rgba(55,65,81,0.8)' }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => navigate('/')}
              className="mt-4 w-full flex justify-center items-center gap-2 bg-gradient-to-r from-gray-700 to-gray-900 text-white font-semibold py-3 rounded-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-gray-600 transition-all tracking-wide"
            >
              Go back to homepage <FontAwesomeIcon icon={faArrowLeft} />
            </motion.button>
          </form>

          <p className="text-emerald-700 mt-8 text-center tracking-wide font-semibold">
            No account yet?{' '}
            <Link to="/register" className="text-emerald-600 hover:underline hover:text-emerald-800 transition-colors">
              Register
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
