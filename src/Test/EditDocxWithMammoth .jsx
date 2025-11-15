import React, { useState, useEffect } from 'react';
import { saveAs } from 'file-saver';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';



const EditDocxWithDocxtemplater = () => {
  const [replacementWord, setReplacementWord] = useState('');
  const [age, setAge] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [qrSvg, setQrSvg] = useState('');

  useEffect(() => {
    // Ensure this code runs only in the browser
    if (typeof window !== 'undefined') {
      const date = new Date();
      const formattedDate = `${date.getDate()} ${date.toLocaleString('default', { month: 'long' })} ${date.getFullYear()}`;
      setCurrentDate(formattedDate);

      const uniqueId = `Certificate Validation ID-${Date.now()}`;
      setQrValue(uniqueId);

      
    }
  }, []);

  const formatDay = (day) => {
    if (day >= 11 && day <= 13) {
      return `${day}th`;
    }
    const lastDigit = day % 10;
    switch (lastDigit) {
      case 1:
        return `${day}st`;
      case 2:
        return `${day}nd`;
      case 3:
        return `${day}rd`;
      default:
        return `${day}th`;
    }
  };

  const today = new Date();
  const formattedDay = formatDay(today.getDate());
  const month = today.toLocaleString('default', { month: 'long' });
  const year = today.getFullYear();

 

  const handleEditDocx = async () => {
    try {
      // Fetch the .docx file
      const response = await fetch('/Template/indigency.docx');
      if (!response.ok) {
        throw new Error('Failed to fetch the document.');
      }

      const arrayBuffer = await response.arrayBuffer();
      const zip = new PizZip(arrayBuffer);
      const doc = new Docxtemplater(zip);

      // Use the render method to replace the placeholders "Name", "Age", "Day", "Month", and "Year"
      doc.render({
        Name: replacementWord,    // Replace "Name" with the new word
        Age: age,                 // Replace "Age" with the new age
        Day: formattedDay,        // Replace "Day" with the formatted day (e.g., "1st")
        Month: month,             // Replace "Month" with the current month (e.g., "November")
        Year: year,               // Replace "Year" with the current year (e.g., "2024")
        ValidationCode : qrValue,
      });

      // Generate the updated .docx file
      const blob = doc.getZip().generate({
        type: 'blob',
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });

      // Save the updated .docx file
      saveAs(blob, 'Certificate of Indigency.docx');
    } catch (error) {
      console.error('Error processing the .docx file:', error);
      alert('Failed to process the document.');
    }
  };



  return (
    <div className="p-4">
      <h1 className="text-lg font-bold mb-2">Edit an Existing .docx Template</h1>

      <div className="mb-4">
        <label className="block mb-1">Replacement Word for "Name":</label>
        <input
          type="text"
          value={replacementWord}
          onChange={(e) => setReplacementWord(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1">Replacement for "Age":</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>

      <button
        onClick={handleEditDocx}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Edit and Download File
      </button>

     
    </div>
  );
};

export default EditDocxWithDocxtemplater;
