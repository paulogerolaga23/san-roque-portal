import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import TaskOutlinedIcon from '@mui/icons-material/TaskOutlined';
import NoteAddOutlinedIcon from '@mui/icons-material/NoteAddOutlined';
import DashboardCustomizeOutlinedIcon from '@mui/icons-material/DashboardCustomizeOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsIcon from '@mui/icons-material/Settings';
import ExitToAppOutlinedIcon from '@mui/icons-material/ExitToAppOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';

import MainDashboard from '../Components/MainDashboard';
import IndigencyPage from '../Components/IndigencyPage';
import NewResidency from '../Components/NewResidency';
import Clearance from '../Components/Clearance';
import Profile from '../Components/Profile';

import Swal from 'sweetalert2';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [activePanel, setActivePanel] = useState('Dashboard');
    const [dragStartX, setDragStartX] = useState(null);
    const [dragCurrentX, setDragCurrentX] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    const navigate = useNavigate();

    // --- Component Logic ---

    // Fetch user data on mount
    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (userId) {
            axios
                .post('http://localhost/portal-backend/getUser.php', { userId })
                .then((res) => {
                    if (res.data.success) setUser(res.data.user);
                    else setUser(null);
                })
                .catch((err) => console.error('Error fetching user data:', err));
        }
    }, []);

    // Scroll listener
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Welcome toast
    useEffect(() => {
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Welcome back!',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
        });
    }, []);

    // Handle sidebar open state based on window width
    useEffect(() => {
        const handleResize = () => {
            setSidebarOpen(window.innerWidth >= 768);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Mobile swipe handlers
    const onTouchStart = (e) => {
        setDragStartX(e.touches[0].clientX);
    };
    const onTouchMove = (e) => {
        setDragCurrentX(e.touches[0].clientX);
    };
    const onTouchEnd = () => {
        if (dragStartX !== null && dragCurrentX !== null) {
            const diff = dragCurrentX - dragStartX;
            if (diff > 50) {
                setSidebarOpen(true);
            } else if (diff < -50) {
                setSidebarOpen(false);
            }
        }
        setDragStartX(null);
        setDragCurrentX(null);
    };

    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    const changePanel = (tab) => {
        setActivePanel(tab);
        if (window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    };

    const navigateToHome = () => {
        navigate('/');
    };

    // LOGOUT FUNCTION: Clears session and redirects to login
    const logout = () => {
        localStorage.removeItem('userId');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const navItems = [
        { label: 'Dashboard', icon: <DashboardCustomizeOutlinedIcon />, panel: 'Dashboard' },
        { label: 'Certificate of Residency', icon: <TaskOutlinedIcon />, panel: 'Certificate of Residency' },
        { label: 'Certificate of Indigency', icon: <InsertDriveFileOutlinedIcon />, panel: 'Certificate of Indigency' },
        { label: 'Barangay Clearance', icon: <NoteAddOutlinedIcon />, panel: 'Barangay Clearance' },
        { label: 'Profile', icon: <SettingsIcon />, panel: 'Profile' }
    ];

    // Determine if nav should be locked (disabled) if user not verified
    const isNavLocked = user?.status !== 'verified';

    const NavItem = ({ item }) => {
        const isCurrentPanel = activePanel === item.panel;
        const isProfileOrLogout = item.label === 'Profile';

        const handleClick = () => {
            if (item.label === 'Profile') {
                changePanel('Profile');
            } else if (item.label === 'Logout') {
                logout();
            } else if (!isNavLocked) {
                changePanel(item.panel);
            } else {
                Swal.fire({
                    title: 'Access Restricted',
                    text: 'Please verify your account to access this section.',
                    icon: 'warning',
                    showConfirmButton: true,
                    confirmButtonText: 'Got it!',
                    confirmButtonColor: '#10B981',
                    background: '#f0fdf4',
                    color: '#065f46',
                    backdrop: `
                    rgba(0, 0, 0, 0.4)
                    left top
                    no-repeat
                    `,
                    showClass: {
                        popup: 'animate__animated animate__fadeInDown',
                    },
                    hideClass: {
                        popup: 'animate__animated animate__fadeOutUp',
                    },
                });
            }
        };

        const baseClasses = `
            flex items-center space-x-3 p-3 rounded-lg
            transition-all duration-300 ease-in-out
            active:scale-[0.98] select-none
        `;

        let itemClasses;
        let iconClasses = "text-xl";

        if (isProfileOrLogout) {
            // Profile button styling (similar to Admin logout footer)
            itemClasses = `
                ${baseClasses} cursor-pointer
                bg-emerald-600 shadow-md
                hover:bg-emerald-500 hover:shadow-lg hover:scale-[1.03]
                ${isCurrentPanel ? 'bg-emerald-500 shadow-lg scale-[1.05]' : ''}
            `;
            iconClasses = "text-white text-xl"; // Ensure consistent icon size
        } else {
            // Standard navigation item styling (copied from Admin.jsx style)
            itemClasses = `
                ${baseClasses} 
                ${isNavLocked
                    ? 'cursor-not-allowed opacity-50 select-none'
                    : 'cursor-pointer hover:bg-emerald-600 hover:shadow-2xl hover:scale-[1.07]'
                }
                ${isCurrentPanel && !isNavLocked
                    ? 'bg-emerald-700 shadow-2xl scale-[1.1]' // Active styling from Admin.jsx
                    : ''
                }
            `;
        }

        return (
            <li
                key={item.label}
                onClick={handleClick}
                className={itemClasses}
            >
                <span className={iconClasses}>{item.icon}</span>
                <span className="font-semibold text-lg select-none">{item.label}</span>
            </li>
        );
    };


    return (
        <div
            className="flex min-h-screen bg-gray-50 overflow-x-hidden"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            {/* Hamburger + Title on Mobile (FIXED: hidden when sidebar is open) */}
            <div className={`fixed md:hidden flex items-center left-0 top-1/2 -translate-y-1/2 z-40 ${isSidebarOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                <button
                    onClick={toggleSidebar}
                    className="p-2 bg-emerald-600 rounded-r-lg shadow-lg hover:bg-emerald-500 transition-colors duration-300"
                    aria-label="Toggle sidebar"
                >
                    <MenuIcon className="text-white" />
                </button>
                <span className="ml-2 px-3 py-1 bg-emerald-700 text-white font-semibold rounded-md shadow-lg truncate max-w-[200px]">
                    {activePanel}
                </span>
            </div>

            {/* Sidebar (STYLED LIKE ADMIN.JSX) */}
            <aside
                className={`
                    fixed md:static inset-y-0 left-0 w-64 p-6 
                    bg-gradient-to-b from-emerald-900 to-emerald-700 text-white shadow-xl z-30
                    transform transition-transform duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    md:translate-x-0 flex flex-col
                `}
                style={{ touchAction: 'none' }}
            >
                {/* Dashboard Title linked to Home */}
                <h2
                    onClick={navigateToHome}
                    className="text-3xl font-extrabold mb-10 tracking-tight select-none drop-shadow-lg cursor-pointer hover:text-emerald-300 transition-colors duration-200"
                >
                    Resident&apos;s Dashboard
                </h2>

                <nav className="flex-grow">
                    <ul className="space-y-6"> {/* Used space-y-6 for Admin style spacing */}
                        {navItems.filter(item => item.label !== 'Profile').map((item) => (
                            <NavItem key={item.label} item={item} />
                        ))}
                    </ul>
                </nav>

                {/* Footer Buttons Container (STYLED LIKE ADMIN.JSX) */}
                <div className="mt-auto pt-6 border-t border-emerald-600 space-y-3">
                    {/* Profile Button */}
                    <NavItem item={navItems.find(item => item.label === 'Profile')} />

                    {/* LOGOUT BUTTON */}
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 p-3 rounded-lg
                            bg-red-600 shadow-md
                            hover:bg-red-700 hover:shadow-lg hover:scale-[1.03]
                            transition-transform duration-300
                            active:scale-[0.98]
                            select-none text-white"
                    >
                        <ExitToAppOutlinedIcon className="text-white text-xl" />
                        <span className="font-semibold text-lg">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {isSidebarOpen && window.innerWidth < 768 && (
                <div
                    className="fixed inset-0 bg-black opacity-40 z-20 md:hidden"
                    onClick={toggleSidebar}
                    aria-hidden="true"
                />
            )}

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out">
                <header className={`flex items-center justify-between p-5 bg-white shadow sticky top-0 z-10 transition-colors duration-500 ${scrolled ? 'border-b border-emerald-200' : ''}`}>
                    <div className="w-6 md:hidden" />
                    <h1 className="text-2xl font-extrabold text-emerald-900 tracking-wide select-none">
                        {activePanel}
                    </h1>
                    {/* Empty div for spacing */}
                    <div className="w-8" />
                </header>

                <main
                    className="flex-grow flex flex-col p-4 md:p-6 bg-white w-full animate-fadeIn"
                    style={{
                        touchAction: 'pan-y',
                        minHeight: 'calc(100vh - 64px)',
                    }}
                >
                    <div className="w-full">
                        {activePanel === 'Dashboard' && <MainDashboard />}
                        {activePanel === 'Barangay Clearance' && <Clearance />}
                        {activePanel === 'Certificate of Indigency' && <IndigencyPage />}
                        {activePanel === 'Certificate of Residency' && <NewResidency />}
                        {activePanel === 'Profile' && <Profile />}
                    </div>
                </main>
            </div>

            {/* FadeIn Animation */}
            <style>{`
                @keyframes fadeIn {
                    from {opacity: 0; transform: translateY(15px);}
                    to {opacity: 1; transform: translateY(0);}
                }
                .animate-fadeIn {
                    animation: fadeIn 0.4s ease forwards;
                }
            `}</style>
        </div>
    );
};

export default Dashboard;