
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../Pages/Home';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import Test from '../Pages/Test';
import Homepage from '../Pages/Homepage';
import Dashboard from '../Pages/Dashboard';
import Admin from '../Pages/Admin';
import Validation from '../Pages/Validation';
import Indegency from '../design/Indegency';
import About from '../Pages/About';
import EditDocxWithMammoth from '../Test/EditDocxWithMammoth ';
import DailyNews from '../Pages/DailyNews';
import CertificateRequestPanel from "../Services/CertificateRequestPanel";
import Faq from "../Styling/Faq";

const ProtectedRoute = ({ element, allowedRoles }) => {
  const role = localStorage.getItem('role');
  const userId = localStorage.getItem('userId');

  if (!userId || !allowedRoles.includes(role)) {
   
    return <Navigate to="/login" replace />;
  }

  return element;
};

const Router = () => {
  return (
    <Routes>
      <Route path='/' element={<Homepage />} />
      
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path="/about" element={<About />} />
       <Route path="/news" element={<DailyNews />} />
      <Route path='/verify/:documentID' element={<Validation />} />
      <Route path='/indigency' element={<Indegency />} />
      <Route path='/certificaterequest' element={<CertificateRequestPanel />} />
      <Route path= '/faq' element = {<Faq/>}/>
      <Route path='/test' element={<EditDocxWithMammoth />} />
      
      
     
      <Route
        path='/dashboard'
        element={
          <ProtectedRoute
            element={<Dashboard />}
            allowedRoles={['user']} 
          />
        }
      />
      <Route
        path='/admin'
        element={
          <ProtectedRoute
            element={<Admin />}
            allowedRoles={['admin']} 
          />
        }
      />

      
    </Routes>
  );
};

export default Router;