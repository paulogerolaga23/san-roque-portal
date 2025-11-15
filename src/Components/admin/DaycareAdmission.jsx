import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaUser, FaSchool, FaHouseChimney, FaCalendarCheck, FaChildren, FaGraduationCap } from 'react-icons/fa6'; 
import { FaBirthdayCake, FaPhone } from 'react-icons/fa'; 
import { motion } from 'framer-motion';

// --- InputField Helper Component (Kept) ---
const InputField = ({ label, name, type = 'text', icon: Icon, error, formData, handleChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-emerald-500">
                <Icon className="h-5 w-5" />
            </div>
            <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className={`w-full pl-10 pr-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition duration-150`}
                required
            />
        </div>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
);

// --- SelectField Helper Component (Kept) ---
const SelectField = ({ label, name, options, icon: Icon, error, formData, handleChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-emerald-500">
                <Icon className="h-5 w-5" />
            </div>
            <select
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className={`w-full pl-10 pr-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-emerald-500 focus:border-emerald-500 bg-white transition duration-150 appearance-none`}
                required
            >
                <option value="" disabled>{`Select ${label}`}</option>
                {options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
        </div>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
);
// ----------------------------------------------------


const DaycareAdmission = ({ onSuccessfulAdmission, navigateToPanel }) => {
    const [formData, setFormData] = useState({
        studentName: '',
        studentBirthday: '',
        studentGender: 'Male',
        parentGuardianName: '',
        parentContact: '',
        parentAddress: '',
        gradeLevel: '',
        dateAdmitted: new Date().toISOString().split('T')[0],
    });
    
    const [studentCount, setStudentCount] = useState(0); 
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    

    const gradeLevels = ['Nursery', 'Kinder 1', 'Kinder 2'];
    const genders = ['Male', 'Female', 'Other'];

    // --- FETCH FUNCTION (Only count remains) ---
    const fetchStudentCount = async () => {
        try {
            const response = await axios.get('http://localhost/portal-backend/countDaycareStudents.php');
            if (response.data.success) {
                setStudentCount(response.data.total_students);
            }
        } catch (error) {
            console.error("Error fetching student count:", error);
            setStudentCount(0); 
        }
    };
    
    useEffect(() => {
        fetchStudentCount();
    }, []);
    // -----------------------

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.studentName.trim()) newErrors.studentName = 'Student name is required.';
        if (!formData.studentBirthday) newErrors.studentBirthday = 'Birthday is required.';
        if (!formData.parentGuardianName.trim()) newErrors.parentGuardianName = 'Parent/Guardian name is required.';
        if (!formData.parentContact.match(/^09\d{9}$/)) newErrors.parentContact = 'Must be a valid 11-digit number (e.g., 09xxxxxxxxx).';
        if (!formData.gradeLevel) newErrors.gradeLevel = 'Grade level is required.';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) {
            toast.error("Please fill all required fields correctly.");
            return;
        }

        setIsSubmitting(true);
        const teacherId = localStorage.getItem('userId'); 

        try {
            const payload = { ...formData, teacherId: teacherId };

            const response = await axios.post(
                'http://localhost/portal-backend/admitDaycareStudent.php',
                payload,
                { headers: { 'Content-Type': 'application/json' } }
            );

            if (response.data.success) {
                toast.success("Student admitted successfully! Check the 'Admitted Students' list.");
                
                // 1. Refresh the student count on this page
                fetchStudentCount(); 
                
                // 2. Trigger refresh on the AdmittedStudents list component
                if (onSuccessfulAdmission) {
                    onSuccessfulAdmission(); 
                }
                
                // Reset form fields 
                setFormData({
                    studentName: '',
                    studentBirthday: '',
                    studentGender: 'Male',
                    parentGuardianName: '',
                    parentContact: '',
                    parentAddress: '',
                    gradeLevel: '',
                    dateAdmitted: new Date().toISOString().split('T')[0],
                });
            } else {
                toast.error(response.data.message || "Failed to admit student. Check server logs.");
            }
        } catch (error) {
            console.error("Admission Error:", error);
            toast.error("A network error occurred during submission.");
        } finally {
            setIsSubmitting(false);
        }
    };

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
                        <FaGraduationCap className="h-8 w-8" /> New Daycare Student Admission
                    </h1>
                    <p className="text-gray-500 mt-1">Enroll new students into the daycare program.</p>
                </header>
                
                {/* --- OVERVIEW CARDS (CLICKABLE) --- */}
                <div className="mb-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div 
                            className="
                                bg-emerald-100 p-4 rounded-xl shadow flex items-center justify-between
                                cursor-pointer hover:bg-emerald-200 transition duration-300 transform hover:scale-[1.03]
                            "
                            onClick={() => navigateToPanel('Admitted Students')}
                            role="link"
                            tabIndex={0}
                        >
                            <div>
                                <p className="text-sm font-medium text-emerald-700">Total Students Admitted</p>
                                <p className="text-4xl font-extrabold text-emerald-900">{studentCount}</p>
                            </div>
                            <FaChildren className="w-10 h-10 text-emerald-600 opacity-70" />
                        </div>
                    </div>
                </div>
                {/* ------------------------ */}

                {/* --- ADMISSION FORM --- */}
                <div className="bg-white rounded-xl shadow-2xl p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Enroll New Student</h2>
                    <form onSubmit={handleSubmit} className="space-y-8">
                        
                        {/* Student Information */}
                        <div className="space-y-4 border p-6 rounded-xl bg-emerald-50/50">
                            <h2 className="text-xl font-bold text-emerald-600 mb-4 flex items-center gap-2"><FaUser /> Student Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField label="Full Name" name="studentName" icon={FaUser} error={errors.studentName} formData={formData} handleChange={handleChange} />
                                <InputField label="Date of Birth" name="studentBirthday" type="date" icon={FaBirthdayCake} error={errors.studentBirthday} formData={formData} handleChange={handleChange} />
                                <SelectField label="Gender" name="studentGender" options={genders} icon={FaUser} formData={formData} handleChange={handleChange} />
                                <SelectField label="Grade/Level" name="gradeLevel" options={gradeLevels} icon={FaSchool} error={errors.gradeLevel} formData={formData} handleChange={handleChange} />
                            </div>
                        </div>
                        
                        {/* Parent/Guardian Information */}
                        <div className="space-y-4 border p-6 rounded-xl bg-gray-50">
                            <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2"><FaUser /> Parent/Guardian Details</h2>
                            <InputField label="Parent/Guardian Name" name="parentGuardianName" icon={FaUser} error={errors.parentGuardianName} formData={formData} handleChange={handleChange} />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField label="Contact Number" name="parentContact" type="tel" icon={FaPhone} error={errors.parentContact} formData={formData} handleChange={handleChange} />
                                <InputField label="Date Admitted" name="dateAdmitted" type="date" icon={FaCalendarCheck} value={formData.dateAdmitted} error={errors.dateAdmitted} formData={formData} handleChange={handleChange} />
                            </div>
                            <InputField label="Residential Address" name="parentAddress" icon={FaHouseChimney} formData={formData} handleChange={handleChange} />
                        </div>

                        {/* SUBMIT BUTTON */}
                        <div className="pt-4">
                            <motion.button
                                type="submit"
                                className={`w-full py-3 text-lg font-bold rounded-lg shadow-md transition duration-300 ${
                                    isSubmitting ? 'bg-emerald-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                }`}
                                disabled={isSubmitting}
                                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                            >
                                {isSubmitting ? 'Submitting Admission...' : 'Admit Student'}
                            </motion.button>
                        </div>
                    </form>
                </div>
                
            </div>
        </motion.div>
    );
};

export default DaycareAdmission;