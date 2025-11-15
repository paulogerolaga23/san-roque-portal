import React, { useState, useEffect } from 'react';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import logo from '../assets/profilepic.jpg';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ReactTyped } from "react-typed";
import axios from 'axios';

const Register = () => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    house_number: "",
    barangay: "San Roque", // fixed default
    city_municipality: "Sta.Ana", // fixed default
    province: "Pampanga", // fixed default
    zip_code: "",
    age: '',
    gender: '',
    birthday: '',
    file: null,
    citizenship: '',
    civilStatus: '',
    birthplace: '',
    contactNumber: '',
    purok: '', // Added purok field
  });

  const [errors, setErrors] = useState({});
  const [filePreview, setFilePreview] = useState(null);

  const togglePasswordVisibility = () => setShowPassword(prev => !prev);

  const calculateAge = (birthdayStr) => {
    if (!birthdayStr) return '';
    
    // Check for a valid date object before calculation
    const birthDate = new Date(birthdayStr);
    if (isNaN(birthDate.getTime())) return '';
    
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  // Centralized input handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
    
    // If birthday changes, update age immediately
    if (name === 'birthday') {
      const age = calculateAge(value);
      
      // Update age field directly in the state
      setFormData(prev => ({ 
          ...prev, 
          age: age === '' ? '' : age 
      }));

      // Validation for age (must be 12 or older)
      if (age !== '' && age < 12) {
          setErrors(prev => ({ ...prev, age: 'Age must be at least 12' }));
      } else {
          setErrors(prev => ({ ...prev, age: '' }));
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({ ...prev, file }));
    setErrors(prev => ({ ...prev, file: '' }));
  };

  useEffect(() => {
    if (formData.file) {
      const url = URL.createObjectURL(formData.file);
      setFilePreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setFilePreview(null);
    }
  }, [formData.file]);

  const validateFields = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'First Name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last Name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email format';
      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (formData.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters long";
      } else if (!/[A-Z]/.test(formData.password)) {
        newErrors.password = "Password must contain at least one uppercase letter";
      } else if (!/[!@#$%^&*(),.?\":{}|<>]/.test(formData.password)) {
        newErrors.password = "Password must contain at least one special character";
      }
    }
    if (step === 2) {
      if (!formData.house_number.trim())
        newErrors.house_number = 'House Number / Lot / Block is required';

      // ZIP Code validation
      if (formData.zip_code && !/^\d{4}$/.test(formData.zip_code))
        newErrors.zip_code = 'ZIP Code must be 4 digits';
        
      // Age validation: checks against state that was updated by handleInputChange
      if (!formData.age || formData.age < 12) newErrors.age = 'Age must be at least 12';
      if (!formData.birthday) newErrors.birthday = 'Birthday is required';
      if (!formData.citizenship.trim()) newErrors.citizenship = 'Citizenship is required';
      if (!formData.civilStatus) newErrors.civilStatus = 'Civil Status is required';
      if (!formData.birthplace.trim()) newErrors.birthplace = 'Birthplace is required';
      if (!formData.contactNumber.match(/^0[0-9]{10}$/)) newErrors.contactNumber = 'Contact number must be 11 digits and start with 0';
      if (!formData.purok) newErrors.purok = 'Purok is required';
    }
    if (step === 3) {
      if (!formData.gender) newErrors.gender = 'Gender is required';
      if (!formData.file) newErrors.file = 'File is required';
    }
    return newErrors;
  };

  const handleNext = () => {
    const newErrors = validateFields();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      if (step === 3) {
        handleSubmit();
      } else {
        setStep(prev => prev + 1);
      }
    } else {
      toast.error('Please fix errors before proceeding.');
    }
  };

  const handlePrevious = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const data = new FormData();
    for (const key in formData) {
      if (key === 'file' && formData[key]) {
        data.append(key, formData[key], formData[key].name);
      } else {
        data.append(key, formData[key]);
      }
    }
    try {
      // NOTE: Path updated from 'Register.php' to 'saveRegister.php' in similar systems,
      // but keeping 'Register.php' as per your original code.
      const response = await axios.post('http://localhost/portal-backend/Register.php', data); 
      console.log('Response:', response.data); // Debug response
      if (response.data && response.data.success) {
        toast.success("Registration successful!");
        navigate('/login');
      } else {
        toast.error("Registration failed: " + (response.data?.message || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error("An error occurred during registration.");
    } finally {
      setIsSubmitting(false);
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

  const passwordStrength = (password) => {
    if (!password) return { label: '', color: '' };
    if (password.length < 6) return { label: 'Weak', color: 'text-red-500' };
    if (password.match(/[A-Z]/) && password.match(/[0-9]/) && password.length >= 8) return { label: 'Strong', color: 'text-green-600' };
    return { label: 'Medium', color: 'text-orange-500' };
  };

  const strength = passwordStrength(formData.password);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-50 to-green-100 p-6">
      <div className="max-w-5xl w-full flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Left side */}
        <div className="hidden md:flex flex-col items-center justify-center w-1/2 bg-emerald-600 p-12">
          <Link to="/">
            <img src={logo} alt="Logo" className="w-40 rounded-full shadow-lg mb-6" />
          </Link>
          <h1 className="text-white text-center text-xl lg:text-2xl font-semibold mb-4">
            B-Serve: A Web-App Based Information Management and Service Portal For San Roque, Santa Ana, Pampanga
          </h1>
          <ReactTyped
            className="text-white text-center text-lg lg:text-xl"
            strings={["Online Account Management and Service Portal", "Register to Access Services", "Experience Seamless Management"]}
            typeSpeed={40}
            backSpeed={50}
            loop
          />
        </div>

        {/* Right side form */}
        <div className="w-full md:w-1/2 p-10 sm:p-14">
          <h2 className="text-gray-800 text-3xl font-bold text-center mb-8">Register</h2>

          {/* Progress bar */}
          <div className="flex justify-between mb-8">
            {[1, 2, 3].map(s => (
              <div
                key={s}
                className={`flex-1 mx-1 h-2 rounded-full transition-all duration-500 ease-in-out
                  ${step === s ? 'bg-emerald-500 scale-110' : step > s ? 'bg-emerald-700' : 'bg-gray-300'}`}
              />
            ))}
          </div>

          <form id="registerForm" onSubmit={e => e.preventDefault()}>
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                        ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.firstName && <p className="mt-1 text-red-500 text-sm">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                        ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.lastName && <p className="mt-1 text-red-500 text-sm">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                      ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.email && <p className="mt-1 text-red-500 text-sm">{errors.email}</p>}
                </div>

                <div className="mb-2 relative">
                  <label className="block mb-1 font-medium text-gray-700">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                      ${errors.password ? "border-red-500" : "border-gray-300"}`}
                    placeholder="Enter your password"
                  />
                  <span
                    onClick={togglePasswordVisibility}
                    className="absolute right-3 top-9 cursor-pointer text-gray-500 hover:text-emerald-600 transition"
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <VisibilityOffOutlinedIcon /> : <RemoveRedEyeOutlinedIcon />}
                  </span>
                </div>

                {/* Password requirements section */}
                {formData.password && (
                  <div className="mb-4 text-sm">
                    <p className="font-semibold text-gray-700 mb-1">Password must contain:</p>
                    <ul className="space-y-1">
                      <li className={formData.password.length >= 8 ? "text-green-600" : "text-red-500"}>
                        {formData.password.length >= 8 ? "✅" : "❌"} At least 8 characters
                      </li>
                      <li className={/[A-Z]/.test(formData.password) ? "text-green-600" : "text-red-500"}>
                        {/[A-Z]/.test(formData.password) ? "✅" : "❌"} At least one uppercase letter
                      </li>
                      <li className={/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? "text-green-600" : "text-red-500"}>
                        {/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? "✅" : "❌"} At least one special character
                      </li>
                    </ul>
                  </div>
                )}

                {errors.password && <p className="text-red-500 text-sm mb-6">{errors.password}</p>}
              </>
            )}

            {step === 2 && (
              <>
                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">
                    House Number / Lot / Block
                  </label>
                  <input
                    type="text"
                    name="house_number"
                    value={formData.house_number || ""}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                      ${errors.house_number ? "border-red-500" : "border-gray-300"}`}
                  />
                  {errors.house_number && (
                    <p className="mt-1 text-red-500 text-sm">{errors.house_number}</p>
                  )}
                </div>

                {/* Barangay */}
                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">Barangay</label>
                  <input
                    type="text"
                    name="barangay"
                    value="San Roque"
                    readOnly
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-700"
                  />
                </div>

                {/* City / Municipality */}
                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">
                    City / Municipality
                  </label>
                  <input
                    type="text"
                    name="city_municipality"
                    value="Sta.Ana"
                    readOnly
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-700"
                  />
                </div>

                {/* Province */}
                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">Province</label>
                  <input
                    type="text"
                    name="province"
                    value="Pampanga"
                    readOnly
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-700"
                  />
                </div>

                {/* ZIP Code (Optional) */}
                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">
                    ZIP Code (Optional)
                  </label>
                  <input
                    type="text"
                    name="zip_code"
                    value={formData.zip_code || ""}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition border-gray-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Birthday</label>
                    <input
                      type="date"
                      name="birthday"
                      value={formData.birthday}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                        ${errors.birthday ? 'border-red-500' : 'border-gray-300'}`}
                      max={new Date().toISOString().split('T')[0]}
                    />
                    {errors.birthday && <p className="mt-1 text-red-500 text-sm">{errors.birthday}</p>}
                  </div>
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      readOnly
                      // REMOVED 'bg-gray-100 cursor-not-allowed' from class list to allow click styling if needed, 
                      // but kept readOnly and added explicit styling for clarity
                      className={`w-full px-4 py-2 rounded-lg border bg-gray-100 border-gray-300 cursor-not-allowed`} 
                    />
                    {errors.age && <p className="mt-1 text-red-500 text-sm">{errors.age}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Citizenship</label>
                    <input
                      type="text"
                      name="citizenship"
                      value={formData.citizenship}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                        ${errors.citizenship ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.citizenship && <p className="mt-1 text-red-500 text-sm">{errors.citizenship}</p>}
                  </div>
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Civil Status</label>
                    <select
                      name="civilStatus"
                      value={formData.civilStatus}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                        ${errors.civilStatus ? 'border-red-500' : 'border-gray-300'}`}
                    >
                      <option value="">Select status</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Widowed">Widowed</option>
                      <option value="Separated">Separated</option>
                    </select>
                    {errors.civilStatus && <p className="mt-1 text-red-500 text-sm">{errors.civilStatus}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Birthplace</label>
                    <input
                      type="text"
                      name="birthplace"
                      value={formData.birthplace}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                        ${errors.birthplace ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.birthplace && <p className="mt-1 text-red-500 text-sm">{errors.birthplace}</p>}
                  </div>
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Contact Number</label>
                    <input
                      type="text"
                      name="contactNumber"
                      maxLength={11}
                      value={formData.contactNumber}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                        ${errors.contactNumber ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="e.g. 09171234567"
                    />
                    {errors.contactNumber && <p className="mt-1 text-red-500 text-sm">{errors.contactNumber}</p>}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">Purok</label>
                  <select
                    name="purok"
                    value={formData.purok}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                      ${errors.purok ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Select Purok</option>
                    <option value="Purok 1">Purok 1</option>
                    <option value="Purok 2">Purok 2</option>
                    <option value="Purok 3">Purok 3</option>
                    <option value="Purok 4">Purok 4</option>
                    <option value="Purok 5">Purok 5</option>
                  </select>
                  {errors.purok && <p className="mt-1 text-red-500 text-sm">{errors.purok}</p>}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                      ${errors.gender ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <p className="mt-1 text-red-500 text-sm">{errors.gender}</p>}
                </div>

                <div className="mb-6">
                  <label className="block mb-1 font-medium text-gray-700">Upload File</label>
                  <input
                    type="file"
                    name="file"
                    onChange={handleFileChange}
                    className={`w-full rounded-lg border p-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 transition
                      ${errors.file ? 'border-red-500' : 'border-gray-300'}`}
                    accept="image/*"
                  />
                  {errors.file && <p className="mt-1 text-red-500 text-sm">{errors.file}</p>}
                  {filePreview && (
                    <img
                      src={filePreview}
                      alt="Preview"
                      className="mt-4 w-full h-auto rounded-lg border border-emerald-300 shadow-md object-contain"
                    />
                  )}
                </div>
              </>
            )}

            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-6 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold transition"
                  disabled={isSubmitting}
                >
                  Previous
                </button>
              )}
              <button
                type="button"
                onClick={handleNext}
                className={`ml-auto px-6 py-2 rounded-lg font-semibold text-white transition
                  ${isSubmitting ? 'bg-emerald-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (step === 3 ? 'Submitting...' : 'Loading...') : step === 3 ? 'Submit' : 'Next'}
              </button>
            </div>
          </form>

          <p className="text-center mt-6 text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-600 font-semibold hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
