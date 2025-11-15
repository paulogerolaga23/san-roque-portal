import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComments, faTimes, faPaperPlane, faXmark, faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import botAvatar from "../assets/chatbot.jpg";

const API_KEY = "AIzaSyDtiLPaeJxQfC2YSZIZUR_cSI7MfPKJMvk";

const suggestions = [
  "What is barangay portal?",
  "Is the Barangay Portal convenient to use?",
];

function ChatSupport() {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! How can I assist you today?" },
  ]);
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => {
    setShowChat(true);
    setShowSuggestions(true); // Reset suggestions visible on chat open
  };
  const closeChat = () => setShowChat(false);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  useEffect(() => {
    if (showChat) {
      setShowTooltip(false);
      return;
    }

    const interval = setInterval(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 3000);
    }, 10000);

    return () => clearInterval(interval);
  }, [showChat]);

  const handleSend = async (customInput) => {
    const messageText = customInput !== undefined ? customInput : input;
    if (!messageText.trim()) return;

    const userMessage = { from: "user", text: messageText };
    setMessages((prev) => [...prev, userMessage]);
    if (customInput === undefined) setInput("");

    setShowSuggestions(false);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: messageText }],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      const botText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, I couldn't understand that.";

      setMessages((prev) => [...prev, { from: "bot", text: botText }]);
    } catch (error) {
      console.error("Gemini API error:", error);
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Oops! Something went wrong. Please try again later.",
        },
      ]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip and Button Container with relative so tooltip positions with button */}
      {!showChat && (
        <div className="relative flex flex-col items-center">
          {/* Tooltip */}
          {showTooltip && (
            <div
              className="
      absolute bottom-full mb-2 px-3 py-2 bg-emerald-600 text-white rounded-lg shadow-lg
      text-sm font-medium select-none
      max-w-xs
      text-center
      animate-fade-in-out
      whitespace-nowrap
    "
              style={{ animationDuration: "3s", left: "50%", transform: "translateX(-50%) translateY(-8px)" }}
            >
              AI bot here!
            </div>
          )}


          {/* Chat Toggle Button */}
          <button
            onClick={toggleChat}
            aria-label="Open chat support"
            className="
              bg-gradient-to-r from-emerald-500 to-teal-500 text-white
              font-bold p-4 rounded-full shadow-lg
              hover:scale-110 hover:shadow-2xl
              focus:outline-none focus:ring-4 focus:ring-emerald-400
              transition-all duration-300
              animate-bounce
              flex items-center justify-center
              w-14 h-14
            "
            title="Chat Support"
          >
            <FontAwesomeIcon icon={faComments} size="lg" />
          </button>
        </div>
      )}

      {/* Chat Box */}
      {showChat && (
        <div
          className="
            mt-4 w-96 bg-white rounded-2xl shadow-2xl flex flex-col max-h-[500px]
            animate-slide-up-fade overflow-hidden border border-gray-200
            ring-2 ring-emerald-300
            transition-transform duration-300 ease-in-out
          "
        >
          {/* Header */}
          <div
            className="
              bg-gradient-to-r from-emerald-600 to-teal-600
              text-white p-4 font-semibold flex justify-between items-center
              select-none
            "
          >
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faComments} />
              <span>Support Chat</span>
            </span>

            <button
              onClick={closeChat}
              aria-label="Close chat"
              className="
                text-white hover:text-gray-300 font-bold text-xl
                focus:outline-none focus:ring-2 focus:ring-white
                transition-colors duration-300
                transform hover:rotate-90 active:scale-90
                select-none
              "
              title="Close chat"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "bot" ? "justify-start" : "justify-end"
                  }`}
              >
                {msg.from === "bot" && (
                  <img
                    src={botAvatar}
                    alt="AI Bot"
                    className="w-8 h-8 rounded-full mr-2 self-end"
                  />
                )}
                <div
                  className={`
                    rounded-2xl px-5 py-3 max-w-[75%] text-sm shadow-md
                    transition-all duration-300
                    ${msg.from === "bot"
                      ? "bg-white text-gray-800 border border-emerald-200 hover:shadow-lg"
                      : "bg-emerald-600 text-white hover:bg-emerald-700"
                    }
                    cursor-default
                  `}
                >
                  {msg.text}
                  {msg.from === "bot" && (
                    <div className="text-xs text-emerald-500 mt-1 font-semibold">
                      Christian The AI Assistant
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions Toggle */}
          <div className="bg-gray-100 border-t border-gray-200 p-3 flex items-center justify-between">
            {showSuggestions ? (
              <>
                <div className="flex flex-wrap gap-2 flex-1">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(suggestion)}
                      className="bg-emerald-200 text-emerald-800 rounded-full px-4 py-1 text-xs hover:bg-emerald-300 transition"
                      title={`Ask: ${suggestion}`}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowSuggestions(false)}
                  aria-label="Hide suggestions"
                  className="ml-2 text-gray-600 hover:text-gray-900 focus:outline-none"
                  title="Hide suggestions"
                >
                  <FontAwesomeIcon icon={faChevronUp} size="lg" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowSuggestions(true)}
                aria-label="Show suggestions"
                className="ml-auto text-gray-600 hover:text-gray-900 focus:outline-none"
                title="Show suggestions"
              >
                <FontAwesomeIcon icon={faChevronDown} size="lg" />
              </button>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200 flex gap-3 items-center">
            <input
              type="text"
              className="
                flex-1 border border-gray-300 rounded-full px-5 py-3 text-sm
                focus:outline-none focus:ring-2 focus:ring-emerald-500
                transition duration-300
                placeholder:text-gray-400
                hover:shadow-md
                focus:shadow-lg
              "
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              autoFocus
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="
                bg-emerald-600 rounded-full p-3 text-white
                shadow-md hover:bg-emerald-700 hover:shadow-xl
                focus:outline-none focus:ring-4 focus:ring-emerald-400
                transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed
                flex items-center justify-center
              "
              title="Send message"
            >
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatSupport;
