import React, { useState } from 'react';

const NationalID = () => {
  const [activeTab, setActiveTab] = useState('self');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="flex justify-center items-center h-auto mt-6 bg-gray-100">
      <div className="w-full max-w-lg p-5 bg-white shadow-lg rounded">
        <h1 className="text-2xl font-bold mb-6 text-center">Request National ID</h1>

        {/* Tabs */}
        <div className="flex mb-6 border-b justify-center">
          <button
            onClick={() => handleTabChange('self')}
            className={`px-4 py-2 font-semibold ${
              activeTab === 'self' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'
            }`}
          >
            For Yourself
          </button>
          <button
            onClick={() => handleTabChange('other')}
            className={`px-4 py-2 font-semibold ${
              activeTab === 'other' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'
            }`}
          >
            For Other User
          </button>
        </div>

        {/* Form for "For Yourself" */}
        {activeTab === 'self' && (
          <div>
            <form>
              <div className="mb-4 flex gap-4">
                <div className="flex-1">
                  <label className="block text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    placeholder="First Name"
                    value='James'
                    className="w-full p-2 border rounded"
                    disabled
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    placeholder="Last Name"
                    value='Doe'
                    className="w-full p-2 border rounded "
                  disabled/>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Address</label>
                <input
                  type="text"
                  placeholder="Enter your address"
                  value="Parian"
                  className="w-full p-2 border rounded"
                  disabled
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Birth Date</label>
                <input
                  type="date"
                  className="w-full p-2 border rounded"
                  value='2000-12-28'
                  disabled
                />
              </div>
              <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                Submit Request
              </button>
            </form>
          </div>
        )}

        {/* Form for "For Other User" */}
        {activeTab === 'other' && (
          <div>
            <form>
              <div className="mb-4 flex gap-4">
                <div className="flex-1">
                  <label className="block text-gray-700 mb-2">First Name of Other User</label>
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-700 mb-2">Last Name of Other User</label>
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Address of Other User</label>
                <input
                  type="text"
                  placeholder="Enter the address"
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Birth Date of Other User</label>
                <input
                  type="date"
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Relationship to Other User</label>
                <input
                  type="text"
                  placeholder="Enter your relationship (e.g., parent, guardian)"
                  className="w-full p-2 border rounded"
                />
              </div>
              <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                Submit Request
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default NationalID;
