import React, { useState, useEffect } from "react";
import logo from "../assets/pnglogo.png"; 
import captain from "../assets/captain.png"; 

import axios from 'axios';
import { toast } from 'react-toastify';
import { saveAs } from 'file-saver';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

// --- HELPER FUNCTION TO CALCULATE AGE (Robust to prevent "NaN" display) ---
const calculateAge = (birthday) => {
    if (!birthday) return ''; 
    
    const birthDate = new Date(birthday);
    
    if (isNaN(birthDate.getTime())) {
        return ''; 
    }
    
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age.toString();
};
// --------------------------------------------

const NewResidency = () => {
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

    // Format the day with suffix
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
            axios.post('http://localhost/portal-backend/getUser.php', { id: userId }) 
                .then(response => {
                    if (response.data.success && response.data.user) {
                        const u = response.data.user;
                        setUser(u);
                        
                        setFullName(`${u.first_name || ''} ${u.last_name || ''}`);
                        
                        const addressParts = [
                            u.house_number, u.purok, u.barangay, u.city_municipality, u.province, u.zip_code
                        ].filter(part => part && part.trim() !== '').join(', ');

                        setAddress(addressParts);
                        
                        // Set age from calculation (will be '' if birthday is bad, allowing manual entry)
                        setAge(calculateAge(u.birthday)); 
                    } else {
                        toast.error('Failed to fetch user data.');
                    }
                })
                .catch(() => toast.error('Error fetching user data.'));
        }
    }, []);

    const handlePurposeChange = (e) => setPurpose(e.target.value);
    // Allow manual age entry for self-request
    const handleSelfAgeChange = (e) => setAge(e.target.value); 
    
    // --- Self-Request Submission (Path: saveDocument.php) ---
    const handleSelfRequestForm = async () => {
        if (!purpose.trim() || purpose === 'Insert Purpose Here') {
            toast.error('Please state the purpose of your request.');
            return;
        }
        
        if (!fullName || !address) {
            toast.error('User profile data is incomplete. Cannot submit request.');
            return;
        }
        
        const userId = localStorage.getItem('userId');
        const file_type = 'Certificate of Residency';
        const owner = 'self';
        const documentId = qrValue.replace('Certificate Validation ID-', ''); 

        // Sanitize age: Ensure a valid number (or '0') is sent.
        let ageToSend = age.toString().trim();
        if (!ageToSend || ageToSend.toLowerCase() === 'nan' || isNaN(parseInt(ageToSend))) {
            ageToSend = '0'; 
        }

        try {
            const response = await axios.post('http://localhost/portal-backend/saveDocument.php', {
                userId,
                file_type,
                documentId,
                owner,
                purpose,
                fullName, 
                address,
                age: ageToSend // Send the sanitized age
            });
            
            if (response.data.success) {
                toast.success('Your Residency request has been submitted for verification!');
                setPurpose('');
                setAge(''); // Clear age input field
            } else {
                toast.error('Error submitting request: ' + (response.data.message || 'Unknown server error.'));
            }
        } catch (error) {
            console.error('Error submitting document:', error.response?.data || error.message);
            toast.error('A network error occurred during submission.');
        }
    };


    // --- Other Request Submission (Path: saveDocumentOthers.php) ---
    const handleRequestForm = () => {
        if (!otherName || !otherAddress || !otherAge || !otherPurpose) {
            toast.error('Please fill in all fields.');
            return;
        }
        const userId = localStorage.getItem('userId');
        const file_type = 'Certificate of Residency';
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
            toast.error('An error occurred while saving the document.'); 
        });
    };
    
    // --- Legacy Handlers ---
    const handleBlurPupose = () => {
        if (purpose.trim() === '' || purpose === 'Insert Purpose Here') {
            toast.error('Purpose field cannot be empty.');
            setPurpose('Insert Purpose Here');
        }
        setIsEditingPurpose(false);
    };
    const handlePrint = () => setShowConfirmModal(true);
    const confirmPrint = () =>{
        if(purpose === "Insert Purpose Here" || purpose.trim() === "")
        {
            toast.error('Please indicate the purpose for requesting the file first');
            setShowConfirmModal(false);
        }
        else{
            handleEditDocx();
            setShowConfirmModal(false);
        }
    }
    const cancelPrint = () => setShowConfirmModal(false);
    const handleTabChange = (tab) => setActiveTab(tab);


    return (
        <div className="flex justify-center items-center min-h-screen mt-6 bg-gray-100 p-4">
            <div className="w-full max-w-md p-5 bg-white shadow-lg rounded">
                <h1 className="text-2xl font-bold mb-6 text-center">Certificate of Residency</h1>

                {/* Tabs */}
                <div className="flex mb-6 border-b justify-center">
                    <button
                        onClick={() => setActiveTab('self')}
                        className={`px-4 py-2 font-semibold ${activeTab === 'self' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
                    >
                        Self-Request
                    </button>
                    <button
                        onClick={() => setActiveTab('form')}
                        className={`px-4 py-2 font-semibold ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
                    >
                        Request for Others
                    </button>
                </div>

                {/* --- SELF-REQUEST FORM (PRE-FILLED) --- */}
                {activeTab === 'self' && (
                    <div className="max-w-md mx-auto">
                        <h2 className="text-xl font-bold text-center mb-4 text-blue-600">Request for Self</h2>

                        <label className="block mb-2 font-medium">Full Name</label>
                        <input type="text" value={fullName} disabled placeholder="Full Name" 
                            className="w-full border border-gray-300 rounded p-2 mb-4 bg-gray-100 cursor-not-allowed" />

                        <label className="block mb-2 font-medium">Address</label>
                        <input type="text" value={address} disabled placeholder="Address" 
                            className="w-full border border-gray-300 rounded p-2 mb-4 bg-gray-100 cursor-not-allowed" />

                        <label className="block mb-2 font-medium">Age</label>
                        <input type="number" 
                            value={age} 
                            onChange={handleSelfAgeChange} // Editable field
                            placeholder="Age" 
                            className="w-full border border-gray-300 rounded p-2 mb-4 bg-white" 
                        />

                        <label className="block mb-2 font-medium">Purpose</label>
                        <textarea value={purpose} onChange={handlePurposeChange} onBlur={handleBlurPupose} onClick={() => setIsEditingPurpose(true)} placeholder="State the purpose of your request"
                            className="w-full border border-gray-300 rounded p-2 mb-4 resize-none" rows={3} />

                        <button onClick={handleSelfRequestForm}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded">
                            Submit Request
                        </button>
                    </div>
                )}
                
                {/* --- REQUEST FORM (For Others) --- */}
                {activeTab === 'form' && (
                    <div className="w-full max-w-md mx-auto border p-6 bg-gray-50 rounded-lg shadow-lg">
                        <h2 className="text-xl font-bold text-center mb-4 text-blue-600">Request Form for Others</h2>
                        <form className="space-y-4">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Full Name</label>
                                <input type="text" id="name" value={otherName} onChange={(e) => setOtherName(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter full name" />
                            </div>

                            {/* Address Field */}
                            <div>
                                <label htmlFor="address" className="block text-gray-700 font-semibold mb-2">Address</label>
                                <input type="text" id="address" value={otherAddress} onChange={(e) => setOtherAddress(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter address" />
                            </div>

                            {/* Age Field */}
                            <div>
                                <label htmlFor="age" className="block text-gray-700 font-semibold mb-2">Age</label>
                                <input type="number" id="age" value={otherAge} onChange={(e) => setOtherAge(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter age" />
                            </div>

                            {/* Purpose Field */}
                            <div>
                                <label htmlFor="purpose" className="block text-gray-700 font-semibold mb-2">Purpose</label>
                                <textarea id="purpose" rows="3" value={otherPurpose} onChange={(e) => setOtherPurpose(e.target.value)}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="State the purpose of your request" ></textarea>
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

                {/* Confirmation Modal (Only for the Docx generation path, which seems to be used here) */}
                {showConfirmModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-10">
                        <div className="bg-white p-5 rounded-lg shadow-lg w-96">
                            <h2 className="text-lg font-bold text-center mb-4">Download Confirmation</h2>
                            <p className="text-center mb-4">Are you sure you want to proceed with generating and downloading the Certificate of Residency?</p>
                            <div className="flex justify-between">
                                <button 
                                onClick={confirmPrint} 
                                className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
                                >
                                Confirm
                                </button>
                                <button 
                                onClick={cancelPrint} 
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                                >
                                Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewResidency;