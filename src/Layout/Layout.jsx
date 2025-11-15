import React from 'react';
import { useLocation } from 'react-router-dom';
import Router from '../Routes/Router';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import ChatSupport from '../Pages/ChatSupport';

const Layout = ({ children }) => {
  const location = useLocation();

  // Hide layout UI for auth pages
  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';

  // Hide header & footer for dashboard & admin routes
  const isDashboardOrAdmin =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/admin');

  const hideLayout = isAuthPage || isDashboardOrAdmin;

  return (
    <>
      {children}
      <ChatSupport />

      {!hideLayout && <div className="footer"><Header /></div>}

      <Router />

      {!hideLayout && <div className="footer"><Footer /></div>}
    </>
  );
};

export default Layout;