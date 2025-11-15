import React, { useState, useEffect } from 'react';
import logo from '../assets/pnglogo.png';
import captain from "../assets/captain.png";

import axios from 'axios';
import { toast } from 'react-toastify';

// DOCX TEMPLATING LIBRARIES (Retained but not used in the final form logic)
import { saveAs } from 'file-saver';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

// --- UPDATED HELPER FUNCTION TO CALCULATE AGE (Copied from Clearance.jsx) ---
const calculateAge = (birthday) => {
    // Return '' if birthday is null/empty or unparsable
    if (!birthday) return ''; 
    
    const birthDate = new Date(birthday);
    
    // CRITICAL CHECK: If the Date object is invalid (e.g., date string unparsable)
    if (isNaN(birthDate.getTime())) {
        return ''; // Return '' instead of "N/A"
    }
    
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    // Ensure age is returned as a string
    return age.toString(); 
};
// --------------------------------------------

const IndigencyPage = () => {
    const [activeTab, setActiveTab] = useState('self'); 

    // Main user info states
    const [user, setUser] = useState(null);
    const [fullName, setFullName] = useState('');
    const [address, setAddress] = useState('');
    const [age, setAge] = useState(''); 
    const [purpose, setPurpose] = useState(''); 
    
    // Other requester form states
    const [otherName, setOtherName] = useState('');
    const [otherAddress, setOtherAddress] = useState('');
    const [otherAge, setOtherAge] = useState('');
    const [otherPurpose, setOtherPurpose] = useState('');

    const [currentDate, setCurrentDate] = useState('');
    const [qrValue, setQrValue] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    // Format the day with suffix (UNCHANGED)
    const formatDay = (day) => {
        if (day >= 11 && day <= 13) return `${day}th`;
        const lastDigit = day % 10;
        switch (lastDigit) {
            case 1: return `${day}st`;
            case 2: return `${day}nd`;
            case 3: return `${day}rd`;
            default: return `${day}th`;
        }
    };

    // Set current date and QR code once on mount (UNCHANGED)
    useEffect(() => {
        const date = new Date();
        const formattedDate = `${formatDay(date.getDate())} ${date.toLocaleString('default', { month: 'long' })} ${date.getFullYear()}`;
        setCurrentDate(formattedDate);

        const uniqueId = `Certificate Validation ID-${Date.now()}`;
        setQrValue(uniqueId);
    }, []);

    // --- FETCH AND DATA BINDING LOGIC ---
    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (userId) {
            // NOTE: Using 'userId' as the key to match the Clearance.jsx payload structure
            axios.post('http://localhost/portal-backend/getUser.php', { userId }) 
                .then(response => {
                    if (response.data.success && response.data.user) {
                        const u = response.data.user;
                        setUser(u);
                        
                        setFullName(`${u.first_name || ''} ${u.last_name || ''}`);
                        
                        const addressParts = [
                            u.house_number, u.purok, u.barangay, u.city_municipality, u.province, u.zip_code
                        ].filter(part => part && part.trim() !== '').join(', ');

                        setAddress(addressParts);
                        
                        // Age is set via the helper (returns '' if missing/invalid)
                        setAge(calculateAge(u.birthday));
                    } else {
                        toast.error('Failed to fetch user data.');
                    }
                })
                .catch(() => toast.error('Error fetching user data.'));
        }
    }, []);

    // Handlers
    const handlePurposeChange = (e) => setPurpose(e.target.value);
    const handleSelfAgeChange = (e) => setAge(e.target.value); 
    const handleTabChange = (tab) => setActiveTab(tab);

    // --- Handle self-request submission to the backend (Age sanitation logic copied) ---
    const handleSelfRequestForm = async () => {
        if (!fullName || !address) {
            toast.error('User profile data is incomplete. Cannot submit request.');
            return;
        }
        
        if (!purpose.trim()) {
            toast.error('Please state the purpose of your request.');
            return;
        }
        
        const userId = localStorage.getItem('userId');
        const file_type = 'Certificate of Indigency';
        const owner = 'self';
        const documentId = qrValue.replace('Certificate Validation ID-', ''); 

        // CRITICAL FIX: Sanitize age (Logic copied from Clearance.jsx)
        let ageToSend = age;
        if (!age || age.toString().trim().toLowerCase() === 'n/a' || age.toString().trim().toLowerCase() === 'nan' || isNaN(parseInt(age))) {
            ageToSend = '0'; 
        }

        try {
            const response = await axios.post('http://localhost/portal-backend/saveDocument.php', { 
                userId, file_type, documentId, owner, purpose, fullName, address, age: ageToSend
            });
            
            if (response.data.success) {
                toast.success('Your request has been submitted for verification!');
                setPurpose('');
            } else {
                toast.error('Error submitting request: ' + (response.data.message || 'Unknown error.'));
            }
        } catch (error) {
            console.error('Error submitting document:', error.response?.data || error.message);
            toast.error('A network error occurred during submission.'); 
        }
    };


    // Handle submission of other person's request form (FIXED ENDPOINT NAME)
    const handleRequestForm = () => {
        if (!otherName.trim() || !otherAddress.trim() || !otherAge || !otherPurpose.trim()) {
            toast.error('Please fill in all fields.');
            return;
        }

        const userId = localStorage.getItem('userId');
        const file_type = 'Certificate of Indigency';
        const owner = 'other';

        // FIX: Changed endpoint from saveDocumentsOthers.php (plural) to saveDocumentOthers.php (singular)
        axios.post('http://localhost/portal-backend/saveDocumentOthers.php', {
            userId, file_type, owner, otherName, otherAddress, otherAge, otherPurpose,
        })
            .then(response => {
                if (response.data.success) {
                    toast.success(response.data.message);
                    setOtherName(''); setOtherAddress(''); setOtherAge(''); setOtherPurpose('');
                } else {
                    toast.error('Error saving document: ' + response.data.message);
                }
            })
            .catch(error => {
                console.error("Error saving document:", error);
                toast.error('An error occurred while saving the document.');
            });
    };

    // Placeholders for removed legacy functions:
    const handleEditDocx = async () => {};
    const handlePrint = () => setShowConfirmModal(true);
    const confirmPrint = () => { toast.info('Submission is handled by the Submit Request button.'); };
    const cancelPrint = () => setShowConfirmModal(false);
    const handlePurposeClick = () => {}; 
    const handleBlurPurpose = () => {}; 
    const [isEditingPurpose, setIsEditingPurpose] = useState(false); 


    return (
        <div className="flex justify-center items-start min-h-screen mt-6 bg-gray-100 p-4">
            <div className="w-full max-w-4xl p-5 bg-white shadow-lg rounded-xl">
                <h1 className="text-3xl font-extrabold mb-6 text-center text-gray-800">Certificate of Indigency</h1>

                {/* Tabs */}
                <div className="flex mb-8 border-b justify-center">
                    <button
                        onClick={() => handleTabChange('self')}
                        className={`px-4 py-3 font-semibold text-lg transition-colors duration-300 ${activeTab === 'self' ? 'border-b-4 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-blue-500'}`}
                    >
                        Self-Request
                    </button>
                    <button
                        onClick={() => handleTabChange('form')}
                        className={`px-4 py-3 font-semibold text-lg transition-colors duration-300 ${activeTab === 'form' ? 'border-b-4 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-blue-500'}`}
                    >
                        Request for Others
                    </button>
                </div>

                {/* --- SELF-REQUEST FORM (PRE-FILLED) --- */}
                {activeTab === 'self' && (
                    <div className="max-w-lg mx-auto p-6 bg-gray-50 rounded-xl shadow-inner">
                        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">Self Request Form</h2>

                        <p className="text-sm text-gray-500 mb-8 text-center">
                            Your profile information is automatically applied. Please ensure your **Age** is correct and specify the **Purpose**.
                        </p>

                        {/* FULL NAME - BOUND & DISABLED */}
                        <label className="block mb-2 font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            value={fullName}
                            disabled
                            placeholder="Full Name"
                            className="w-full border border-gray-300 rounded-lg p-3 mb-4 bg-gray-100 cursor-not-allowed text-gray-600"
                        />

                        {/* ADDRESS - BOUND & DISABLED */}
                        <label className="block mb-2 font-medium text-gray-700">Address</label>
                        <input
                            type="text"
                            value={address}
                            disabled
                            placeholder="Address"
                            className="w-full border border-gray-300 rounded-lg p-3 mb-4 bg-gray-100 cursor-not-allowed text-gray-600"
                        />

                        {/* AGE - EDITABLE */}
                        <label className="block mb-2 font-medium text-gray-700">Age</label>
                        <input
                            type="number" 
                            value={age}
                            onChange={handleSelfAgeChange} 
                            placeholder="Age"
                            className={`w-full border border-gray-300 rounded-lg p-3 mb-4 focus:ring-blue-500 focus:border-blue-500`}
                        />

                        {/* PURPOSE - USER INPUT REQUIRED */}
                        <label className="block mb-2 font-medium text-gray-700">Purpose</label>
                        <textarea
                            value={purpose}
                            onChange={handlePurposeChange}
                            placeholder="State the purpose of your request (e.g., for educational assistance, medical expenses, etc.)"
                            className="w-full border border-gray-300 rounded-lg p-3 mb-6 resize-none focus:ring-blue-500 focus:border-blue-500"
                            rows={3}
                        />

                        <button
                            onClick={handleSelfRequestForm} 
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-300 disabled:bg-gray-400"
                            disabled={!fullName || !address || !age} 
                        >
                            Submit Request
                        </button>
                    </div>
                )}
                {/* --- END SELF-REQUEST FORM --- */}


                {/* --- REQUEST FORM (For Others) - ADOPTING CLEARANCE.JSX STRUCTURE --- */}
                {activeTab === 'form' && (
                    <div className="w-full max-w-lg mx-auto border p-6 bg-gray-50 rounded-xl shadow-lg">
                        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">Request for Another Person</h2>
                        
                        <p className="text-sm text-gray-500 mb-8 text-center">
                            Please fill out the details of the person the Certificate of Indigency is for.
                        </p>
                        
                        <form className="space-y-4">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="otherName" className="block text-gray-700 font-semibold mb-2">Full Name</label>
                                <input type="text" id="otherName" value={otherName} onChange={(e) => setOtherName(e.target.value)}
                                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter full name" />
                            </div>

                            {/* Address Field */}
                            <div>
                                <label htmlFor="otherAddress" className="block text-gray-700 font-semibold mb-2">Address</label>
                                <input type="text" id="otherAddress" value={otherAddress} onChange={(e) => setOtherAddress(e.target.value)}
                                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter address" />
                            </div>

                            {/* Age and Purpose Field (Stacked Responsively) */}
                            <div className="flex flex-col gap-y-4">
                                <div className="w-full">
                                    <label htmlFor="otherAge" className="block text-gray-700 font-semibold mb-2">Age</label>
                                    <input type="number" id="otherAge" value={otherAge} onChange={(e) => setOtherAge(e.target.value)}
                                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter age" />
                                </div>
                                <div className="w-full">
                                    <label htmlFor="otherPurpose" className="block text-gray-700 font-semibold mb-2">Purpose</label>
                                    <textarea id="otherPurpose" value={otherPurpose} onChange={(e) => setOtherPurpose(e.target.value)}
                                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" 
                                        placeholder="State the purpose of the request" 
                                        rows={3} />
                                </div>
                            </div>

                            {/* Button (Using Clearance.jsx style) */}
                            <div className="pt-4">
                                <button type="button" onClick={handleRequestForm}
                                    className="w-full px-6 py-3 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 transition-colors duration-300">
                                    Submit Request
                                </button>
                            </div>
                        </form>
                    </div>
                )}
                {/* --- END REQUEST FORM (For Others) --- */}
            </div>
        </div>
    );
};

export default IndigencyPage;