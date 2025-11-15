import React, { useState, useEffect } from "react";
import logo from '../assets/pnglogo.png'; // Corrected logo import
import axios from 'axios';
import { toast } from 'react-toastify';
import { saveAs } from 'file-saver';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

// --- UPDATED HELPER FUNCTION TO CALCULATE AGE (Robust, returns '' on invalid/missing date) ---
const calculateAge = (birthday) => {
    // Return '' if birthday is null/empty
    if (!birthday) return ''; 
    
    const birthDate = new Date(birthday);
    
    // CRITICAL CHECK: If the Date object is invalid (e.g., date string unparsable)
    if (isNaN(birthDate.getTime())) {
        return ''; // Return '' instead of letting it result in "NaN"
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

const Clearance = () => {
    const [activeTab, setActiveTab] = useState('self'); 
    
    // Main user info states
    const [user, setUser] = useState(null);
    const [fullName, setFullName] = useState('');
    const [address, setAddress] = useState('');
    const [age, setAge] = useState('');
    const [purpose, setPurpose] = useState(''); // Purpose input is used for CCT No.

    // Other requester form states
    const [otherName, setOtherName] = useState('');
    const [otherAddress, setOtherAddress] = useState('');
    const [otherAge, setOtherAge] = useState('');
    const [otherPurpose, setOtherPurpose] = useState(''); // Purpose input for others

    const [currentDate, setCurrentDate] = useState('');
    const [qrValue, setQrValue] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    
    // Legacy state variables (retained)
    const [isEditingPurpose, setIsEditingPurpose] = useState(false); 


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
    
    // Set current date and QR code once on mount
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
            // FIX: Sending original payload key 'userId' to PHP
            axios.post('http://localhost/portal-backend/getUser.php', { userId }) 
                .then(response => {
                    if (response.data.success && response.data.user) {
                        const u = response.data.user;
                        setUser(u);
                        
                        // 1. Bind FULL NAME
                        setFullName(`${u.first_name || ''} ${u.last_name || ''}`);
                        
                        // 2. Bind ADDRESS (Manually concatenate address components from SELECT *)
                        const addressParts = [
                            u.house_number, 
                            u.purok, 
                            u.barangay, 
                            u.city_municipality, 
                            u.province, 
                            u.zip_code
                        ].filter(part => part && part.trim() !== '').join(', ');

                        setAddress(addressParts);
                        
                        // 3. Bind AGE (Calculate from birthday field). The helper now returns '' on fail.
                        // We can simplify this since the helper already handles the null/invalid check.
                        setAge(calculateAge(u.birthday));
                    } 
                })
                .catch(error => console.error("Error fetching user data:", error));
        }
    }, []);

    // Handle purpose (CCT No.) change for self-request
    const handlePurposeChange = (e) => setPurpose(e.target.value);
    
    // Handle age change for self-request (New handler)
    const handleSelfAgeChange = (e) => setAge(e.target.value);

    // --- Self-Request Submission ---
    const handleSelfRequestForm = async () => {
        if (!purpose.trim()) {
            toast.error('Please indicate the CCT No. for requesting the file first.');
            return;
        }
        
        const userId = localStorage.getItem('userId');
        const file_type = 'Barangay Clearance';
        const owner = 'self';
        const documentId = qrValue.replace('Certificate Validation ID-', ''); 

        // Ensure age is sanitized for the backend, although it is disabled and pre-filled.
        let ageToSend = age;
        if (!age || age.toString().trim().toLowerCase() === 'nan' || isNaN(parseInt(age))) {
            ageToSend = '0'; 
        }

        try {
            const response = await axios.post('http://localhost/portal-backend/saveDocument.php', {
                userId,
                file_type,
                documentId,
                owner,
                purpose, // CCT No.
                fullName, 
                address,
                age: ageToSend
            });
            
            if (response.data.success) {
                toast.success('Your Clearance request has been submitted for verification!');
                setPurpose(''); // Clear CCT No. after successful submission
            } else {
                toast.error('Error submitting request: ' + response.data.message);
            }
        } catch (error) {
            console.error('Error submitting document:', error);
            toast.error('A network error occurred during submission.');
        }
    };


    // --- Other Request Submission (UNCHANGED) ---
    const handleRequestForm = () => {
        if (!otherName || !otherAddress || !otherAge || !otherPurpose) {
            toast.error('Please fill in all fields.');
            return;
        }
        const userId = localStorage.getItem('userId');
        const file_type = 'Barangay Clearance';
        const owner = 'other';

        axios
        .post('http://localhost/portal-backend/saveDocumentOthers.php', {
            userId,
            file_type,
            owner,
            otherName, 
            otherAddress,
            otherAge,
            otherPurpose,
        })
        .then(response => {
            if (response.data.success) {
                toast.success(response.data.message);
                setOtherAddress('');
                setOtherAge('');
                setOtherName('');
                setOtherPurpose('');
            } else {
                toast.error('Error saving document: ' + response.data.message);
            }
        })
        .catch(error => {
            console.error("Error saving document:", error);
            toast.error('An error occurred while saving the document.'); // Changed alert to toast.error
        });
    };
    
    // --- Legacy Handlers (Removed logic, retained functions) ---
    const handleTabChange = (tab) => setActiveTab(tab);
    const handlePurposeClick = () => {};
    const handleBlurPupose = () => {};
    const handlePrint = () => setShowConfirmModal(true);
    const confirmPrint = () => { toast.info('Submission is handled by the Submit Request button.'); };
    const cancelPrint = () => setShowConfirmModal(false);
    const handleEditDocx = async () => {};
    // -----------------------------------------------------------
    

    return (
        <div className="flex justify-center items-start min-h-screen mt-6 bg-gray-100 p-4">
            <div className="w-full max-w-4xl p-5 bg-white shadow-lg rounded">
                <h1 className="text-2xl font-bold mb-6 text-center">Barangay Clearance</h1>

                {/* Tabs */}
                <div className="flex mb-6 border-b justify-center">
                    <button
                        onClick={() => handleTabChange('self')}
                        className={`px-4 py-2 font-semibold ${activeTab === 'self' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
                    >
                        Self-Request
                    </button>
                    <button
                        onClick={() => handleTabChange('form')}
                        className={`px-4 py-2 font-semibold ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
                    >
                        Request for Others
                    </button>
                </div>

                {/* --- SELF-REQUEST FORM (PRE-FILLED) --- */}
                {activeTab === 'self' && (
                    <div className="max-w-md mx-auto">
                        <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">Request Form</h2>

                        <p className="text-sm text-gray-500 mb-6 text-center">
                            Your profile information is automatically applied to the certificate.
                        </p>

                        {/* Name, Address (PRE-FILLED, DISABLED) */}
                        <label className="block mb-2 font-medium">Full Name</label>
                        <input type="text" value={fullName} disabled placeholder="Full Name" 
                            className="w-full border border-gray-300 rounded p-2 mb-4 bg-gray-100 cursor-not-allowed" />

                        <label className="block mb-2 font-medium">Address</label>
                        <input type="text" value={address} disabled placeholder="Address" 
                            className="w-full border border-gray-300 rounded p-2 mb-4 bg-gray-100 cursor-not-allowed" />

                        {/* Age (NOW EDITABLE) */}
                        <label className="block mb-2 font-medium">Age</label>
                        <input 
                            type="number" 
                            value={age} 
                            onChange={handleSelfAgeChange} 
                            placeholder="Age" 
                            className="w-full border border-gray-300 rounded p-2 mb-4" 
                        />

                        {/* CCT No. (USER INPUT) */}
                        <label className="block mb-2 font-medium">CCT No.</label>
                        <input type="number" value={purpose} onChange={handlePurposeChange} placeholder="Enter CCT No."
                            className="w-full border border-gray-300 rounded p-2 mb-4" />

                        <button onClick={handleSelfRequestForm}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded"
                            disabled={!fullName || !address || !age} 
                        >
                            Submit Request
                        </button>
                    </div>
                )}
                {/* --- END SELF-REQUEST FORM --- */}


                {/* --- REQUEST FORM (For Others) --- */}
                {activeTab === 'form' && (
                    <div className="w-full max-w-md mx-auto border p-6 bg-gray-50 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">Request Form</h2>
                        <form className="space-y-4">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Full Name</label>
                                <input type="text" id="name" value={otherName} onChange={(e) => setOtherName(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your full name" />
                            </div>

                            {/* Address Field */}
                            <div>
                                <label htmlFor="address" className="block text-gray-700 font-semibold mb-2">Address</label>
                                <input type="text" id="address" value={otherAddress} onChange={(e) => setOtherAddress(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your address" />
                            </div>

                            {/* Age and Purpose Field */}
                            <div className="flex flex-col sm:flex-row gap-x-4">
                                <div className="w-full sm:w-1/2">
                                    <label htmlFor="age" className="block text-gray-700 font-semibold mb-2">Age</label>
                                    <input type="number" id="age" value={otherAge} onChange={(e) => setOtherAge(e.target.value)}
                                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your age" />
                                </div>
                                <div className="w-full sm:w-1/2">
                                    <label htmlFor="purpose" className="block text-gray-700 font-semibold mb-2">CCT No:</label>
                                    <input type="number" id="purpose" value={otherPurpose} onChange={(e) => setOtherPurpose(e.target.value)}
                                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter CCT No" />
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="pt-2">
                                <button type="button" onClick={handleRequestForm}
                                    className="w-full px-6 py-2 bg-emerald-600 text-white rounded-md shadow-md hover:bg-emerald-700 transition-colors duration-300">
                                    Submit Request
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Clearance;