import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import axios from "axios";
import { toast } from "react-toastify";
// Icons
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined'; // New icon for 'Requested By'
// Document Generation Libraries
import { saveAs } from 'file-saver';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
// Assuming ReportModal and UserModal exist in the same directory structure

const Reports = () => {
    const [documents, setDocuments] = useState([]); // Active/Pending requests
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedDocument, setSelectedDocument] = useState(null);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);

    const [selectedUserId, setSelectedUserId] = useState(null);
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);
    const [userInfo, setUserInfo] = useState(null);
    
    const [activeTab, setActiveTab] = useState('Active'); 

    // --- FETCHING FUNCTIONS ---

    const fetchDocuments = async () => {
        setLoading(true);
        try {
            // Fetching ALL PENDING requests (self and others)
            const response = await axios.get("http://localhost/portal-backend/getDocReq.php");
            
            if (response.data.success) {
                setDocuments(response.data.data);
            } else {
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

    // --- HANDLERS (Omitted for brevity, assuming existing logic is fine) ---

    const fetchUserDetails = async (userId) => {
        // ... (Existing logic) ...
    };
    
    const handleComplete = async (id) => {
        // ... (Existing logic) ...
    };

    const handleReject = async (id) => {
        // ... (Existing logic) ...
    };

    const handleOpenReportModal = (document) => {
        // ... (Existing logic) ...
    };

    const handleCloseReportModal = () => {
        // ... (Existing logic) ...
    };

    const handleUserClick = (userId) => {
        // ... (Existing logic) ...
    };

    const handleCloseUserModal = () => {
        // ... (Existing logic) ...
    };

    const handleDownload = async (file_type, row) => {
        // ... (Existing logic) ...
    };
    // --------------------------------------------

    // --- DATATABLE COLUMNS (Modernized styling) ---
    const columns = [ 
        { name: "Req ID", selector: (row) => row.id, sortable: true, wrap: true, minWidth: '80px' },
        { 
            name: "File Type", 
            selector: (row) => row.file_type, 
            sortable: true, 
            wrap: true, 
            minWidth: '130px',
            // Simple color badge for file types
            cell: (row) => (
                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
                    row.file_type.includes('Indigency') ? 'bg-indigo-100 text-indigo-800' :
                    row.file_type.includes('Residency') ? 'bg-teal-100 text-teal-800' :
                    row.file_type.includes('Clearance') ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                }`}>
                    {row.file_type}
                </span>
            )
        },
        { name: "Full Name", selector: (row) => row.display_name, sortable: true, wrap: true, minWidth: '180px' },
        { name: "Age", selector: (row) => row.display_age, sortable: true, minWidth: '70px' },
        { name: "Purpose/CCT No", selector: (row) => row.purpose || row.other_purpose, sortable: true, wrap: true, minWidth: '150px' },
        { name: "Address", selector: (row) => row.display_address, sortable: true, wrap: true, minWidth: '200px' },
        {
            name: "Requested By",
            cell: (row) => (
                <button
                    className="flex items-center text-blue-500 hover:text-blue-700 transition duration-300 font-medium"
                    onClick={() => handleUserClick(row.userId)}
                    title={`View user ${row.userId} details`}
                >
                    <GroupOutlinedIcon className="mr-1" style={{ fontSize: '18px' }}/>
                    {row.userId}
                </button>
            ),
            minWidth: '140px'
        },
        { name: "Date Requested", selector: (row) => row.date_requested, sortable: true, wrap: true, minWidth: '120px' },
        {
            name: "Actions",
            cell: (row) => (
                <div className="flex items-center space-x-2 py-2">
                    {/* View */}
                    <button
                        onClick={() => handleOpenReportModal(row)}
                        className="p-2 bg-emerald-500 text-white rounded-lg shadow-md hover:bg-emerald-600 transition duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50"
                        aria-label="View Document"
                        title="View Document"
                    >
                        <RemoveRedEyeOutlinedIcon fontSize="small" />
                    </button>
                    {/* Download */}
                    <button
                        onClick={() => handleDownload(row.file_type, row)}
                        className="p-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                        aria-label="Download Document"
                        title="Download Document"
                    >
                        <DownloadOutlinedIcon fontSize="small" />
                    </button>
                    {/* Complete */}
                    <button
                        onClick={() => handleComplete(row.id)}
                        className="p-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
                        aria-label="Mark Complete"
                        title="Mark Complete"
                    >
                        <CheckCircleOutlineIcon fontSize="small" />
                    </button>
                    {/* Reject/Delete */}
                    <button
                        onClick={() => handleReject(row.id)}
                        className="p-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
                        aria-label="Reject Document"
                        title="Reject Document"
                    >
                        <DeleteOutlineOutlinedIcon fontSize="small" />
                    </button>
                </div>
            ),
            minWidth: '220px',
            ignoreRowClick: true, // Prevents row click when clicking button
            allowOverflow: true, // Allows buttons to overflow a bit without wrapping column data
        },
    ];
    // --------------------------------------------

    return (
        // *RESPONSIVE FIX 1: Use max-w-full and a flexible container like 'flex-grow' in the parent layout*
        // For the component itself, a large, top-level padding provides breathing room.
        <div className="p-4 sm:p-6 lg:p-8 w-full min-h-screen bg-gray-50"> 
            <h1 className="text-3xl font-extrabold text-gray-800 mb-6 flex items-center">
                <span className="bg-emerald-100 text-emerald-600 p-2 rounded-lg mr-3">📄</span>
                Document Requests
            </h1>
            
            {/* Tab Navigation - Modernized look */}
            <div className="flex border-b border-gray-200 mb-6">
                <button
                    onClick={() => setActiveTab('Active')}
                    className={`relative px-4 py-3 font-semibold text-base transition-colors duration-200 ${
                        activeTab === 'Active'
                            ? 'text-emerald-600 border-b-4 border-emerald-600'
                            : 'text-gray-500 hover:text-emerald-700'
                    }`}
                >
                    Active Requests 
                    <span className="ml-2 px-2 py-0.5 text-xs font-bold rounded-full bg-emerald-500 text-white">
                        {documents.length}
                    </span>
                </button>
                {/* You can add more tabs here for 'Completed' or 'Rejected' requests */}
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-40">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                    <p className="ml-3 text-lg text-gray-600">Loading documents...</p>
                </div>
            ) : error ? (
                <div className="p-4 bg-red-100 border-l-4 border-red-500 text-red-700">
                    <p className="font-bold">Error</p>
                    <p>{error}</p>
                </div>
            ) : (
                <div
                    // *RESPONSIVE FIX 2: overflow-x-auto ensures table doesn't break layout*
                    className="overflow-x-auto rounded-xl shadow-2xl border border-gray-100 bg-white"
                    style={{ WebkitOverflowScrolling: 'touch' }}
                >
                    <DataTable
                        columns={columns}
                        data={documents}
                        pagination
                        highlightOnHover
                        striped
                        // Remove responsive prop to rely on the parent div's overflow-x-auto
                        customStyles={{
                            headCells: {
                                style: {
                                    fontWeight: "900", // Bolder font
                                    fontSize: "14px", // Slightly larger font
                                    backgroundColor: "#f0fff4", // Light green header
                                    color: "#047857", // Deep emerald color
                                    padding: '15px 12px',
                                }
                            },
                            rows: {
                                style: {
                                    fontSize: "14px",
                                },
                                highlightOnHoverStyle: {
                                    backgroundColor: '#e0f2f1', // Lighter hover color
                                    borderBottomColor: '#b2dfdb',
                                    outline: '1px solid #e0f2f1',
                                }
                            }
                        }}
                        noHeader
                        // Added a key to force re-render if data changes significantly
                        key={documents.length} 
                    />
                </div>
            )}

            {/* Modals are assumed to be defined externally */}
            {/* {isReportModalOpen && selectedDocument && ( <ReportModal document={selectedDocument} onClose={handleCloseReportModal} /> )} */}
            {/* {isUserModalOpen && userInfo && ( <UserModal userInfo={userInfo} onClose={handleCloseUserModal} /> )} */}
        </div>
    );
};

export default Reports;