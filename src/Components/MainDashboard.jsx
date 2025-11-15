import React, { useEffect, useState } from 'react';
import axios from 'axios';
// Icons
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import HourglassBottomOutlinedIcon from '@mui/icons-material/HourglassBottomOutlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined'; // New icon for 'Recent Activity'

// --- Custom Table Component (Enhanced Design and Responsiveness) ---
const SimpleTable = ({ columns, data }) => {
    if (!data || data.length === 0) {
        return <p className="p-5 text-gray-500 italic">No recent activity to display.</p>;
    }

    return (
        // **RESPONSIVE FIX:** overflow-x-auto is CRITICAL for table on small screens
        <div className="overflow-x-auto w-full">
            <table className="min-w-full divide-y divide-gray-200">
                {/* Table Head */}
                <thead className="bg-emerald-50">
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.name}
                                scope="col"
                                // Modern header styling: bold, uppercase, spaced
                                className="px-6 py-4 text-left text-xs font-extrabold text-emerald-800 uppercase tracking-wider whitespace-nowrap"
                                style={{ minWidth: col.minWidth, width: col.width }}
                            >
                                {col.name}
                            </th>
                        ))}
                    </tr>
                </thead>
                {/* Table Body */}
                <tbody className="bg-white divide-y divide-gray-100">
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex} className="hover:bg-emerald-50 transition-colors duration-200">
                            {columns.map((col) => (
                                <td
                                    key={`${col.name}-${rowIndex}`}
                                    // Use normal text wrapping for better content display
                                    className="px-6 py-4 text-sm text-gray-700"
                                    style={{ whiteSpace: 'normal', wordBreak: 'break-word' }}
                                >
                                    {/* Render cell content */}
                                    {col.cell ? col.cell(row) : (col.selector ? col.selector(row) : 'N/A')}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

// --- Main Dashboard Component ---
const MainDashboard = () => {
    const [activeRequest, setActiveRequest] = useState('0');
    const [personalReq, setPersonalReq] = useState('0');
    const [otherCompleted, setOtherCompleted] = useState('0');
    const [documentData, setDocumentData] = useState([]);

    // --- Data Fetching (Kept original logic) ---
    useEffect(() => {
        const fetchAll = async () => {
            const userId = localStorage.getItem('userId');
            try {
                // Fetch data
                const [res1, res2] = await Promise.all([
                    axios.post('http://localhost/portal-backend/checkDocuments.php', { userId }),
                    axios.post('http://localhost/portal-backend/recentActivity.php', { userId }),
                ]);

                // Set state for stats
                if (res1.data.success) {
                    setActiveRequest(res1.data.pending_other || '0');
                    setPersonalReq(res1.data.self || '0');
                    setOtherCompleted(res1.data.completed_other || '0');
                }

                // Set state for table
                if (res2.data.success) {
                    setDocumentData(res2.data.documents || []);
                }
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                // Optionally set state for a general error message if needed
            }
        };

        fetchAll();
    }, []);

    // --- Data Table Columns (Enhanced with better visual widths) ---
    const columns = [
        {
            name: 'Requested ID',
            selector: (row) => row.id,
            width: '130px',
        },
        {
            name: 'Requested Document',
            selector: (row) => row.file_type,
            minWidth: '220px', // Increased width for readability
        },
        {
            name: 'Date Requested',
            selector: (row) => row.date_requested,
            minWidth: '150px',
        },
        {
            name: 'Status',
            minWidth: '120px',
            cell: (row) => {
                let colorClass;
                switch (row.status) {
                    case 'rejected':
                        colorClass = 'bg-red-100 text-red-700';
                        break;
                    case 'pending':
                        colorClass = 'bg-yellow-100 text-yellow-700 animate-pulse';
                        break;
                    case 'completed':
                        colorClass = 'bg-emerald-100 text-emerald-700';
                        break;
                    default:
                        colorClass = 'bg-gray-100 text-gray-500';
                }
                return (
                    <span
                        className={`px-3 py-1 text-sm font-semibold rounded-full ${colorClass} transition-colors duration-300`}
                    >
                        {/* Capitalize first letter */}
                        {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                    </span>
                );
            },
        },
        {
            name: 'Completion Date',
            selector: (row) => row.completion_date || 'N/A', // Handle null dates
            minWidth: '150px',
        },
    ];

    // --- Data for Overview Cards (Refined structure) ---
    const overviewItems = [
        { 
            label: 'Pending (Admin View)', 
            value: activeRequest, 
            icon: <HourglassBottomOutlinedIcon fontSize="large" />,
            color: 'border-yellow-500 text-yellow-700', // Yellow for pending/active
        },
        { 
            label: 'Completed for Others', 
            value: otherCompleted, 
            icon: <PendingActionsOutlinedIcon fontSize="large" />,
            color: 'border-blue-500 text-blue-700', // Blue for external actions
        },
        { 
            label: 'Personal Requests', 
            value: personalReq, 
            icon: <FactCheckOutlinedIcon fontSize="large" />,
            color: 'border-emerald-500 text-emerald-700', // Emerald for personal focus
        },
    ];

    // --- Data for Instruction Steps (Simplified titles for visual appeal) ---
    const instructionSteps = [
        {
            title: 'Verify Account',
            icon: <BadgeOutlinedIcon fontSize="inherit" />,
            desc: 'Create an account and await Admin approval after submitting ID.',
        },
        {
            title: 'Request Document',
            icon: <HowToRegOutlinedIcon fontSize="inherit" />,
            desc: 'Submit your request via the portal with required details.',
        },
        {
            title: 'Wait for Validation',
            icon: <TimelineOutlinedIcon fontSize="inherit" />,
            desc: 'Admin processes and validates your request in the backend.',
        },
        {
            title: 'Download & Claim',
            icon: <FileDownloadOutlinedIcon fontSize="inherit" />,
            desc: 'Download online or claim the physical copy in person.',
        },
    ];

    return (
        // Added generous padding and a light gray background to fill the screen
        <div className="p-4 sm:p-6 lg:p-8 w-full min-h-screen bg-gray-50 space-y-10">
            
            {/* Welcome Header */}
            <header className="animate-fade-in-up" style={{ animationDelay: '0ms' }}>
                <h1 className="text-4xl font-extrabold text-gray-800">
                    👋 Hello, Admin!
                </h1>
                <p className="text-gray-500 mt-2 text-lg">
                    Manage requests and view your activity summary here.
                </p>
            </header>

            {/* --- Overview Section --- */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-700 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    System Status
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {overviewItems.map((item, idx) => (
                        <div
                            key={idx}
                            className={`p-6 rounded-xl bg-white shadow-xl border-l-4 ${item.color}
                                      flex justify-between items-center transition-all duration-300 ease-in-out transform 
                                      hover:scale-[1.02] hover:shadow-2xl animate-fade-in-up`}
                            style={{ animationDelay: `${200 + idx * 100}ms` }}
                        >
                            <div>
                                <p className="text-lg font-semibold text-gray-500 mb-1">
                                    {item.label}
                                </p>
                                <p className="text-5xl font-extrabold text-gray-900 leading-none">
                                    {item.value}
                                </p>
                            </div>
                            <div className={`text-4xl p-3 rounded-full bg-opacity-10 ${item.color.replace('border', 'bg')}`}>
                                {item.icon}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- Instruction/Process Section --- */}
            <section className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-700 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                    Document Process Flow
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {instructionSteps.map((step, index) => (
                        <div
                            key={index}
                            className="relative bg-white p-5 rounded-xl border border-gray-100 shadow-md 
                                      flex flex-col items-center text-center transition-all transform duration-300 ease-in-out 
                                      hover:shadow-lg hover:-translate-y-1 animate-fade-in-up"
                            style={{ animationDelay: `${600 + index * 100}ms` }}
                        >
                            <div className="text-emerald-600 text-4xl mb-3">{step.icon}</div>
                            <h3 className="text-base font-bold text-gray-800 break-words mb-2">
                                {index + 1}. {step.title}
                            </h3>
                            <p className="text-xs text-gray-500">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- Recent Activity Section (The Table) --- */}
            <section 
                className="space-y-4 animate-fade-in-up" 
                style={{ animationDelay: '1000ms' }}
            >
                <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                    <div className="p-5 border-b border-gray-100 flex items-center">
                        <TimelineOutlinedIcon className="text-emerald-600 mr-2" />
                        <h2 className="text-xl font-bold text-gray-700">
                            Recent Activity
                        </h2>
                    </div>
                    {/* Render the Custom Table */}
                    <SimpleTable columns={columns} data={documentData} />
                </div>
            </section>

            {/* Animations (Kept original style block) */}
            <style>{`
              @keyframes fadeInUp {
                from { 
                  opacity: 0; 
                  transform: translateY(20px); 
                }
                to { 
                  opacity: 1; 
                  transform: translateY(0); 
                }
              }
              .animate-fade-in-up {
                animation: fadeInUp 0.5s ease-out both;
              }
            `}</style>
        </div>
    );
};

export default MainDashboard;