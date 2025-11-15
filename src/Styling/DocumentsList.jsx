import React, { useState } from 'react';
import Modal from './Modal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import NoteAddOutlinedIcon from '@mui/icons-material/NoteAddOutlined';
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';

const documents = [
  {
    id: 1,
    title: "Barangay ID",
    subtitle: "Government-issued ID for residents",
    description: "This document serves as your Barangay ID for official use. It includes your name, photo, and proof of residency.",
    bgColorFrom: "from-teal-200",
    bgColorTo: "to-teal-100",
    icon: BadgeOutlinedIcon,
    iconColor: "text-teal-600",
  },
  {
    id: 2,
    title: "Barangay Clearance",
    subtitle: "Proof of good standing in your barangay",
    description: "Used for job applications, permits, or legal requirements. Certifies your clearance status from the Barangay.",
    bgColorFrom: "from-orange-100",
    bgColorTo: "to-orange-200",
    icon: NoteAddOutlinedIcon,
    iconColor: "text-orange-700",
  },
  {
    id: 3,
    title: "Certificate of Indigency",
    subtitle: "Confirms your indigent status",
    description: "This certificate states that you belong to an indigent family. Often needed for financial aid, scholarships, or government support.",
    bgColorFrom: "from-purple-100",
    bgColorTo: "to-purple-200",
    icon: AssignmentIndOutlinedIcon,
    iconColor: "text-purple-700",
  },
  {
    id: 4,
    title: "Certificate of Residency",
    subtitle: "Proof of residence in the barangay",
    description: "Used to prove your current address for legal, academic, or financial purposes. Issued by the Barangay Office.",
    bgColorFrom: "from-blue-100",
    bgColorTo: "to-blue-200",
    icon: HomeOutlinedIcon,
    iconColor: "text-blue-700",
  },
];

export default function DocumentsList() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  const openModal = (doc) => setSelectedDoc(doc);
  const closeModal = () => setSelectedDoc(null);

  return (
    <div className="bg-gray-50 py-10 px-4">
      <div className="max-w-screen-md mx-auto text-left sm:text-left">
    

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {documents.map((doc) => {
            const Icon = doc.icon;
            return (
              <div
                key={doc.id}
                onClick={() => openModal(doc)}
                className={`relative bg-gradient-to-br ${doc.bgColorFrom} ${doc.bgColorTo} p-6 rounded-2xl shadow-xl transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl cursor-pointer flex items-center space-x-5 group overflow-hidden`}
              >
                {/* Floating Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition duration-500 rounded-2xl blur-xl ${doc.bgColorFrom.replace("from-", "bg-")}`}></div>

                {/* Animated Icon */}
                <div className="relative bg-white p-3 rounded-full shadow-md transition-all duration-300 transform group-hover:rotate-6 group-hover:scale-110">
                  <Icon className={`${doc.iconColor} w-7 h-7 transition-transform duration-300 group-hover:rotate-12`} />
                </div>

                {/* Text Content */}
                <div className="relative">
                  <h2 className="text-lg font-semibold transition duration-300 group-hover:translate-x-1 text-gray-900">{doc.title}</h2>
                  <p className="text-sm text-gray-600 transition duration-300 group-hover:text-gray-700 group-hover:translate-x-1">
                    {doc.subtitle}
                  </p>
                </div>

                {/* Arrow Icon */}
                <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-2 text-gray-600 text-lg">
                  <FontAwesomeIcon icon={faArrowRight} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Section */}
      <Modal
        isOpen={!!selectedDoc}
        onClose={closeModal}
        title={selectedDoc?.title}
        description={selectedDoc?.description}
      />
    </div>
  );
}
