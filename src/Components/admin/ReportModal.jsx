import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify"; // Import toastify

const ReportModal = ({ isOpen, document, onClose }) => {
  const [currentDate, setCurrentDate] = useState("");

  if (!isOpen || !document) return null;

  const { other_user_name, other_user_address, file_type, other_age, other_purpose } = document;

  useEffect(() => {
    const date = new Date();
    const formattedDate = `${date.getDate()} ${date.toLocaleString("default", { month: "long" })} ${date.getFullYear()}`;
    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[500px] p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition text-xl"
        >
          &times;
        </button>

        {/* Header Section */}
        <div className="flex items-center justify-between border-b pb-4 mb-4">
          <h2 className="text-lg font-bold text-gray-800">Document Request</h2>
        </div>

        {/* Content Section */}
        <div className="space-y-4">
          {/* Information Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-semibold text-sm text-gray-600">Full Name:</label>
              <div className="text-sm text-gray-800">{other_user_name}</div>
            </div>
            <div>
              <label className="font-semibold text-sm text-gray-600">Address:</label>
              <div className="text-sm text-gray-800">{other_user_address}</div>
            </div>
            <div>
              <label className="font-semibold text-sm text-gray-600">File Type:</label>
              <div className="text-sm text-gray-800">{file_type}</div>
            </div>
            <div>
              <label className="font-semibold text-sm text-gray-600">Age:</label>
              <div className="text-sm text-gray-800">{other_age}</div>
            </div>
            <div>
              <label className="font-semibold text-sm text-gray-600">Purpose:</label>
              <div className="text-sm text-gray-800">{other_purpose}</div>
            </div>
          </div>

          {/* Date Section */}
          <div className="flex justify-between mt-4">
            <span className="text-sm text-gray-600">
              <strong>Date Requested:</strong>{" "}
              <span className="font-semibold text-gray-800">{currentDate}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
