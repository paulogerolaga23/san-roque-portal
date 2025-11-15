import React from 'react';
import { Modal, Button } from '@mui/material';
import logo from '../assets/logo.png'; 
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

const CertificateModal = ({ open, handleClose }) => {
  
  const getLogoDataURL = () => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = logo; 
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL('image/png')); 
      };
    });
  };

  // Print function to open the print dialog
  const handlePrint = async () => {
    const logoDataURL = await getLogoDataURL(); 

    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Print Certificate</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 20px;
                text-align: center;
              }
              .certificate {
                border: 1px solid #000;
                padding: 20px;
                width: 612px;
                height: 791px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
              }
              .certificate img {
                width: auto;
                height: 100px;
              }
              .certificate h2 {
                font-size: 24px;
                font-weight: bold;
              }
              .certificate p {
                font-size: 16px;
              }
            </style>
          </head>
          <body>
            <div class="certificate">
              <img src="${logoDataURL}" alt="Logo" />
              <h2>Barangay Certificate of Indigency</h2>
              <p>This certifies that the person named below is a resident of Barangay Parian and is considered indigent.</p>
              <p>Applicant's Name: __________________</p>
              <p>Address: __________________</p>
              <p>Date of Issuance: __________________</p>
              <p>For and in behalf of Barangay Parian</p>
              <p>__________________________</p>
              <p>John Joe</p>
              <p>Signature of the Barangay Captain</p>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close(); 
      printWindow.focus(); 
      printWindow.print(); 
      printWindow.close(); 
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-white shadow-lg rounded-lg p-8 w-[612px] h-[791px] relative border border-gray-300">
          <span
            className='rounded-full absolute top-4 right-4 bg-slate-200 cursor-pointer text-center text-slate-50 p-auto text-sm hover:bg-red-500 hover:text-white transition duration-300 ease-in-out'
            onClick={handleClose}
          >
            <CloseOutlinedIcon />
          </span>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <img src={logo} alt="Logo" className="w-auto h-24" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Barangay Certificate of Indigency
            </h2>
            <p className="text-lg text-gray-600 italic">
              This certifies that the person named below is a resident of Barangay Parian and is considered indigent.
            </p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Applicant's Name:
            </label>
            <div className="py-1 text-gray-600">
              <span className="text-gray-600">__________________</span>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Address:
            </label>
            <div className="py-1 text-gray-600">
              <span className="text-gray-600">__________________</span>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Date of Issuance:
            </label>
            <div className="py-1 text-gray-600">
              <span className="text-gray-600">__________________</span>
            </div>
          </div>

          <div className="mt-12 mb-6">
            <p className="text-sm text-gray-500 text-center mb-4">For and in behalf of Barangay Parian</p>
            <p className="text-xs text-gray-500 text-center mb-1">__________________________</p>
            <p className="text-xs text-gray-500 text-center">John Joe</p>
            <p className="text-xs text-gray-500 text-center">Signature of the Barangay Captain</p>
          </div>

          <Button
            variant="contained"
            color="primary"
            onClick={handlePrint}
            className="w-full"
          >
            Print
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CertificateModal;
