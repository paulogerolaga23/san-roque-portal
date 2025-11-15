import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaLightbulb, FaCheckCircle } from "react-icons/fa";

function Suggestion({ onClose, onSubmit }) {
  const [suggestion, setSuggestion] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [userId, setUserId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Get userId from localStorage
  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setUserId(Number(storedUserId));
    }
  }, []);

  const handleSubmit = async () => {
    if (submitting || !suggestion.trim()) return;

    if (!userId) {
      setErrorMsg("User ID is required. Please log in again.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const response = await axios.post(
        "http://localhost/portal-backend/getSuggestions.php",
        {
          userId: userId,
          message: suggestion.trim(),
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = response.data;

      if (data.success) {
        setSuccess(true);
        setSuggestion("");
        if (onSubmit) onSubmit(suggestion);
      } else {
        setErrorMsg(data.message || "Submission failed");
      }
    } catch (error) {
      console.error("Suggestion submit error:", error);
      setErrorMsg("Failed to submit suggestion. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="font-poppins max-w-md mx-auto">
      {/* Big button to open form */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full py-3 rounded-3xl bg-emerald-600 text-white font-bold text-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 ease-in-out select-none flex items-center justify-center gap-3"
          aria-label="Open suggestion form"
          type="button"
        >
          <FaLightbulb className="text-xl" />
          <span>Send a Suggestion</span>
        </button>
      )}

      {/* Animated form container */}
      <div
        className={`mt-4 bg-white rounded-3xl shadow-lg p-2 max-w-full w-full mx-auto
          transform transition-all duration-700 ease-in-out
          ${
            showForm
              ? "opacity-100 max-h-[1000px] scale-100"
              : "opacity-0 max-h-0 scale-95 pointer-events-none"
          }`}
        style={{ overflow: "hidden" }}
        aria-hidden={!showForm}
      >
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-semibold text-emerald-800 select-none">
            Suggestion Box
          </h2>
          <button
            onClick={() => {
              setShowForm(false);
              setSuccess(false);
              setSuggestion("");
              setErrorMsg("");
            }}
            className="text-gray-400 hover:text-gray-600 transition text-3xl font-bold leading-none select-none"
            aria-label="Close suggestion form"
            type="button"
          >
            &times;
          </button>
        </div>

        {!success ? (
          <>
            {!userId && (
              <p className="mb-4 text-sm text-red-600 select-none">
                Please log in to send a suggestion.
              </p>
            )}

            <textarea
              className="w-full resize-none border-2 border-emerald-300 rounded-xl p-4 text-emerald-900 placeholder-emerald-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-300 transition min-h-[120px] text-lg leading-relaxed"
              placeholder={
                userId
                  ? "Share your suggestion..."
                  : "Login required to send suggestions."
              }
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              disabled={!userId || submitting}
              aria-label="Suggestion message input"
            />

            {errorMsg && (
              <p className="mt-2 text-sm text-red-600 select-none">{errorMsg}</p>
            )}

            <button
              onClick={handleSubmit}
              disabled={!suggestion.trim() || submitting || !userId}
              className={`mt-6 w-full py-3 rounded-xl font-semibold text-white transition
                ${
                  suggestion.trim() && !submitting && userId
                    ? "bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-lg hover:shadow-xl"
                    : "bg-gray-300 cursor-not-allowed"
                }`}
              aria-label="Submit suggestion"
              type="button"
            >
              {submitting ? "Sending..." : "Send Suggestion"}
            </button>
          </>
        ) : (
          <div className="text-center py-10 text-emerald-600 font-semibold text-lg select-none flex flex-col items-center justify-center gap-2">
  <FaCheckCircle className="text-5xl" />
  <span>Thanks for your suggestion!</span>
</div>
        )}
      </div>
    </div>
  );
}

export default Suggestion;
