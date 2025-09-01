"use client";
import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Theme } from "./themes";

type ParametersModalProps = {
  theme: Theme;
  selectedModel: string;
  selectedCategory: string;
  temperature: number;
  maxTokens: number;
  setTemperature: React.Dispatch<React.SetStateAction<number>>;
  setMaxTokens: React.Dispatch<React.SetStateAction<number>>;
  setShowParameters: React.Dispatch<React.SetStateAction<boolean>>;
};

const ParametersModal: React.FC<ParametersModalProps> = ({
  theme,
  setShowParameters,
  temperature,
  setTemperature,
  maxTokens,
  setMaxTokens,
}) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setShowParameters(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setShowParameters]);

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.2)] flex items-center justify-center z-50">
      <div
        className="bg-white rounded-xl shadow-lg w-[420px] p-6 relative"
        ref={modalRef}
      >
        {/* Close Button */}
        <button
          onClick={() => setShowParameters(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-lg font-semibold mb-6">Advanced Parameters</h2>

        {/* Temperature */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Temperature ({temperature.toFixed(1)})
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full accent-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Lower = more focused, Higher = more creative
          </p>
        </div>

        {/* Max Tokens */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Tokens ({maxTokens})
          </label>
          <input
            type="range"
            min="50"
            max="2000"
            step="50"
            value={maxTokens}
            onChange={(e) => setMaxTokens(parseInt(e.target.value))}
            className="w-full accent-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Controls response length (higher = longer answers)
          </p>
        </div>

        {/* Done Button */}
        <button
          onClick={() => setShowParameters(false)}
          className={`w-full py-2 rounded-lg bg-gradient-to-r ${theme?.buttonClass} text-black`}
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default ParametersModal;
