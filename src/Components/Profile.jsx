import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { toast } from 'react-toastify';

const Profile = () => {
  // State to store user details
  const [user, setUser] = useState({
    first_name: '',
    last_name: '',
    email: '',
    address: '',
    gender: '',
    birthday: '',
    citizenship: '',
    civil_status: '',
    birthplace: '',
    contact_number: '',
    password:'',
  });

  // State for toggling password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Function to handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  // Fetch user data on component mount
  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      axios
        .post('http://localhost/portal-backend/fetchProfile.php', { userId })
        .then((response) => {
          if (response.data.success) {
            setUser(response.data.user);
            console.log(response.data.user)
            
          }
        })
        .catch((error) => console.error('Error fetching user data:', error));
    }
  }, []);

  // Handle form submission to update user data
  const handleUpdateProfile = async (e) => {
    e.preventDefault(); // Prevent default form submission

    try {
      // Send updated user data to the backend
      const response = await axios.post(
        'http://localhost/portal-backend/updateProfile.php',
        user,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('Profile updated successfully!');
      } else {
        toast.error('Failed to update profile: ' + response.data.message);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('An error occurred while updating the profile.');
    }
  };

  // Disable fields if the status is 'verified'
  const isVerified = user.status === 'verified';

  return (
    <div className="bg-gray-100 flex justify-center items-center py-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-3xl p-8">
        {/* Profile Header Section */}
        <div className="mb-8">
          <div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-2">
              {user.first_name} {user.last_name}
            </h2>
            <span
              className={`px-3 py-1 text-sm font-semibold rounded-full relative ${
                user.status === 'verified'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : 'bg-red-100 text-red-800 border border-red-300'
              }`}
            >
              {user.status || 'Unverified'}
            </span>
          </div>
        </div>

        {/* Profile Information Form */}
        <form onSubmit={handleUpdateProfile}>
          <div className="space-y-6">
            {/* Name and Email Section */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="firstName"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="first_name"
                  value={user.first_name || ''}
                  onChange={handleChange}
                  disabled={isVerified}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="lastName"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="last_name"
                  value={user.last_name || ''}
                  onChange={handleChange}
                  disabled={isVerified}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            {/* Email and Password Section */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={user.email || ''}
                  onChange={handleChange}
                 
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={user.password || ''}
                    onChange={handleChange}
                   
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? (
                      <RemoveRedEyeOutlinedIcon />
                    ) : (
                      <VisibilityOffOutlinedIcon />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone and Gender Section */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="gender"
                >
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={user.gender || ''}
                  onChange={handleChange}
                  disabled={isVerified}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="birthday"
                >
                  Birthday
                </label>
                <input
                  type="date"
                  id="birthday"
                  name="birthday"
                  value={user.birthday || ''}
                  onChange={handleChange}
                  disabled={isVerified}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            {/* Address and Birthplace Section */}
            <div>
              <label
                className="block text-gray-700 text-sm font-medium mb-2"
                htmlFor="address"
              >
                Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={user.address || ''}
                onChange={handleChange}
                disabled={isVerified}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label
                className="block text-gray-700 text-sm font-medium mb-2"
                htmlFor="birthplace"
              >
                Birthplace
              </label>
              <input
                type="text"
                id="birthplace"
                name="birthplace"
                value={user.birthplace || ''}
                onChange={handleChange}
                disabled={isVerified}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Citizenship, Civil Status, Contact Number Section */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="citizenship"
                >
                  Citizenship
                </label>
                <input
                  type="text"
                  id="citizenship"
                  name="citizenship"
                  value={user.citizenship || ''}
                  onChange={handleChange}
                  disabled={isVerified}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="civil_status"
                >
                  Civil Status
                </label>
                <select
                  id="civil_status"
                  name="civil_status"
                  value={user.civil_status || ''}
                  onChange={handleChange}
                  disabled={isVerified}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                </select>
              </div>
              <div>
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="contact_number"
                >
                  Contact Number
                </label>
                <input
                  type="tel"
                  id="contact_number"
                  name="contact_number"
                  value={user.contact_number || ''}
                  onChange={handleChange}
                  disabled={isVerified}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Update Button */}
            <div className="mt-6">
              <button
                type="submit"
               
                className={`px-2  bg-emerald-600 text-white py-3 rounded-md hover:bg-emerald-700
                }`}
              >
                Update Profile
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
