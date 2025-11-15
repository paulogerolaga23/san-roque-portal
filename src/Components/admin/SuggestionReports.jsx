import React, { useEffect, useState } from "react";
import axios from "axios";
import { format } from "date-fns-tz";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBirthdayCake } from "react-icons/fa";
import { FaRegMessage, FaLocationDot, FaCalendarDays, FaGenderless, FaCircleCheck, FaCircleXmark } from "react-icons/fa6"; // New Icons for clarity

// === Reusable Components ===

function Tooltip({ children, text }) {
  return (
    <div className="relative group cursor-default">
      {children}
      <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-emerald-700 px-2 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out pointer-events-none z-10">
        {text}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  if (!status) {
    return (
      <span className="bg-gray-300 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
        N/A
      </span>
    );
  }

  const s = status.toLowerCase();

  let bgColor = "bg-gray-100";
  let textColor = "text-gray-700";
  let Icon = FaRegMessage;

  if (s === "verified") {
    bgColor = "bg-green-100";
    textColor = "text-green-700";
    Icon = FaCircleCheck;
  } else if (s === "unverified") {
    // Assuming 'unverified' status here means 'Account NOT verified'
    bgColor = "bg-red-100";
    textColor = "text-red-700";
    Icon = FaCircleXmark;
  }

  return (
    <span
      className={`${bgColor} ${textColor} px-3 py-1 rounded-full text-sm font-semibold select-none flex items-center gap-1`}
    >
      <Icon className="w-3 h-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// === Main Component ===

function SuggestionReports() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Replaced unused getStatusColor

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const response = await axios.get(
          "http://localhost/portal-backend/getSuggestions.php"
        );
        // Changed logic to handle both plain array and success wrapper if PHP changes
        if (response.data.success === true && Array.isArray(response.data.data)) {
           setSuggestions(response.data.data);
           setError("");
        } else if (Array.isArray(response.data)) { // Fallback for plain array response
           setSuggestions(response.data);
           setError("");
        } else {
          setError("No suggestions found.");
          setSuggestions([]);
        }
      } catch (err) {
        setError("Failed to fetch suggestions. Check backend server.");
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  if (loading)
    return (
      <p className="text-center py-10 text-emerald-600 font-semibold text-lg animate-pulse">
        Loading suggestions...
      </p>
    );
  if (error)
    return <p className="text-center py-10 text-red-600 font-semibold text-lg">{error}</p>;

  return (
    <div className="p-4 md:p-8 font-sans max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-10 text-emerald-800 tracking-wide drop-shadow-md">
        🗳️ Resident Suggestions
      </h1>
      
      <div className="text-right mb-6 text-gray-600">
        Total Suggestions: <span className="font-bold text-emerald-700">{suggestions.length}</span>
      </div>

      {suggestions.length === 0 ? (
        <p className="text-gray-500 text-center italic p-10 bg-white rounded-xl shadow-lg">
          No active suggestions have been submitted yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {suggestions.map((item) => {
            const formattedDate = format(
              new Date(item.created_at),
              "MMM d, yyyy h:mm a",
              { timeZone: "Asia/Manila" }
            );
            
            // Format address: Filter out empty parts and join
            const fullAddress = [item.address, item.city_municipality, item.province]
                                .filter(p => p && p.trim() !== '')
                                .join(', ');

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl shadow-xl border border-emerald-50 transition-transform duration-300 transform hover:scale-[1.01] hover:shadow-2xl p-6 flex flex-col"
              >
                {/* --- HEADER: USER IDENTITY AND STATUS --- */}
                <div className="flex items-start justify-between pb-4 border-b border-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className="rounded-full bg-emerald-600 w-12 h-12 flex items-center justify-center text-white shadow-md">
                      <FaUser className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        {item.first_name} {item.last_name}
                      </h2>
                      <p className="text-xs text-gray-500">
                        ID: {item.user_id}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                {/* --- SUGGESTION BODY --- */}
                <div className="flex-grow mt-4 mb-4">
                  <h3 className="text-base font-semibold text-emerald-800 mb-2 flex items-center gap-2">
                    <FaRegMessage className="w-4 h-4" /> Suggestion:
                  </h3>
                  <div className="bg-emerald-50 p-4 rounded-xl text-gray-800 italic leading-snug shadow-inner text-sm whitespace-pre-line">
                    {item.message || "No message provided."}
                  </div>
                </div>

                {/* --- METADATA/CONTACT FOOTER --- */}
                <div className="pt-4 border-t border-gray-100 text-sm text-gray-700 space-y-2">
                  <h4 className="font-semibold text-emerald-700">Contact & Profile:</h4>
                  
                  <Tooltip text="Email Address">
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-base text-emerald-500" /> 
                      <span className="truncate">{item.email}</span>
                    </div>
                  </Tooltip>

                  <Tooltip text="Contact Number">
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-base text-emerald-500" />
                      <span>{item.contact_number || "N/A"}</span>
                    </div>
                  </Tooltip>

                  <Tooltip text="Gender & Age">
                    <div className="flex items-center gap-3">
                      <FaGenderless className="text-base text-emerald-500" />
                      <span>{item.gender || "N/A"} / Age: {item.age || "N/A"}</span>
                    </div>
                  </Tooltip>

                  <Tooltip text="Location">
                    <div className="flex items-center gap-3">
                      <FaLocationDot className="text-base text-emerald-500" />
                      <span className="truncate">{fullAddress || "Address not fully provided."}</span>
                    </div>
                  </Tooltip>
                  
                  <div className="text-xs text-gray-500 pt-2 border-t border-gray-100 flex items-center gap-2">
                    <FaCalendarDays className="w-3 h-3" /> Submitted: {formattedDate}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SuggestionReports;