import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What are the office hours of the Barangay Hall?",
    answer: "Barangay Hall is open from 8:00 AM to 5:00 PM, Monday to Friday.",
  },
  {
    question: "How can I request a barangay clearance?",
    answer: "You can request a clearance by visiting the Barangay Hall or through our online request form.",
  },
  {
    question: "Who can I contact for emergency assistance?",
    answer: "For emergencies, please contact the Barangay hotline posted at the front office or on our website.",
  },
  {
    question: "Is there a fee for getting a certificate?",
    answer: "Yes, a minimal processing fee applies depending on the type of certificate.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white text-gray-800">
      <div className=" mt-8 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-emerald-600 font-semibold text-sm uppercase tracking-wide animate-pulse">
            Have Questions?
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-700 bg-clip-text text-transparent animate-gradient-x">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-emerald-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-500 ease-in-out bg-emerald-50/30"
            >
              <button
                className="w-full flex justify-between items-center px-6 py-5 text-left text-lg font-semibold text-gray-900 hover:text-emerald-700 focus:outline-none transition-colors duration-300"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-emerald-600 w-6 h-6" />
                ) : (
                  <ChevronDown className="text-emerald-600 w-6 h-6" />
                )}
              </button>
              <div
                id={`faq-answer-${index}`}
                className={`px-6 text-gray-700 text-sm overflow-hidden transition-all duration-500 ease-in-out
                  ${openIndex === index ? "max-h-96 opacity-100 pt-4 translate-y-0" : "max-h-0 opacity-0 pt-0 -translate-y-2"}`}
                style={{ transitionProperty: "max-height, opacity, padding-top, transform" }}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
