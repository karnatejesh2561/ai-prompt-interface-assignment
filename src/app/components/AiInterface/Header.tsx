"use client";
import React from "react";
import { Sparkles, Info } from "lucide-react";
import { Theme } from "./themes";

interface HeaderProps {
  theme: Theme;
  setShowThemeSelector: (show: boolean) => void;
  setShowParameters: (show: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({
  theme,
  setShowThemeSelector,
  setShowParameters,
}) => {
  return (
    <div
      className={`relative bg-gradient-to-r ${theme.headerClass} px-4 py-3 text-white rounded-t-2xl border-b border-gray-200`}
    >
      <div className="flex items-center justify-between">
        {/* Left side - Title */}
        <div className="flex items-center gap-2">
          <div
            className={`p-1.5 ${theme.accentBgClass} backdrop-blur-sm rounded-lg border ${theme.accentBorderClass}`}
          >
            <Sparkles className={`w-4 h-4 ${theme.accentClass}`} />
          </div>
          <div>
            <p
              className={`text-xl font-semibold bg-gradient-to-r ${theme.titleClass} bg-clip-text text-transparent`}
            >
              AI Prompt Interface
            </p>
            <p className="text-xs text-gray-300 mt-0.5">
              Create powerful AI interactions
            </p>
          </div>
        </div>

        {/* Right side - Buttons */}
        <div className="flex gap-1.5">
          {/* Theme Button */}
          <div className="relative group">
            <button
              onClick={() => setShowThemeSelector(true)}
              className={`p-2 ${theme.accentBgClass} backdrop-blur-sm rounded-lg border ${theme.accentBorderClass} hover:bg-opacity-40 cursor-pointer`}
            >
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400"></div>
            </button>
            {/* Tooltip */}
            <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded-md bg-black text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Theme
            </span>
          </div>

          {/* Parameters Button */}
          <div className="relative group">
            <button
              onClick={() => setShowParameters(true)}
              className={`p-2 ${theme.accentBgClass} backdrop-blur-sm rounded-lg border ${theme.accentBorderClass} hover:bg-opacity-40 cursor-pointer`}
            >
              <Info className={`w-4 h-4 ${theme.accentClass}`} />
            </button>
            {/* Tooltip */}
            <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded-md bg-black text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Parameters
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
