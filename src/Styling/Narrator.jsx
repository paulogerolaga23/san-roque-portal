import React, { useState, useEffect, useRef } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUniversalAccess,
  faVolumeUp,
  faKeyboard,
  faSearch,
  faAdjust,
  faTimes,
  faTextHeight,
  faBorderNone,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

const icons = {
  accessibility: <FontAwesomeIcon icon={faUniversalAccess} size="lg" />,
  narrator: <FontAwesomeIcon icon={faVolumeUp} size="sm" />,
  keyboard: <FontAwesomeIcon icon={faKeyboard} size="sm" />,
  magnifier: <FontAwesomeIcon icon={faSearch} size="sm" />,
  contrast: <FontAwesomeIcon icon={faAdjust} size="sm" />,
  close: <FontAwesomeIcon icon={faTimes} size="lg" />,
  textIncrease: <FontAwesomeIcon icon={faTextHeight} size="sm" />,
  textReset: <FontAwesomeIcon icon={faBorderNone} size="sm" />,
  menu: <FontAwesomeIcon icon={faBars} size="lg" />,
};

export default function AccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [narratorOn, setNarratorOn] = useState(false);
  const [keyboardOn, setKeyboardOn] = useState(false);
  const [magnifierOn, setMagnifierOn] = useState(false);
  const [highContrastOn, setHighContrastOn] = useState(false);
  const [focusHighlightOn, setFocusHighlightOn] = useState(false);
  const [textSize, setTextSize] = useState("medium");

  const panelRef = useRef(null);

  // Close panel on outside click (optional)
  useEffect(() => {
    function handleClickOutside(event) {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Speech synthesis helper
  const speak = (text) => {
    if ("speechSynthesis" in window && narratorOn) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  };

  // Magnifier zoom effect
  useEffect(() => {
    if (magnifierOn) {
      document.body.style.transition = "transform 0.3s ease";
      document.body.style.transform = "scale(1.2)";
      document.body.style.transformOrigin = "center top";
    } else {
      document.body.style.transform = "scale(1)";
    }
    return () => {
      document.body.style.transform = "scale(1)";
    };
  }, [magnifierOn]);

  // High Contrast mode toggle
  useEffect(() => {
    if (highContrastOn) {
      document.body.classList.add("high-contrast");
    } else {
      document.body.classList.remove("high-contrast");
    }
  }, [highContrastOn]);

  // Focus Highlight toggle
  useEffect(() => {
    if (focusHighlightOn) {
      document.body.classList.add("focus-highlight");
    } else {
      document.body.classList.remove("focus-highlight");
    }
  }, [focusHighlightOn]);

  // Text Size adjuster
  useEffect(() => {
    document.body.classList.remove("text-size-small", "text-size-medium", "text-size-large");
    document.body.classList.add(`text-size-${textSize}`);
  }, [textSize]);

  // Text-to-Speech for selected text on mouseup
  useEffect(() => {
    const handleTextSelection = () => {
      if (narratorOn) {
        const selectedText = window.getSelection().toString().trim();
        if (selectedText.length > 0) {
          const utterance = new SpeechSynthesisUtterance(selectedText);
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(utterance);
        }
      }
    };
    document.addEventListener("mouseup", handleTextSelection);
    return () => document.removeEventListener("mouseup", handleTextSelection);
  }, [narratorOn]);

  return (
    <>
      {/* Toggle button - fixed on left center */}
      <button
        aria-label={isOpen ? "Close accessibility panel" : "Open accessibility panel"}
        onClick={() => {
          setIsOpen(!isOpen);
          if (narratorOn)
            speak(isOpen ? "Accessibility panel closed" : "Accessibility panel opened");
        }}
        className="fixed top-1/2 left-0 transform -translate-y-1/2 bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-r-full shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 z-50"
        type="button"
      >
        {isOpen ? icons.close : icons.menu}
      </button>

      {/* Slide-in panel */}
      <aside
        ref={panelRef}
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl p-6 pt-20 space-y-4 text-gray-900
          transform transition-transform duration-300 ease-in-out z-40
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Accessibility options"
      >
        <h3 className="text-lg font-bold mb-4">Accessibility Options</h3>

        <OptionToggle
          icon={icons.narrator}
          label="Narrator"
          enabled={narratorOn}
          onToggle={() => {
            setNarratorOn(!narratorOn);
            if (!narratorOn) {
              const utterance = new SpeechSynthesisUtterance(
                "Narrator turned on. Buttons will be read aloud on click."
              );
              window.speechSynthesis.cancel();
              window.speechSynthesis.speak(utterance);
            } else {
              const utterance = new SpeechSynthesisUtterance("Narrator turned off");
              window.speechSynthesis.cancel();
              window.speechSynthesis.speak(utterance);
            }
          }}
          speak={speak}
        />
        <OptionToggle
          icon={icons.keyboard}
          label="On-screen Keyboard"
          enabled={keyboardOn}
          onToggle={() => {
            setKeyboardOn(!keyboardOn);
            speak(keyboardOn ? "On screen keyboard turned off" : "On screen keyboard turned on");
          }}
          speak={speak}
        />
        <OptionToggle
          icon={icons.magnifier}
          label="Magnifier"
          enabled={magnifierOn}
          onToggle={() => {
            setMagnifierOn(!magnifierOn);
            speak(magnifierOn ? "Magnifier turned off" : "Magnifier zoom effect turned on");
          }}
          speak={speak}
        />
        <OptionToggle
          icon={icons.contrast}
          label="High Contrast Mode"
          enabled={highContrastOn}
          onToggle={() => {
            setHighContrastOn(!highContrastOn);
            speak(highContrastOn ? "High contrast mode turned off" : "High contrast mode turned on");
          }}
          speak={speak}
        />
        <OptionToggle
          icon={<span className="text-xl font-bold">A+</span>}
          label="Increase Text Size"
          enabled={textSize === "large"}
          onToggle={() => {
            if (textSize === "large") {
              setTextSize("medium");
              speak("Text size reset to medium");
            } else {
              setTextSize("large");
              speak("Text size increased");
            }
          }}
          speak={speak}
        />
        <OptionToggle
          icon={<span className="text-sm font-bold">A</span>}
          label="Reset Text Size"
          // DO NOT set enabled here so it never looks highlighted
          enabled={false}
          onToggle={() => {
            setTextSize("medium");
            speak("Text size reset to medium");
          }}
          speak={speak}
        />
        <OptionToggle
          icon={<span className="text-xl font-bold outline">⇥</span>}
          label="Focus Highlight"
          enabled={focusHighlightOn}
          onToggle={() => {
            setFocusHighlightOn(!focusHighlightOn);
            speak(focusHighlightOn ? "Focus highlight turned off" : "Focus highlight turned on");
          }}
          speak={speak}
        />

        {/* On-screen Keyboard simulated */}
        {keyboardOn && (
          <div
            className="mt-4 p-2 bg-gray-100 rounded border border-gray-300 text-center select-none"
            aria-label="On screen keyboard"
            role="region"
            tabIndex={-1}
          >
            <p className="text-sm mb-2 font-semibold">On-Screen Keyboard (simulated)</p>
            <div className="grid grid-cols-10 gap-1">
              {"QWERTYUIOP".split("").map((key) => (
                <button
                  key={key}
                  onClick={() => speak(key)}
                  className="bg-white rounded shadow px-2 py-1 text-xs hover:bg-gray-200"
                  aria-label={`Key ${key}`}
                  type="button"
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

// Option toggle button component
function OptionToggle({ icon, label, enabled, onToggle, speak }) {
  const handleClick = () => {
    if (speak) speak(label);
    onToggle();
  };

  return (
    <button
      onClick={handleClick}
      aria-pressed={enabled}
      className={`p-2 rounded w-full text-left flex items-center space-x-3 ${
        enabled ? "bg-blue-600 text-white" : "bg-gray-200"
      }`}
      aria-label={label}
      type="button"
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}
