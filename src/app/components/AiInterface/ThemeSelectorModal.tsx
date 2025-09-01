"use client";
import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { colorThemes, Theme, ThemeKey } from "./themes";

interface ThemeSelectorModalProps {
  theme: Theme;
  currentTheme: ThemeKey;
  setCurrentTheme: React.Dispatch<React.SetStateAction<ThemeKey>>;
  setShowThemeSelector: React.Dispatch<React.SetStateAction<boolean>>;
}

const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  currentTheme,
  setCurrentTheme,
  setShowThemeSelector,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  // ✅ Close on ESC key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowThemeSelector(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [setShowThemeSelector]);

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setShowThemeSelector(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setShowThemeSelector]);

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.2)] flex items-center justify-center z-50">
      {/* Modal Content */}
      <div
        ref={modalRef}
        className="bg-white rounded-xl shadow-lg w-110 p-6 relative"
      >
        {/* Close Button */}
        <button
          onClick={() => setShowThemeSelector(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-lg font-semibold mb-4">Choose Theme</h2>
        <div className="grid grid-cols-2 gap-3">
          {(Object.entries(colorThemes) as [ThemeKey, Theme][]).map(
            ([key, themeObj]) => (
              <button
                key={key}
                onClick={() => {
                  setCurrentTheme(key);
                  setShowThemeSelector(false);
                }}
                className={`p-4 rounded-lg border text-left transition ${
                  currentTheme === key
                    ? "border-blue-500 ring-2 ring-blue-300"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <div
                  className={`h-6 w-6 rounded-full mb-2 bg-gradient-to-r ${themeObj.buttonClass}`}
                ></div>
                <div className="font-medium">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </div>
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ThemeSelectorModal;
