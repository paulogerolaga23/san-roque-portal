import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import ReportOutlinedIcon from '@mui/icons-material/ReportOutlined';
import DashboardCustomizeOutlinedIcon from '@mui/icons-material/DashboardCustomizeOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import ChildCareOutlinedIcon from '@mui/icons-material/ChildCareOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import ExitToAppOutlinedIcon from '@mui/icons-material/ExitToAppOutlined';

import AdminDashboard from '../Components/admin/AdminDashboard';
import UserManagement from '../Components/admin/UserManagement';
import Reports from '../Components/Reports';
import EventPage from '../Components/admin/EventPage';
import CensusPage from '../Components/admin/CensusPage';
import SuggestionReports from '../Components/admin/SuggestionReports';
import DaycareAdmission from '../Components/admin/DaycareAdmission';
import AdmittedStudents from '../Components/admin/AdmittedStudents';

const Admin = () => {
    const SIDEBAR_WIDTH_CLASS = 'w-64';

    const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
    const [activePanel, setActivePanel] = useState('Dashboard');
    const [isDaycareDropdownOpen, setDaycareDropdownOpen] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const handleResize = () => {
            setSidebarOpen(window.innerWidth >= 768);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => {
        setSidebarOpen(!isSidebarOpen);
    };

    const triggerRefresh = () => {
        setRefreshKey(prevKey => prevKey + 1);
    };

    const changePanel = (tab) => {
        setActivePanel(tab);
        if (window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    };

    const toggleDaycareDropdown = () => {
        setDaycareDropdownOpen(!isDaycareDropdownOpen);
    };

    const logout = () => {
        localStorage.removeItem('userId');
        localStorage.removeItem('role');
        if (window.innerWidth < 768) {
            setSidebarOpen(false);
        }
        navigate('/login');
    };

    const navigateToHome = () => {
        navigate('/');
        if (window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    };

    const navItems = [
        { label: 'Dashboard', icon: <DashboardCustomizeOutlinedIcon />, panel: 'Dashboard' },
        { label: 'User Management', icon: <PeopleAltOutlinedIcon />, panel: 'User Management' },
        {
            label: 'Daycare',
            icon: <ChildCareOutlinedIcon />,
            panel: 'Daycare Admission',
            isDropdown: true,
            subItems: [
                { label: 'New Admission', icon: <AssignmentOutlinedIcon />, panel: 'Daycare Admission' },
                { label: 'Admitted Students', icon: <GroupOutlinedIcon />, panel: 'Admitted Students' },
            ]
        },
        { label: 'Reports', icon: <ReportOutlinedIcon />, panel: 'Reports' },
        { label: 'Events', icon: <CalendarMonthOutlinedIcon />, panel: 'Events' },
        { label: 'Census', icon: <AssignmentOutlinedIcon />, panel: 'Census' },
        { label: 'Suggestions', icon: <AssignmentOutlinedIcon />, panel: 'Suggestions' },
    ];

    const NavItem = ({ item }) => {
        const isCurrentPanel = activePanel === item.panel;
        const isParentDropdown = item.isDropdown;
        const isSubPanelActive = isParentDropdown && item.subItems.some(sub => sub.panel === activePanel);

        if (isParentDropdown) {
            return (
                <li key={item.label}>
                    <div
                        onClick={toggleDaycareDropdown}
                        className={`
                            flex items-center justify-between space-x-4 p-3 rounded-lg cursor-pointer
                            transition-all duration-300 ease-in-out
                            hover:bg-emerald-600 hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] active:opacity-80
                            ${isDaycareDropdownOpen || isSubPanelActive ? 'bg-emerald-700 shadow-xl' : ''}
                        `}
                        tabIndex={0}
                        role="button"
                        onKeyDown={(e) => { if (e.key === 'Enter') toggleDaycareDropdown(); }}
                        aria-expanded={isDaycareDropdownOpen}
                    >
                        <div className="flex items-center space-x-4">
                            <span className="text-3xl">{item.icon}</span>
                            <span className="font-semibold text-lg select-none tracking-wide">
                                {item.label}
                            </span>
                        </div>
                        {isDaycareDropdownOpen ? <ExpandMoreIcon /> : <ChevronRightIcon />}
                    </div>

                    <ul className={`
                        pl-4 pt-2 transition-all duration-300 ease-in-out overflow-hidden
                        ${isDaycareDropdownOpen ? 'max-h-60 opacity-100 mt-2' : 'max-h-0 opacity-0'}
                    `}>
                        {item.subItems.map(subItem => (
                            <li
                                key={subItem.label}
                                onClick={() => changePanel(subItem.panel)}
                                className={`
                                    flex items-center space-x-4 p-3 rounded-lg cursor-pointer
                                    transition-all duration-300 ease-in-out
                                    hover:bg-emerald-600 hover:shadow-lg hover:scale-[1.07] active:scale-[0.95] active:opacity-80
                                    ${activePanel === subItem.panel ? 'bg-emerald-700 shadow-xl scale-[1.07]' : ''}
                                    mt-1
                                `}
                                tabIndex={0}
                                role="button"
                                onKeyDown={(e) => { if (e.key === 'Enter') changePanel(subItem.panel); }}
                                aria-current={activePanel === subItem.panel ? 'page' : undefined}
                            >
                                <span className="text-xl">{subItem.icon}</span>
                                <span className="font-medium text-base select-none tracking-wide">
                                    {subItem.label}
                                </span>
                            </li>
                        ))}
                    </ul>
                </li>
            );
        }

        return (
            <li
                key={item.label}
                onClick={() => changePanel(item.panel)}
                className={`
                    flex items-center space-x-4 p-3 rounded-lg cursor-pointer
                    transition-all duration-300 ease-in-out
                    hover:bg-emerald-600 hover:shadow-2xl hover:scale-[1.07] active:scale-[0.95] active:opacity-80
                    ${isCurrentPanel ? 'bg-emerald-700 shadow-2xl scale-[1.1]' : ''}
                `}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => { if (e.key === 'Enter') changePanel(item.panel); }}
                aria-current={isCurrentPanel ? 'page' : undefined}
            >
                <span className="text-3xl">{item.icon}</span>
                <span className="font-semibold text-lg select-none tracking-wide">
                    {item.label}
                </span>
            </li>
        );
    };

    return (
        <div className="flex min-h-screen bg-gray-50 overflow-x-hidden">
            <div
                className={`
                    fixed md:hidden left-0 top-1/2 transform -translate-y-1/2 
                    bg-emerald-700 rounded-r-lg shadow-lg flex items-center p-3 z-50 
                    transition-all duration-300 ease-in-out cursor-pointer
                    ${isSidebarOpen ? 'hidden' : 'flex'} 
                `}
                onClick={toggleSidebar}
                aria-label="Toggle sidebar"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') toggleSidebar(); }}
            >
                <MenuIcon className="text-white text-3xl" />
            </div>

            <aside
                className={`
                    fixed md:static inset-y-0 left-0 ${SIDEBAR_WIDTH_CLASS} p-6
                    bg-gradient-to-b from-emerald-900 to-emerald-700 text-white shadow-xl z-40
                    transform transition-transform duration-500 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}
                    md:translate-x-0 md:opacity-100
                    select-none flex flex-col overflow-y-auto flex-shrink-0
                `}
                style={{ touchAction: 'none' }}
            >
                <h2
                    className="text-3xl font-extrabold mb-10 tracking-tight select-none drop-shadow-lg animate-slideFadeIn cursor-pointer hover:text-emerald-300 transition-colors duration-200"
                    onClick={navigateToHome}
                    tabIndex={0}
                    role="link"
                    onKeyDown={(e) => { if (e.key === 'Enter') navigateToHome(); }}
                >
                    Admin Dashboard
                </h2>

                <nav className="flex-grow">
                    <ul className="space-y-6">
                        {navItems.map((item) => <NavItem key={item.label} item={item} />)}
                    </ul>
                </nav>

                <div className="mt-8 pt-4 border-t border-emerald-600">
                    <button
                        onClick={logout}
                        className="w-full flex items-center space-x-4 p-3 rounded-lg cursor-pointer
                            transition-all duration-300 ease-in-out bg-red-600
                            hover:bg-red-700 hover:shadow-2xl hover:scale-[1.05] active:scale-[0.98] active:opacity-80 text-white"
                        tabIndex={0}
                        role="button"
                        aria-label="Logout"
                    >
                        <span className="text-3xl"><ExitToAppOutlinedIcon /></span>
                        <span className="font-semibold text-lg select-none tracking-wide">
                            Logout
                        </span>
                    </button>
                </div>
            </aside>

            {isSidebarOpen && window.innerWidth < 768 && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden backdrop-blur-sm transition-opacity duration-300 ease-in-out"
                    onClick={toggleSidebar}
                    aria-hidden="true"
                />
            )}

            <div 
                className="flex-grow flex flex-col min-h-screen relative overflow-y-auto"
            >
                <header className="flex items-center justify-between p-6 bg-white shadow sticky top-0 z-20 border-b border-emerald-200 animate-slideFadeIn">
                    <h1 className="text-3xl font-extrabold text-emerald-900 tracking-wide select-none drop-shadow-sm">
                        {activePanel}
                    </h1>
                    <div className="w-8" />
                </header>

                <main
                    className="flex-grow flex flex-col p-4 sm:p-8 bg-white w-full"
                    style={{ minHeight: 'calc(100vh - 88px)' }}
                >
                    <div className="w-full">
                        {activePanel === 'Dashboard' && <AdminDashboard />}
                        {activePanel === 'User Management' && <UserManagement />}

                        {activePanel === 'Daycare Admission' && (
                            <DaycareAdmission 
                                onSuccessfulAdmission={triggerRefresh} 
                                navigateToPanel={changePanel} 
                            />
                        )}
                        {activePanel === 'Admitted Students' && <AdmittedStudents key={refreshKey} />}

                        {activePanel === 'Reports' && <Reports />}
                        {activePanel === 'Events' && <EventPage />}
                        {activePanel === 'Census' && <CensusPage />}
                        {activePanel === 'Suggestions' && <SuggestionReports />}
                    </div>
                </main>
            </div>

            <style>{`
                /* Additional styles if needed */
            `}</style>
        </div>
    );
};

export default Admin;
