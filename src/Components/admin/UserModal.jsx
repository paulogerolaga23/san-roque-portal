import React from "react";

const UserModal = ({ isOpen, userInfo, onClose }) => {
  if (!isOpen || !userInfo) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[400px] p-6 relative border-2 border-gray-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
        >
          &times;
        </button>

        <div className="flex flex-col items-center">
          {/* Profile Picture */}

          {/* User Details */}
          <div className="text-center">
            <h2 className="text-lg font-bold">{userInfo.first_name} {userInfo.last_name}</h2>
          </div>

          {/* ID-like Display */}
          <div className="mt-4 w-full bg-gray-100 p-4 rounded-lg">
            <div className="flex justify-between">
              <span className="font-medium text-gray-600">Email:</span>
              <span className="font-semibold">{userInfo.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium text-gray-600">Contact:</span>
              <span className="font-semibold">{userInfo.contact_number || "N/A"}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium text-gray-600">Address:</span>
              <span className="font-semibold text-right">
                {userInfo.address ? (
                  <span>{userInfo.address}</span>
                ) : (
                  "N/A"
                )}
              </span>
            </div>
            <div className="flex justify-between items-center">
                <span className="font-medium text-gray-600">Status:</span>
                <span
                    className={`px-3 py-1 text-sm font-semibold rounded-full ${
                    userInfo.status === "verified"
                        ? "bg-green-100 text-green-800 border border-green-300"
                        : "bg-red-100 text-red-800 border border-red-300"
                    }`}
                >
                    {userInfo.status || "Unverified"}
                </span>
                </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
