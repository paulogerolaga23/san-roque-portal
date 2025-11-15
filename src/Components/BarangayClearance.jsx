import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.png';
import { QRCodeSVG } from 'qrcode.react';
import axios from 'axios';
import { toast } from 'react-toastify';

const BarangayClearance = () => {
  const [activeTab, setActiveTab] = useState('form');
  const [name, setName] = useState('Insert Name Here');
  const [address, setAddress] = useState('Insert Address Here');
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [user, setUser] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);


  useEffect(() => {
    const date = new Date();
    const formattedDate = `${date.getDate()} ${date.toLocaleString('default', { month: 'long' })} ${date.getFullYear()}`;
    setCurrentDate(formattedDate);

    const uniqueId = `Certificate Validation ID-${Date.now()}`;
    setQrValue(uniqueId);
  }, []);


  //Getting user info
  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      axios.post('http://localhost/portal-backend/getUser.php', { userId })
        .then(response => {
          if (response.data.success) {
            setUser(response.data.user);
            setAddress(response.data.user.address); // Set address from user data
          }
        })
        .catch(error => console.error("Error fetching user data:", error));
    }
  }, []);



  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleNameClick = () => {
    setIsEditingName(true);
  };

  const handleAddressClick = () => {
    setIsEditingAddress(true);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleAddressChange = (e) => {
    setAddress(e.target.value);
  };

  const handleBlurName = () => {
    if (name.trim() === '') {
      alert('Name field cannot be empty. Please enter a name.');
      setName('Insert Name Here');
    }
    setIsEditingName(false);
  };

  const handleBlurAddress = () => {
    if (address.trim() === '') {
      alert('Address field cannot be empty. Please enter an address.');
      setAddress('Insert Address Here');
    }
    setIsEditingAddress(false);
  };

  const handlePrint = () => {
    setShowConfirmModal(true);
  };

  const confirmPrint = () => {
    const printContents = document.getElementById('document-form').innerHTML;
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Document</title>
          <style>
            body { font-family: Arial, sans-serif; }
            .container { max-width: 600px; margin: auto; padding: 20px; }
            .text-center { text-align: center; }
            .font-bold { font-weight: bold; }
            .border { border: 1px solid #ccc; padding: 20px; }
            img { display: block; margin: 0 auto; height: 80px; width: 80px; }
            .qr-code { display: flex; justify-content: flex-end; margin-top: 20px; }
            @media print {
              .qr-code { justify-content: flex-end; }
            }
          </style>
        </head>
        <body>
          <div class="container">
            ${printContents.replace(/<button[^>]*>.*?<\/button>/g, '')}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
    setShowConfirmModal(false);

    // API call to save document
    const userId = localStorage.getItem('userId');
    const file_type = 'Barangay Clearance';
    const documentId = qrValue.replace('Certificate Validation ID-', '');
    const owner = 'self';

    if (file_type != null) {
      axios.post('http://localhost/portal-backend/saveDocument.php', {
        userId,
        file_type,
        documentId,
        owner,
      })
        .then(response => {
          if (response.data.success) {
            toast.success('Document request completed successfully!');
          } else {
            toast.error('Error saving document: ' + response.data.message);
          }
        })
        .catch(error => {
          console.error("Error saving document:", error);
          alert('An error occurred while saving the document.');
        });
    }

    // API endpoint
  };

  const cancelPrint = () => {
    setShowConfirmModal(false);
  };

  const handleSubmitRequest = () => {
    // Log the values for debugging
    console.log("Submitting with values:", { name, address });

    // API for other person
    const userId = localStorage.getItem('userId');
    const file_type = 'Barangay Clearance';
    const owner = 'other';

    if (address === 'Insert Address Here' || name === 'Insert Name Here') {
      toast.error("Please complete all the details needed");
    } else {
      axios
        .post('http://localhost/portal-backend/saveDocumentOthers.php', {
          userId,
          file_type,
          owner,
          name,
          address
        })
        .then(response => {
          if (response.data.success) {
            toast.success(response.data.message);
          } else {
            toast.error('Error saving document: ' + response.data.message);
          }
        })
        .catch(error => {
          console.error("Error saving document:", error);
          alert('An error occurred while saving the document.');
        });
    }
  };

  return (
    <div className="flex justify-center items-center h-auto mt-6 bg-gray-100">
      <div className="w-full max-w-2xl p-5 bg-white shadow-lg rounded">
        <h1 className="text-2xl font-bold mb-6 text-center">Barangay Clearance</h1>

        {/* Tabs */}
        <div className="flex mb-6 border-b justify-center">
          <button
            onClick={() => handleTabChange('document')}
            className={`px-4 py-2 font-semibold ${activeTab === 'document' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
          >
            Sample Document
          </button>
          <button
            onClick={() => handleTabChange('form')}
            className={`px-4 py-2 font-semibold ${activeTab === 'form' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
          >
            Request Form
          </button>
        </div>

        {/* Sample Document Tab */}
        {activeTab === 'document' && (
          <div className="border p-4 bg-white overflow-hidden" id="document-form">
            <div className='document-form'>
              <div className='flex justify-center'>
                <img src={logo} alt="" className='h-20 w-20' />
              </div>
              <h2 className="text-center text-lg font-bold mb-4">Barangay Clearance</h2>
              <p className="mb-4">This is to certify that <span className="font-bold">{user?.first_name} {user?.last_name}</span>,</p>
              <p className="mb-4">a resident of {user?.address}, is a person of good moral character and has no pending legal issues.</p>
              <p className="mb-4">This clearance is issued upon the request of the applicant for whatever purpose it may serve.</p>
              <p className="mb-4">Issued this <span className="font-bold">{currentDate}</span>.</p>
              <div className="text-center mt-10">
                <p>____________________</p>
                <p>Barangay Official</p>
                <p>Barangay XYZ</p>
              </div>
              {/* QR Code */}
              <div className="qr-code flex justify-end">
                <QRCodeSVG value={qrValue} size={100} />
              </div>
            </div>
          </div>
        )}

        {/* Request Form Tab */}
        {activeTab === 'form' && (
          <div className="border p-4 bg-white overflow-hidden">
            <div className='flex justify-center'>
              <img src={logo} alt="" className='h-20 w-20' />
            </div>
            <h2 className="text-center text-lg font-bold mb-4">Barangay Clearance</h2>
            <p className="mb-4">
              This is to certify that {' '}
              <span
                className="font-bold cursor-pointer text-red-500"
                onClick={handleNameClick}
              >
                {isEditingName ? (
                  <input
                    type="text"
                    value={name}
                    onChange={handleNameChange}
                    onBlur={handleBlurName}
                    className="border rounded p-1"
                    autoFocus
                  />
                ) : (
                  name
                )}
              </span>,
            </p>
            <p className="mb-4">a resident of {' '}
              <span
                className="font-bold cursor-pointer text-red-500"
                onClick={handleAddressClick}
              >
                {isEditingAddress ? (
                  <input
                    type="text"
                    value={address}
                    onChange={handleAddressChange}
                    onBlur={handleBlurAddress}
                    className="border rounded p-1"
                    autoFocus
                  />
                ) : (
                  address
                )}
              </span>, is a person of good moral character and has no pending legal issues.</p>
            <p className="mb-4">This clearance is issued upon the request of the applicant for whatever purpose it may serve.</p>
            <p className="mb-4">Issued this <span className="font-bold">{currentDate}</span>.</p>
            <div className="text-center mt-10">
              <p>____________________</p>
              <p>Barangay Official</p>
              <p>Barangay XYZ</p>
            </div>
            {/* Submit Request Button */}
            <div className="text-center mt-4">
              <button
                className="bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700 shadow-md transition-colors duration-300"
                onClick={handleSubmitRequest}
              >
                Submit Request
              </button>

            </div>
          </div>
        )}

        {/* Print Button */}
        {activeTab === 'document' && (
          <div className="text-center mt-4">
            <button
              onClick={handlePrint}
              className="bg-emerald-500 text-white py-2 px-4 rounded hover:bg-emerald-600"
            >
              Print Document
            </button>
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-4 rounded shadow-lg">
              <h3 className="text-lg font-bold mb-2">Confirmation</h3>
              <p>Are you sure you want to print this document?</p>
              <div className="mt-4 flex justify-end">
                <button onClick={cancelPrint} className="mr-2 bg-gray-300 text-gray-800 px-4 py-2 rounded">
                  Cancel
                </button>
                <button onClick={confirmPrint} className="bg-emerald-500 text-white px-4 py-2 rounded">
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BarangayClearance;
