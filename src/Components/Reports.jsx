import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import axios from "axios";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import ReportModal from '../Components/admin/ReportModal';
import UserModal from "../Components/admin/UserModal";
import { toast } from "react-toastify";
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { saveAs } from 'file-saver';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import { motion } from 'framer-motion';

// --- HELPER FUNCTION TO CALCULATE AGE (For merging self-request data) ---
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


const Reports = () => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedDocument, setSelectedDocument] = useState(null);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);
    const [userInfo, setUserInfo] = useState(null);

    const showConfirm = async (title, text, confirmButtonText = 'Yes') => {
        const result = await Swal.fire({
            title,
            text,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#2563eb',
            cancelButtonColor: '#d33',
            confirmButtonText,
        });
        return result.isConfirmed;
    };

    // --- CRITICAL FIX 1: Function to fetch user details and merge into document object ---
    const fetchSelfRequestData = async (document) => {
        try {
            // NOTE: Uses POST method on getUser.php with 'id' parameter
            const response = await axios.post("http://localhost/portal-backend/getUser.php", { id: document.userId });
            
            if (response.data.success && response.data.user) {
                const u = response.data.user;
                
                const fullName = `${u.first_name || ''} ${u.last_name || ''}`;
                
                // Construct Address from user profile components
                const addressParts = [
                    u.house_number, u.purok, u.barangay, u.city_municipality, u.province, u.zip_code
                ].filter(part => part && part.trim() !== '').join(', ');

                const age = calculateAge(u.birthday);

                // Merge user data into the 'other_' fields for display
                return {
                    ...document,
                    other_user_name: fullName, 
                    other_age: age, 
                    other_user_address: addressParts,
                };
            }
        } catch (error) {
            console.error("Error fetching self-request user details for document ID:", document.id, error);
        }
        return document; 
    };

    // --- CRITICAL FIX 2: Updated fetchDocuments to handle merging ---
    const fetchDocuments = async () => {
        setLoading(true);
        setError(null);

        try {
            // Assumes getDocReq.php is fixed to return all 'pending' documents
            const response = await axios.get("http://localhost/portal-backend/getDocReq.php");
            
            if (response.data.success && response.data.data.length > 0) {
                let fetchedDocs = response.data.data;

                // Conditionally fetch and merge details for 'self' requests concurrently
                const processingPromises = fetchedDocs.map(doc => {
                    if (doc.owner === 'self') {
                        return fetchSelfRequestData(doc);
                    }
                    return Promise.resolve(doc); 
                });

                const processedDocs = await Promise.all(processingPromises);
                setDocuments(processedDocs);
            } else {
                setDocuments([]);
                setError("No documents found.");
            }
        } catch (err) {
            setError(err.message || "An error occurred while fetching documents.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchUserDetails = async (userId) => {
        try {
            const response = await axios.post("http://localhost/portal-backend/getUser.php", { userId });
            if (response.data.success) {
                setUserInfo(response.data.user);
                setIsUserModalOpen(true);
            } else {
                console.error("User not found:", response.data.message);
            }
        } catch (error) {
            console.error("Error fetching user details:", error);
        }
    };

    const handleOpenReportModal = (document) => {
        setSelectedDocument(document);
        setIsReportModalOpen(true);
    };

    const handleCloseReportModal = () => {
        setSelectedDocument(null);
        setIsReportModalOpen(false);
        fetchDocuments();
    };

    const handleReject = async (id) => {
        const confirmed = await showConfirm("Reject Request?", "Are you sure you want to reject this document request?", "Reject");
        if (!confirmed) return;
        try {
            const response = await axios.post("http://localhost/portal-backend/deleteReq.php", { id }, {
                headers: { "Content-Type": "application/json" },
            });
            const { success, message } = response.data;
            if (success) {
                setDocuments((prev) => prev.filter((doc) => doc.id !== id));
                toast.success(message);
            } else {
                toast.error(message || "Error rejecting document request.");
            }
        } catch (error) {
            console.error("Error rejecting document:", error);
            toast.error("Error rejecting document request");
        }
    };

    const handleComplete = async (id) => {
        const confirmed = await showConfirm("Mark as Complete?", "Are you sure you want to mark this document as complete?", "Complete");
        if (!confirmed) return;
        try {
            const response = await axios.post("http://localhost/portal-backend/completeReq.php", { id }, {
                headers: { "Content-Type": "application/json" },
            });
            if (response.data.success) {
                toast.success(response.data.message || "Document marked as complete.");
                fetchDocuments();
            } else {
                toast.error(response.data.message || "Failed to mark document as complete.");
            }
        } catch (error) {
            console.error("Error completing document:", error);
            toast.error("Error marking document as complete.");
        }
    };

    const templateMap = {
        'Certificate of Residency': {
            path: '../Template/residency.docx',
            name: 'Certificate_of_Residency_SanRoque.docx',
        },
        'Certificate of Indigency': {
            path: '../Template/indigency.docx',
            name: 'Certificate_of_Indigency.docx',
        },
        'Barangay Clearance': {
            path: '../Template/clearance.docx',
            name: 'Barangay_Clearance.docx',
        },
    };

    // --- CRITICAL FIX 3: Updated handleDownload with template modifications ---
    const handleDownload = async (file_type, row) => {
        const confirmed = await showConfirm("Download Document?", "Are you sure you want to download this document request?", "Download");
        if (!confirmed) return;

        const template = templateMap[file_type];
        if (!template) return toast.error('Invalid document type.');

        const { other_user_name, other_age, other_user_address, other_purpose, id } = row;
        try {
            const response = await fetch(template.path);
            if (!response.ok) throw new Error('Failed to fetch the document.');

            const arrayBuffer = await response.arrayBuffer();
            const zip = new PizZip(arrayBuffer);
            const doc = new Docxtemplater(zip);

            const date = new Date();
            const formatDay = (day) => {
                if (day >= 11 && day <= 13) return `${day}th`;
                const lastDigit = day % 10;
                return [`st`, `nd`, `rd`][lastDigit - 1] || `th`;
            };

            doc.render({
                // Document Data
                Name: other_user_name,
                Age: other_age,
                Day: `${date.getDate()}${formatDay(date.getDate())}`,
                Month: date.toLocaleString('default', { month: 'long' }),
                Year: date.getFullYear(),
                Address: other_user_address,
                Purpose: other_purpose,
                
                // --- CUSTOMIZATION REQUESTED ---
                // Header Updates:
                Municipality: 'Sta. Ana', 
                Barangay: 'San Roque',    
                
                // Captain Update:
                CaptainName: 'Hon. Wilfredo Musngi', 
                
                // Officials List REMOVAL: Clear large text blocks/variables
                // You MUST ensure your template uses these placeholder names for the officials block
                BarangayOfficialsBlock: '', 
                Official1: '', // Example to clear individual official fields if needed
                Official2: '',
                // ... continue clearing all councilor/official placeholders if they exist
                
                // Logo Path (Assumes your template uses {LogoPath} for dynamic image replacement)
                LogoPath: 'assets/sanroquelogo.png', 
                // -----------------------------
            });

            const blob = doc.getZip().generate({
                type: 'blob',
                mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            });

            saveAs(blob, template.name); 

            await axios.post("http://localhost/portal-backend/completeReq.php", { id });
            setDocuments((prev) => prev.filter((doc) => doc.id !== id));
            toast.success("Document marked as complete after download.");

        } catch (error) {
            console.error('Error processing document:', error);
            toast.error('Failed to process the document. Check if the template path is correct and placeholders exist.');
        }
    };
    // -------------------------------------------------------------

    const columns = [
        { name: "Req ID", selector: row => row.id, sortable: true },
        { name: "File Type", selector: row => row.file_type, sortable: true },
        { name: "Full Name", selector: row => row.other_user_name, sortable: true }, 
        { name: "Age", selector: row => row.other_age, sortable: true },
        { name: "Purpose", selector: row => row.other_purpose, sortable: true },
        { name: "Address", selector: row => row.other_user_address, sortable: true },
        {
            name: "Requested By",
            cell: row => (
                <button className="text-blue-500 underline" onClick={() => fetchUserDetails(row.userId)} aria-label="View user details">
                    {row.userId}
                </button>
            ),
        },
        { name: "Date Requested", selector: row => row.date_requested, sortable: true },
        {
            name: "Actions",
            cell: row => (
                <div className="flex items-center space-x-2">
                    <button onClick={() => handleDownload(row.file_type, row)} className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-300 transform hover:scale-110 shadow-md" aria-label="Download document">
                        <DownloadOutlinedIcon />
                    </button>
                    <button onClick={() => handleOpenReportModal(row)} className="p-2 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition duration-300 transform hover:scale-110 shadow-md" aria-label="View document details">
                        <RemoveRedEyeOutlinedIcon />
                    </button>
                    <button onClick={() => handleReject(row.id)} className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-300 transform hover:scale-110 shadow-md" aria-label="Reject request">
                        <DeleteOutlineOutlinedIcon />
                    </button>
                    <button onClick={() => handleComplete(row.id)} className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-110 shadow-md" aria-label="Mark as complete">
                        <CheckCircleOutlineIcon />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="p-4 md:p-8 max-w-full overflow-x-auto">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">📄 Document Requests</h1>
            {loading ? (
                <p className="text-center text-gray-500 animate-pulse">Loading documents...</p>
            ) : error ? (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-4">
                    <p>{error}</p>
                </div>
            ) : documents.length === 0 ? (
                <p className="text-center text-gray-500">No documents available.</p>
            ) : (
                <DataTable
                    columns={columns}
                    data={documents}
                    pagination
                    highlightOnHover
                    striped
                    responsive
                    customStyles={{
                        headCells: {
                            style: {
                                fontWeight: "bold",
                                fontSize: "16px",
                                backgroundColor: "#f3f4f6",
                            },
                        },
                        rows: {
                            style: {
                                transition: 'all 0.2s ease-in-out',
                                '&:hover': {
                                    backgroundColor: '#f0fdf4',
                                    transform: 'scale(1.01)',
                                },
                            },
                        },
                    }}
                />
            )}

            {isReportModalOpen && selectedDocument && (
                <ReportModal isOpen={isReportModalOpen} document={selectedDocument} onClose={handleCloseReportModal} />
            )}

            {isUserModalOpen && userInfo && (
                <UserModal userInfo={userInfo} isOpen={isUserModalOpen} onClose={() => setIsUserModalOpen(false)} />
            )}
        </motion.div>
    );
};

export default Reports;