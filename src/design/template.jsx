import React,  { useState, useEffect } from "react";
import logo from "../assets/logo.jpg"; // Replace with the actual logo path

const NewResidency = () => {
    const [activeTab, setActiveTab] = useState('document');




    const handleTabChange = (tab) => {
        setActiveTab(tab);
      };

  return (
    <div className="flex justify-center items-center h-auto mt-6 bg-gray-100">
    <div className="w-auto  p-5 bg-white shadow-lg rounded">
      <h1 className="text-2xl font-bold mb-6 text-center">Certificate of Indigency</h1>

      {/* Tabs */}
      <div className="flex mb-6 border-b justify-center">
        <button
          onClick={() => handleTabChange('document')}
          className={`px-4 py-2 font-semibold ${activeTab === 'document' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
        >
          Download Section
        </button>
        <button
          onClick={() => handleTabChange('form')}
          className={`px-4 py-2 font-semibold ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
        >
          Request Form
        </button>
      </div>

      {/* Sample Document Tab */}
      {activeTab === 'document' && (<div></div>)}

      {/* Request Form Tab */}
      {activeTab === 'form' && (<div></div>)}


    </div>
  </div>
  );
};

export default NewResidency;
