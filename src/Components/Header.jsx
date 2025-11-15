import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import logo from '../assets/pnglogo.png';
import logoLight from '../assets/pnglogo.png';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  {
    name: 'Services',
    dropdown: true,
    subLinks: [
      { name: 'Certificates', to: '/certificaterequest' },
    ],
  },
  { name: 'News', to: '/news' },
  { name: 'FAQs', to: '/Faq' },
];


const HEADER_HEIGHT = 56;
const ANNOUNCEMENT_HEIGHT = 40;

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const toggleUserDropdown = () => setIsUserDropdownOpen((prev) => !prev);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const logout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
    setUser(null);
    setIsUserDropdownOpen(false);
    setIsMobileMenuOpen(false);
    navigate('/login');
  };

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      axios
        .post('http://localhost/portal-backend/getUser.php', { userId })
        .then((res) => {
          if (res.data.success) setUser(res.data.user);
        })
        .catch((err) => console.error('Error fetching user data:', err));
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown if click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsUserDropdownOpen(false);
      }
    };
    if (isUserDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserDropdownOpen]);

  const logoLink = () => {
    if (user) return user.role === 'admin' ? '/admin' : '/dashboard';
    return '/';
  };

  const handleNavClick = () => setIsMobileMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 shadow-md transition-all duration-500">
      {/* Announcement bar */}
      <div
        className={`w-full bg-gradient-to-r from-emerald-600 to-emerald-400 text-white font-medium flex justify-between items-center px-4 sm:px-6 overflow-hidden`}
        style={{
          height: ANNOUNCEMENT_HEIGHT,
          transform: scrolled ? `translateY(-${ANNOUNCEMENT_HEIGHT}px)` : 'translateY(0)',
          opacity: scrolled ? 0 : 1,
          transition:
            'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          zIndex: 70,
        }}
      >
        <div className="absolute left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-xs md:text-sm">
          <span>
            Open Hours of Barangay San Roque:{' '}
            <span className="font-semibold">Mon - Fri, 8:00 am - 6:00 pm</span>
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <a
            href="https://www.facebook.com/derpcoffee"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-200 transition duration-200"
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988h-2.54v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.462h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33V21.88C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Main header */}
      <div
        className={`flex justify-between items-center px-4 sm:px-6 transition-colors duration-500 ease-in-out
          ${scrolled ? 'bg-emerald-600 text-white shadow-lg' : 'bg-white text-gray-700'}`}
        style={{
          top: scrolled ? 0 : ANNOUNCEMENT_HEIGHT,
          position: 'fixed',
          width: '100%',
          paddingTop: scrolled ? '0.25rem' : '0.5rem',
          paddingBottom: scrolled ? '0.25rem' : '0.5rem',
          transition:
            'top 0.6s cubic-bezier(0.4, 0, 0.2, 1), padding 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 60,
        }}
      >
        {/* Logo */}
        <Link to={logoLink()} onClick={() => setIsMobileMenuOpen(false)}>
          <img
            src={scrolled ? logoLight : logo}
            alt="Logo"
            className="h-14 transition-transform duration-700 ease-in-out hover:rotate-3 hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-8 font-semibold text-base items-center relative">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              {!link.dropdown ? (
                <Link
                  to={link.to}
                  className={`relative group transition-colors duration-300 ${scrolled ? 'text-white' : 'text-gray-700'
                    }`}
                  onClick={handleNavClick}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-emerald-300 transition-all duration-300 group-hover:w-full" />
                </Link>
              ) : (
                <div className="relative group">
                  <button
                    className={`flex items-center gap-1 cursor-pointer font-semibold transition-colors duration-300 ${scrolled ? 'text-white' : 'text-gray-700'
                      }`}
                  >
                    {link.name}
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform -translate-y-2 transition-all duration-300 z-50">
                    {link.subLinks.map((sub) => (
                      <Link
                        key={sub.name}
                        to={sub.to}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-100"
                        onClick={handleNavClick}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Verified badge */}
          {user && (
            <div
              className={`relative flex items-center gap-2 ml-6 px-3 py-1 text-xs font-semibold rounded-full shadow select-none
                ${user.status === 'verified'
                  ? 'bg-green-100 text-green-700 border border-green-400 hover:bg-green-200'
                  : 'bg-red-100 text-red-700 border border-red-400 hover:bg-red-200'
                }
              `}
              title={
                user.status !== 'verified'
                  ? 'Contact barangay for verification'
                  : undefined
              }
            >
              {user.status || 'Unverified'}
            </div>
          )}

          {/* User info + dropdown */}
          {user ? (
            <div className="ml-6 relative" ref={dropdownRef}>
              <button
                onClick={toggleUserDropdown}
                className={`flex items-center gap-2 font-semibold focus:outline-none ${scrolled ? 'text-white' : 'text-gray-700'
                  }`}
                aria-haspopup="true"
                aria-expanded={isUserDropdownOpen}
                aria-controls="user-dropdown"
              >
                <AccountCircleOutlinedIcon />
                <span>
                  {user.first_name} {user.last_name}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${isUserDropdownOpen ? 'rotate-180' : ''
                    }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isUserDropdownOpen && (
                <div
                  id="user-dropdown"
                  role="menu"
                  className={`absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-2 z-50 ${scrolled ? 'text-gray-800' : 'text-gray-700'
                    }`}
                >
                  <Link
                    to="/dashboard"
                    onClick={() => setIsUserDropdownOpen(false)}
                    className="block w-full text-left px-4 py-2 hover:bg-emerald-100 transition"
                    role="menuitem"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 hover:bg-emerald-100 transition"
                    role="menuitem"
                  >
                    Logout
                  </button>
                </div>
              )}

            </div>
          ) : (
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
              <button
                className={`ml-6 px-5 py-2 font-medium rounded-full border shadow transition-colors duration-300 ${scrolled
                    ? 'bg-white text-emerald-600 border-white hover:bg-emerald-100 hover:text-emerald-700'
                    : 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700 hover:border-emerald-800'
                  }`}
              >
                Login
              </button>
            </Link>
          )}
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center gap-4">
          {user ? (
            <>
              <div className="relative group hidden sm:block">
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full shadow cursor-pointer transition duration-300 ${user.status === 'verified'
                      ? 'bg-green-100 text-green-700 border border-green-400 hover:bg-green-200'
                      : 'bg-red-100 text-red-700 border border-red-400 hover:bg-red-200'
                    }`}
                >
                  {user.status || 'Unverified'}
                </span>
                {user.status !== 'verified' && (
                  <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-black text-white text-xs px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                    Contact barangay for verification
                  </span>
                )}
              </div>

              <div
                onClick={toggleMobileMenu}
                className="flex items-center gap-2 cursor-pointer hover:text-emerald-300 transition-colors duration-300 select-none"
              >
                <p className="font-semibold text-sm hidden sm:block">
                  {user.first_name} {user.last_name}
                </p>
                <AccountCircleOutlinedIcon className="text-current hover:scale-110 transition-transform duration-300" />
              </div>
            </>
          ) : (
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
              <button
                className={`px-5 py-2 font-medium rounded-full border shadow transition-colors duration-300 ${scrolled
                    ? 'bg-white text-emerald-600 border-white hover:bg-emerald-100 hover:text-emerald-700'
                    : 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700 hover:border-emerald-800'
                  }`}
              >
                Login
              </button>
            </Link>
          )}

          {/* Hamburger menu icon */}
          <button
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            className="text-current focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <CloseIcon fontSize="large" />
            ) : (
              <MenuIcon fontSize="large" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation menu */}
      <div
        className={`fixed left-0 w-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 md:hidden
          ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}
        style={{
          top: scrolled ? HEADER_HEIGHT : HEADER_HEIGHT + ANNOUNCEMENT_HEIGHT,
        }}
      >
        <nav className="flex flex-col p-4 space-y-4 font-semibold text-gray-700">
          {navLinks.map((link) => (
            <div key={link.name}>
              {!link.dropdown ? (
                <Link
                  to={link.to}
                  onClick={handleNavClick}
                  className="block px-2 py-2 rounded hover:bg-emerald-100 transition"
                >
                  {link.name}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                    className="w-full text-left px-2 py-2 rounded hover:bg-emerald-100 transition flex justify-between items-center"
                  >
                    <span>{link.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${isServicesDropdownOpen ? 'rotate-180' : ''
                        }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isServicesDropdownOpen && (
                    <div className="pl-4">
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.to}
                          onClick={handleNavClick}
                          className="block px-2 py-2 rounded hover:bg-emerald-100 transition text-sm"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}


          {user && (
            <>
              <Link
                to="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block mt-2 px-4 py-2 rounded bg-emerald-100 text-emerald-700 font-semibold hover:bg-emerald-200 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                }}
                className="mt-2 px-4 py-2 rounded bg-red-100 text-red-700 font-semibold hover:bg-red-200 transition"
              >
                Logout
              </button>
            </>
          )}

        </nav>
      </div>
    </header>
  );
};

export default Header;
