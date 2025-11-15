import React, { useState } from 'react';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import logo from '../assets/logo.png';

const AuthComponent = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const toggleForm = () => {
    setIsLogin((prev) => !prev);
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="h-screen flex">
      {/* Left Side (Logo and Info) */}
      <div
        className={`w-full lg:w-1/2 relative transition-transform duration-500 ${
          isLogin ? 'order-1' : 'order-2'
        }`}
      >
        <div className="absolute inset-0 bg-indigo-950"></div>
        <div className="relative z-10 w-1/2 mx-auto flex flex-col items-center justify-center h-full">
          <h1 className="text-white text-xl lg:text-5xl">Parian e-Service:</h1>
          <p className="text-white text-sm lg:text-3xl">
            Online Account Management and Service Portal
          </p>
          <img src={logo} alt="Logo" className="w-1/2 lg:w-full mt-4" />
        </div>
      </div>

      {/* Right Side (Auth Forms) */}
      <div
        className={`w-full lg:w-1/2 flex items-center justify-center p-4 transition-transform duration-500 ${
          isLogin ? 'order-2' : 'order-1'
        }`}
      >
        <div className="bg-white p-6 sm:p-10 rounded-lg shadow-lg w-full sm:w-3/4">
          <div className="flex items-start flex-col mb-10">
            <h2 className="text-3xl font-bold text-gray-700 text-center">
              {isLogin ? 'Login' : 'Register'}
            </h2>
            <p className="text-gray-600">
              {isLogin ? 'Enter your account details' : 'Create your account'}
            </p>
          </div>
          <form id={isLogin ? 'loginForm' : 'registerForm'}>
            {!isLogin && (
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div>
                  <label className="block text-gray-600 mb-2" htmlFor="firstName">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-2 border-b border-gray-300 rounded-none focus:outline-none focus:ring-0 focus:border-indigo-800"
                    placeholder="Enter your first name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-600 mb-2" htmlFor="lastName">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-2 border-b border-gray-300 rounded-none focus:outline-none focus:ring-0 focus:border-indigo-800"
                    placeholder="Enter your last name"
                    required
                  />
                </div>
              </div>
            )}
            <div className="mb-4">
              <label className="block text-gray-600 mb-2">
                {isLogin ? 'Email' : 'Enter your Email'}
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border-b border-gray-300 rounded-none focus:outline-none focus:ring-0 focus:border-indigo-800"
                placeholder={isLogin ? 'Enter your Email' : 'Enter your Email'}
                required
              />
            </div>
            <div className="mb-6 relative">
              <label className="block text-gray-600 mb-2">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full px-4 py-2 border-b border-gray-300 rounded-none focus:outline-none focus:ring-0 focus:border-indigo-800"
                placeholder="Enter your password"
                required
              />
              <span
                className="absolute right-3 top-10 cursor-pointer text-gray-500"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? (
                  <VisibilityOffOutlinedIcon />
                ) : (
                  <RemoveRedEyeOutlinedIcon />
                )}
              </span>
            </div>
            {!isLogin && (
              <div className="mb-4">
                <label className="block text-gray-600 mb-2">Birthday</label>
                <div className="flex justify-between gap-4">
                  <div className="w-1/3">
                    <select className="w-full px-4 py-2 border border-neutral-950 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="">Month</option>
                      <option value="1">January</option>
                      <option value="2">February</option>
                    </select>
                  </div>
                  <div className="w-1/3">
                    <select className="w-full px-4 py-2 border border-neutral-950 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="">Day</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                    </select>
                  </div>
                  <div className="w-1/3">
                    <select className="w-full px-4 py-2 border border-neutral-950 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="">Year</option>
                      <option value="2023">2023</option>
                      <option value="2022">2022</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
            <button
              type="submit"
              className="w-full bg-indigo-950 text-white font-bold py-2 rounded-md hover:bg-indigo-800 transition"
            >
              {isLogin ? 'Login' : 'Register'}
            </button>
          </form>
          <p className="text-gray-600 text-center mt-2">
            {isLogin ? (
              <>
                No account yet? Click here{' '}
                <span onClick={toggleForm} className="text-blue-500 cursor-pointer">
                  Register
                </span>
              </>
            ) : (
              <>
                Already have an account? Click here{' '}
                <span onClick={toggleForm} className="text-blue-500 cursor-pointer">
                  Login
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthComponent;
