import React from 'react';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';

const steps = [
  {
    title: "Provide Details",
    desc: "Create an account and use an ID to verify your residency.",
    color: "purple",
    icon: <BadgeOutlinedIcon style={{ fontSize: "50px" }} />,
  },
  {
    title: "Verification of Account",
    desc: "Wait for your account to be verified by the Admin.",
    color: "blue",
    icon: <HowToRegOutlinedIcon style={{ fontSize: "50px" }} />,
  },
  {
    title: "Request and Download",
    desc: "Choose from various documents and download instantly using the code.",
    color: "green",
    icon: <FileDownloadOutlinedIcon style={{ fontSize: "50px" }} />,
  },
  {
    title: "Request for Others",
    desc: "Request documents for others without an account, but pick them up in person.",
    color: "red",
    icon: <FactCheckOutlinedIcon style={{ fontSize: "50px" }} />,
  },
];

// Mapping from color key to actual Tailwind classes
const borderColorClasses = {
  purple: "border-purple-300",
  blue: "border-blue-300",
  green: "border-green-300",
  red: "border-red-300",
};

const bgColorClasses = {
  purple: "bg-purple-300",
  blue: "bg-blue-300",
  green: "bg-green-300",
  red: "bg-red-300",
};

const textColorClasses = {
  purple: "text-purple-700",
  blue: "text-blue-700",
  green: "text-green-700",
  red: "text-red-700",
};

const bgColorLightClasses = {
  purple: "bg-purple-100",
  blue: "bg-blue-100",
  green: "bg-green-100",
  red: "bg-red-100",
};

const hoverBgColorClasses = {
  purple: "group-hover:bg-purple-800",
  blue: "group-hover:bg-blue-800",
  green: "group-hover:bg-green-800",
  red: "group-hover:bg-red-800",
};

const textHoverColorClasses = {
  purple: "group-hover:text-purple-800",
  blue: "group-hover:text-blue-800",
  green: "group-hover:text-green-800",
  red: "group-hover:text-red-800",
};

const textHoverColor600Classes = {
  purple: "group-hover:text-purple-600",
  blue: "group-hover:text-blue-600",
  green: "group-hover:text-green-600",
  red: "group-hover:text-red-600",
};

function Instructions() {
  return (
    <section className="px-4 py-14 sm:px-8 md:px-12 bg-gradient-to-b from-purple-50 to-white rounded-xl shadow-md animate-fade-in-up">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-purple-500 font-medium text-sm uppercase tracking-wider animate-fade-in">
            How it Works
          </p>
          <h1 className="text-gray-900 text-2xl md:text-4xl lg:text-5xl font-extrabold w-full lg:w-3/4 mx-auto leading-tight animate-fade-in delay-100">
            Requesting Documents Made Simple
          </h1>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-8 sm:mt-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 min-h-[280px] overflow-hidden shadow-lg bg-white transition-all duration-500 ease-in-out transform hover:scale-[1.04] hover:shadow-2xl group border ${borderColorClasses[step.color]}`}
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-700 rounded-2xl blur-xl ${bgColorClasses[step.color]}`}
              ></div>

              <div className="text-center mb-4 z-10 relative">
                <span
                  className={`${textColorClasses[step.color]} ${bgColorLightClasses[step.color]} p-3 rounded-full inline-block transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-[12deg]`}
                >
                  {step.icon}
                </span>
              </div>

              <h2
                className={`text-gray-900 font-bold text-lg mb-2 text-center transition-all duration-500 ${textHoverColorClasses[step.color]}`}
              >
                {step.title}
              </h2>

              <p
                className={`text-gray-600 text-sm text-center transition duration-500 ${textHoverColor600Classes[step.color]}`}
              >
                {step.desc}
              </p>

              <span
                className={`absolute bottom-4 right-4 ${bgColorClasses[step.color]} text-white font-bold p-3 w-10 h-10 flex items-center justify-center rounded-full ${hoverBgColorClasses[step.color]} transition duration-500`}
              >
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Instructions;
