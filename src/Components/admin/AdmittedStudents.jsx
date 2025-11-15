import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaChildren, FaList } from 'react-icons/fa6'; 
import { motion } from 'framer-motion';
import DataTable from 'react-data-table-component';

const AdmittedStudents = () => {
    // State for the list of students and loading status
    const [admittedStudents, setAdmittedStudents] = useState([]); 
    const [loadingList, setLoadingList] = useState(true);

    // --- DATATABLE COLUMNS ---
    const studentColumns = [
        { name: 'ID', selector: row => row.id, width: '70px', sortable: true },
        { name: 'Student Name', selector: row => row.student_name, sortable: true, grow: 2 },
        { name: 'Level', selector: row => row.grade_level, width: '120px', sortable: true },
        { name: 'Parent', selector: row => row.parent_guardian_name, sortable: true },
        { name: 'Contact', selector: row => row.parent_contact, sortable: false },
        { name: 'Admitted On', selector: row => row.date_admitted, sortable: true }, 
    ];

    // Fetches all students for the list
    const fetchAllStudents = async () => {
        setLoadingList(true);
        try {
            const response = await axios.get('http://localhost/portal-backend/getAllDaycareStudents.php'); 
            
            if (response.data.success) {
                setAdmittedStudents(response.data.data);
            } else {
                 setAdmittedStudents([]);
            }
        } catch (error) {
            console.error("Error fetching students list:", error);
            toast.error("A network error occurred while loading the student list.");
            setAdmittedStudents([]);
        } finally {
            setLoadingList(false);
        }
    };

    useEffect(() => {
        // This runs automatically when the component mounts (or when Admin.jsx changes the key)
        fetchAllStudents();
    }, []); 

    return (
        <motion.div 
            className="p-8 bg-gray-50 min-h-screen" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-6xl mx-auto">
                <header className="mb-8 border-b pb-4">
                    <h1 className="text-3xl font-extrabold text-emerald-700 flex items-center gap-3">
                        <FaChildren className="h-8 w-8" /> Admitted Daycare Students Roster
                    </h1>
                    <p className="text-gray-500 mt-1">View and manage the list of currently admitted students.</p>
                </header>

                {/* --- DATA TABLE CONTAINER --- */}
                <div className="bg-white rounded-xl shadow-2xl p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <FaList className="text-emerald-600" /> Student List ({admittedStudents.length})
                    </h2>

                    {loadingList ? (
                        <p className="text-center text-gray-500 p-10">Loading student roster...</p>
                    ) : admittedStudents.length === 0 ? (
                        <p className="text-center text-gray-500 p-10">No students have been admitted yet.</p>
                    ) : (
                        <div className="overflow-x-auto border rounded-lg">
                            <DataTable
                                columns={studentColumns}
                                data={admittedStudents}
                                pagination
                                highlightOnHover
                                striped
                                customStyles={{
                                    headCells: {
                                        style: {
                                            fontWeight: "bold",
                                            backgroundColor: "#f0fdf4",
                                            color: "#047857",
                                        }
                                    }
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default AdmittedStudents;