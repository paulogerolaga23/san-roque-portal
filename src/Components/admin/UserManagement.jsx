import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
// Import framer-motion for animations
import { motion, AnimatePresence } from 'framer-motion';

// --- IMPORTED ICONS ---
import {
  CloseOutlined,
  VisibilityOutlined,
  ThumbDownOutlined,
  CheckCircleOutlineOutlined,
  EditOutlined,
  FactCheckOutlined,
  GroupOutlined,
  LoopOutlined,
  ErrorOutlineOutlined,
  ArrowBackIosOutlined,
  ArrowForwardIosOutlined,
  ZoomInOutlined,
} from '@mui/icons-material';

// --- HELPER COMPONENTS (DEFINED FIRST) ---

const SearchBar = ({ searchTerm, onSearchChange, activeTab }) => (
    // Responsive: Full-width on mobile, max-w-md and right-aligned on sm+
    <div className="mb-6 flex flex-col sm:flex-row sm:justify-end">
        <div className="relative w-full sm:max-w-md">
            <input
                type="text"
                placeholder={`Search ${activeTab === 'Verification' ? 'pending users' : 'all users'}...`}
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full p-3 pl-10 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300 shadow-md hover:shadow-lg focus:shadow-lg"
            />
            <ZoomInOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fontSize="small" />
        </div>
    </div>
);

// Animation: Added motion for tap effect
const IconButton = ({ onClick, icon, colorClass, label }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.90 }}
    className={`p-2 rounded-full transition-all duration-300 ease-in-out ${colorClass} hover:bg-opacity-20 transform hover:scale-110`}
    aria-label={label}
  >
    {icon}
  </motion.button>
);

const LoadingSpinner = () => (
  <div className="flex flex-col justify-center items-center h-64">
    <LoopOutlined className="text-emerald-500 text-6xl animate-spin" />
    <p className="mt-4 text-lg text-gray-600">Loading Users...</p>
  </div>
);

const ErrorMessage = ({ message }) => (
  <div className="flex flex-col justify-center items-center h-64 bg-red-50 p-8 rounded-lg">
    <ErrorOutlineOutlined className="text-red-500 text-6xl" />
    <p className="mt-4 text-lg text-red-700">An error occurred:</p>
    <p className="text-sm text-red-600">{message}</p>
  </div>
);

const FormInput = ({ label, name, value, onChange, type = 'text' }) => (
    <div className="flex-1">
        <label className="block text-emerald-800 text-sm font-semibold mb-2" htmlFor={name}>
            {label}
        </label>
        <input
            type={type}
            id={name}
            name={name}
            value={value || ''}
            onChange={onChange}
            className="w-full p-3 border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 ease-in-out"
        />
    </div>
);

const FormSelect = ({ label, name, value, onChange, children }) => (
    <div className="flex-1">
        <label className="block text-emerald-800 text-sm font-semibold mb-2" htmlFor={name}>
            {label}
        </label>
        <select
            id={name}
            name={name}
            value={value || ''}
            onChange={onChange}
            className="w-full p-3 border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-null focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 ease-in-out"
        >
            {children}
        </select>
    </div>
);


const CustomDataTable = ({ columns, data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const rowsPerPage = 10;

  // Reset page when the filtered data changes
  useEffect(() => {
      setCurrentPage(1);
  }, [data]);

  const sortedData = useMemo(() => {
    let sortableData = [...data];
    if (sortConfig.key && sortConfig.selector) {
      sortableData.sort((a, b) => {
        const aValue = sortConfig.selector(a);
        const bValue = sortConfig.selector(b);

        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'ascending'
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        } else {
          if (aValue < bValue) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
          }
          if (aValue > bValue) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
          }
        }
        return 0;
      });
    }
    return sortableData;
  }, [data, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / rowsPerPage));
  const currentRows = sortedData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const requestSort = (key, selector) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction, selector });
  };

  return (
    <div className="overflow-x-auto shadow-lg rounded-b-lg">
      <table className="w-full min-w-[700px]">
        <thead className="bg-emerald-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.name}
                className="px-6 py-4 text-left text-xs font-semibold text-emerald-900 uppercase tracking-wider"
              >
                {col.sortable ? (
                  <button
                    type="button"
                    className="flex items-center gap-2 transition-colors duration-200 hover:text-emerald-600"
                    onClick={() => requestSort(col.name, col.selector)}
                  >
                    {col.name}
                    <AnimatePresence>
                      {sortConfig.key === col.name && (
                        <motion.span
                          key={sortConfig.direction}
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                        >
                          {sortConfig.direction === 'ascending' ? '▲' : '▼'}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                ) : (
                  col.name
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {currentRows.length > 0 ? (
            currentRows.map((row, rowIndex) => (
              <motion.tr
                key={rowIndex}
                className="hover:bg-emerald-50/50 transition-colors duration-200"
                // Animation: Added slide-in from left
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: rowIndex * 0.05, ease: 'easeOut' }}
              >
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {col.cell ? col.cell(row) : (col.selector ? col.selector(row) : row[col.name.toLowerCase()])}
                  </td>
                ))}
              </motion.tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center py-10 text-gray-500">
                No data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      
      {/* Pagination Controls */}
      <div className="flex justify-between items-center px-6 py-3 bg-gray-50 border-t">
        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex gap-2">
          <motion.button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="px-3 py-2 text-sm font-medium text-gray-700 bg-white rounded-md border enabled:hover:bg-gray-100 disabled:opacity-40 transition-all duration-300 ease-in-out transform hover:scale-105"
            aria-label="Previous Page"
            whileTap={{ scale: 0.95 }}
          >
            <ArrowBackIosOutlined fontSize="small" />
          </motion.button>
          <motion.button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="px-3 py-2 text-sm font-medium text-gray-700 bg-white rounded-md border enabled:hover:bg-gray-100 disabled:opacity-40 transition-all duration-300 ease-in-out transform hover:scale-105"
            aria-label="Next Page"
            whileTap={{ scale: 0.95 }}
          >
            <ArrowForwardIosOutlined fontSize="small" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT DEFINITION ---
const UserManagement = () => {
  const [accounts, setAccounts] = useState([]); 
  const [otherAccounts, setOtherAccounts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showRejectConfirmation, setShowRejectConfirmation] = useState(false);
  const [activeTab, setActiveTab] = useState('Verification'); 
  const [isImageFullSize, setIsImageFullSize] = useState(false); 
  const [profileModal, setProfileModal] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState(''); // State for search input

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
    id: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault(); 
    try {
      const response = await axios.post(
        'http://localhost/portal-backend/editProfile.php',
        user,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('Profile updated successfully!');
        closeModal();
        // Refresh data using the new consolidated function
        fetchUsers(searchTerm, activeTab); 
      } else {
        toast.error('Failed to update profile: ' + response.data.message);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('An error occurred while updating the profile.');
    }
  };

  useEffect(() => {
    if (selectedUser) {
      setUser({
        first_name: selectedUser.first_name,
        last_name: selectedUser.last_name,
        address: selectedUser.address,
        gender: selectedUser.gender,
        birthday: selectedUser.birthday,
        citizenship: selectedUser.citizenship,
        civil_status: selectedUser.civil_status,
        birthplace: selectedUser.birthplace,
        contact_number: selectedUser.contact_number,
        id: selectedUser.id,
      });
    }
  }, [selectedUser]);

  // --- CONSOLIDATED FETCHING LOGIC (Using searchUser.php) ---
  const fetchUsers = async (term, currentTab) => {
    setLoading(true);
    setError(null);

    // Determine the status filter value for the PHP endpoint
    const statusFilter = currentTab === 'Verification' ? 'unverified' : 'other';

    try {
        // Fetch from the single search endpoint, passing status and search term
        const response = await axios.get(
            `http://localhost/portal-backend/searchUser.php?status_filter=${statusFilter}&search=${encodeURIComponent(term)}`
        );
        
        if (response.data.success) {
            // Update the correct state based on the current tab
            if (currentTab === 'Verification') {
                setAccounts(response.data.data);
            } else {
                setOtherAccounts(response.data.data);
            }
        } else {
            setError(response.data.message);
        }
    } catch (err) {
        setError('An error occurred while fetching user data.');
    } finally {
        setLoading(false);
    }
  };

  // Effect to trigger fetching data whenever the search term or tab changes
  useEffect(() => {
    fetchUsers(searchTerm, activeTab); 
  }, [searchTerm, activeTab]); 
  
  // --- END CONSOLIDATED FETCHING LOGIC ---

  const handleVerifyUser = async (userId) => {
    try {
      const response = await axios.post('http://localhost/portal-backend/verifyUser.php', { id: userId });
      if (response.data.success) {
        toast.success('Successfully Verified User');
        fetchUsers(searchTerm, activeTab); // Refresh data
        closeModal();
      } else {
        setError('Verification failed.');
        toast.error('Failed to verify user');
      }
    } catch (err) {
      setError('An error occurred during verification.');
    }
  };

  const handleRejectUser = async (userId) => {
    try {
      const response = await axios.post('http://localhost/portal-backend/rejectUser.php', { id: userId });
      if (response.data.success) {
        toast.success('Successfully Rejected User');
        fetchUsers(searchTerm, activeTab); // Refresh data
        closeModal();
      } else {
        setError('Rejection failed.');
        toast.error('Failed to reject user');
      }
    } catch (err) {
      setError('An error occurred during rejection.');
    }
  };

  // Columns for Verification Tab
  const columns = [
    { name: 'ID', selector: row => row.id, sortable: true },
    { name: 'First Name', selector: row => row.first_name, sortable: true },
    { name: 'Last Name', selector: row => row.last_name, sortable: true },
    { name: 'Address', selector: row => row.address, sortable: true },
    { name: 'Contact', selector: row => row.contact_number, sortable: true },
    {
      name: 'Actions',
      cell: row => (
        <div className="flex gap-2">
          <IconButton
            onClick={() => {
              setSelectedUser(row);
              setIsModalOpen(true);
            }}
            icon={<VisibilityOutlined fontSize="small" />}
            colorClass="text-emerald-600 hover:bg-emerald-100"
            label="View ID"
          />
          <IconButton
            onClick={() => {
              setSelectedUser(row);
              setShowRejectConfirmation(true);
            }}
            icon={<ThumbDownOutlined fontSize="small" />}
            colorClass="text-red-600 hover:bg-red-100"
            label="Reject User"
          />
        </div>
      ),
    },
  ];

  // Columns for Other Tab
  const otherColumns = [
    { name: 'ID', selector: row => row.id, sortable: true },
    { name: 'First Name', selector: row => row.first_name, sortable: true },
    { name: 'Last Name', selector: row => row.last_name, sortable: true },
    { 
      name: 'Status', 
      selector: row => row.status, 
      sortable: true, 
      cell: row => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          row.status === 'verified' ? 'bg-green-100 text-green-800' :
          row.status === 'rejected' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      )
    },
    { name: 'Address', selector: row => row.address, sortable: true },
    { name: 'Contact', selector: row => row.contact_number, sortable: true },
    {
      name: 'Actions',
      cell: row => (
        <IconButton
          onClick={() => {
            setSelectedUser(row);
            setProfileModal(true);
          }}
          icon={<EditOutlined fontSize="small" />}
          colorClass="text-emerald-600 hover:bg-emerald-100"
          label="Open Details"
        />
      ),
    },
  ];

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
    setShowConfirmation(false);
    setShowRejectConfirmation(false);
    setIsImageFullSize(false); 
    setProfileModal(false);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    // Data refresh is handled by the useEffect watching `activeTab`
  };
  
  const modalOverlayVariants = {
    hidden: { opacity: 0 },
    // Animation: Added backdrop-blur for smoother look
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.3, ease: 'easeIn' } },
  };

  return (
    // Fullscreen: Changed background to white and removed padding
    <div className="min-h-screen bg-white">
      <motion.div 
        // Fullscreen: Added padding here instead
        className="w-full max-w-7xl mx-auto p-4 sm:p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-900 mb-8 drop-shadow-sm">
          User Management
        </h1>

        {/* --- SEARCH BAR --- */}
        <SearchBar 
            searchTerm={searchTerm} 
            onSearchChange={setSearchTerm} 
            activeTab={activeTab} 
        />
        {/* --- END SEARCH BAR --- */}

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-300 mb-6">
          <motion.button
            onClick={() => handleTabChange('Verification')}
            // Animation: Added hover/tap animations
            className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium ${
              activeTab === 'Verification'
                ? 'text-emerald-600'
                : 'text-gray-500 hover:text-emerald-500'
            } transition-all duration-300 ease-in-out`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FactCheckOutlined fontSize="small" />
            Verification
            {activeTab === 'Verification' && (
              <motion.div
                className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-emerald-600"
                layoutId="underline"
              />
            )}
          </motion.button>
          <motion.button
            onClick={() => handleTabChange('Other')}
            // Animation: Added hover/tap animations
            className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium ${
              activeTab === 'Other'
                ? 'text-emerald-600'
                : 'text-gray-500 hover:text-emerald-500'
            } transition-all duration-300 ease-in-out`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <GroupOutlined fontSize="small" />
            Other Users
            {activeTab === 'Other' && (
              <motion.div
                className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-emerald-600"
                layoutId="underline"
              />
            )}
          </motion.button>
        </div>

        {/* Tab Content */}
        <div className="bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-200 transition-all duration-300 ease-in-out hover:shadow-emerald-100">
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'Verification' && (
                  <CustomDataTable
                    columns={columns}
                    data={accounts}
                  />
                )}
                {activeTab === 'Other' && (
                  <CustomDataTable
                    columns={otherColumns}
                    data={otherAccounts}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {/* Modal for displaying user image (Verification View) */}
        {isModalOpen && selectedUser && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeModal}
          >
            <motion.div
              className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md relative"
              variants={modalVariants}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-all duration-300 transform hover:scale-110 hover:rotate-90"
                onClick={closeModal}
              >
                <CloseOutlined />
              </button>
              <h2 className="text-2xl font-bold text-emerald-900 mb-6 text-center">
                User Verification
              </h2>
              <div className="flex flex-col items-center bg-gray-50 border border-gray-300 rounded-lg p-6">
                {selectedUser.file_path ? (
                  <div className="relative group">
                    <img
                      src={selectedUser.file_path}
                      alt="User ID"
                      className="w-full max-w-xs h-auto border-2 rounded-md mb-4 shadow-lg transition-all duration-300 cursor-pointer"
                    />
                    <div 
                      className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex justify-center items-center transition-all duration-300 cursor-pointer rounded-md"
                      onClick={() => setIsImageFullSize(true)}
                    >
                      <ZoomInOutlined className="text-white text-5xl opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" />
                    </div>
                  </div>
                ) : (
                  <div className="w-full max-w-xs h-48 bg-gray-200 rounded-md mb-4 flex items-center justify-center">
                    <p className="text-gray-500">No ID uploaded</p>
                  </div>
                )}
                <div className="text-center text-lg text-gray-800 font-semibold mb-6">
                  {selectedUser.first_name} {selectedUser.last_name}
                </div>
                <div className="flex gap-4 justify-center mt-2">
                  <motion.button
                    className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-md font-medium hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-400/50"
                    onClick={() => setShowConfirmation(true)}
                    whileTap={{ scale: 0.95 }}
                  >
                    <CheckCircleOutlineOutlined fontSize="small" />
                    Verify
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Modal for editing profile */}
        {profileModal && selectedUser && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeModal}
          >
            <motion.div
              className="bg-white shadow-xl rounded-lg w-full max-w-3xl relative max-h-[90vh] flex flex-col"
              variants={modalVariants}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-emerald-50 z-10 p-6 border-b border-emerald-200 flex justify-between items-center rounded-t-lg">
                <h2 className="text-2xl font-semibold text-emerald-900">
                  User Details
                </h2>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-all duration-300 transform hover:scale-110 hover:rotate-90"
                >
                  <CloseOutlined />
                </button>
              </div>

              {/* Profile Information Form */}
              <form onSubmit={handleUpdateProfile} className="p-6 overflow-y-auto">
                <div className="space-y-6">
                  {/* Name Section */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput label="First Name" name="first_name" value={user.first_name} onChange={handleChange} />
                    <FormInput label="Last Name" name="last_name" value={user.last_name} onChange={handleChange} />
                  </div>

                  {/* Gender and Birthday Section */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormSelect label="Gender" name="gender" value={user.gender} onChange={handleChange}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </FormSelect>
                    <FormInput label="Birthday" name="birthday" value={user.birthday} onChange={handleChange} type="date" />
                  </div>

                  <FormInput label="Address" name="address" value={user.address} onChange={handleChange} />
                  <FormInput label="Birthplace" name="birthplace" value={user.birthplace} onChange={handleChange} />
                  <FormInput label="Citizenship" name="citizenship" value={user.citizenship} onChange={handleChange} />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormSelect label="Civil Status" name="civil_status" value={user.civil_status} onChange={handleChange}>
                      <option value="">Select Status</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Divorced">Divorced</option>
                    </FormSelect>
                    <FormInput label="Contact Number" name="contact_number" value={user.contact_number} onChange={handleChange} type="tel" />
                  </div>
                </div>
                
                {/* Modal Footer */}
                <div className="flex flex-wrap gap-4 pt-6 mt-6 border-t border-gray-200">
                  <motion.button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-md font-medium hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-400/50"
                    whileTap={{ scale: 0.95 }}
                  >
                    <EditOutlined fontSize="small" />
                    Update User
                  </motion.button>
                  {/* Only show Verify if user is not already verified */}
                  {selectedUser?.status !== 'verified' && (
                    <motion.button
                      type="button"
                      className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-400/50"
                      onClick={() => {
                        setShowConfirmation(true);
                        setProfileModal(false); 
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <CheckCircleOutlineOutlined fontSize="small" />
                      Verify User
                    </motion.button>
                  )}
                    <motion.button
                    type="button"
                    className="px-6 py-2 bg-gray-500 text-white rounded-md font-medium hover:bg-gray-600 transition-all duration-300 transform hover:scale-105 sm:ml-auto"
                    onClick={closeModal}
                    whileTap={{ scale: 0.95 }}
                  >
                    Cancel
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* Full-size image modal */}
        {isImageFullSize && selectedUser?.file_path && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            onClick={() => setIsImageFullSize(false)}
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <button
              className="absolute top-4 right-4 text-white font-bold text-4xl cursor-pointer p-2 transition-transform duration-300 hover:scale-110 hover:rotate-90"
              onClick={() => setIsImageFullSize(false)}
            >
              &times;
            </button>
            <motion.img
              src={selectedUser.file_path}
              alt="Full Size ID"
              className="w-auto h-auto max-w-[90vw] max-h-[90vh] object-contain shadow-2xl rounded-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}

        {/* Confirmation Modals (Verify & Reject) */}
        {(showConfirmation || showRejectConfirmation) && selectedUser && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeModal}
          >
            <motion.div
              className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm"
              variants={modalVariants}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-emerald-900 mb-4 text-center">
                {showConfirmation ? 'Verify User' : 'Reject User'}
              </h2>
              <p className="text-center text-gray-600 mb-8">
                Are you sure you want to {showConfirmation ? 'verify' : 'reject'} user **{selectedUser.first_name} {selectedUser.last_name}**?
              </p>
              <div className="flex gap-4 justify-center">
                <motion.button
                  onClick={showConfirmation ? () => handleVerifyUser(selectedUser.id) : () => handleRejectUser(selectedUser.id)}
                  className={`flex items-center gap-2 px-6 py-2 rounded-md font-medium text-white transition-all duration-300 transform hover:scale-105 shadow-lg ${
                    showConfirmation 
                    ? 'bg-emerald-600 hover:bg-emerald-700 hover:shadow-emerald-400/50' 
                    : 'bg-red-600 hover:bg-red-700 hover:shadow-red-400/50'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  {showConfirmation ? <CheckCircleOutlineOutlined fontSize="small" /> : <ThumbDownOutlined fontSize="small" />}
                  Yes, {showConfirmation ? 'Verify' : 'Reject'}
                </motion.button>
                <motion.button
                  onClick={closeModal}
                  className="px-6 py-2 bg-gray-500 text-white rounded-md font-medium hover:bg-gray-600 transition-all duration-300 transform hover:scale-105"
                  whileTap={{ scale: 0.95 }}
                >
                  No, Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserManagement;