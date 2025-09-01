"use client";
import React, { useState } from "react";
import { RefreshCw, Copy, Download } from "lucide-react";
import { Theme } from "./themes";

interface ResponseSectionProps {
  theme: Theme;
  response: string;
  isLoading: boolean;
}

const ResponseSection: React.FC<ResponseSectionProps> = ({
  theme,
  response,
  isLoading,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500); // reset after 1.5s
  };

  const downloadJSON = () => {
    const data = {
      response,
      timestamp: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-response.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 border-b border-gray-200">
      {/* Header */}
      <div className="flex mb-2 ml-auto">
        <div className="flex gap-1.5 ml-auto">
          {/* Copy Button with Tooltip */}
          <div className="relative group">
            <button
              onClick={handleCopy}
              className="p-1.5 text-gray-600 hover:text-black hover:bg-gray-50 rounded-md transition disabled:opacity-40 cursor-pointer"
              disabled={!response}
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded-md bg-black text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {copied ? "Copied!" : "Copy"}
            </span>
          </div>

          {/* Download JSON with Tooltip */}
          <div className="relative group">
            <button
              onClick={downloadJSON}
              disabled={!response}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-100 text-gray-700 text-xs rounded-md hover:bg-gray-200 hover:text-black disabled:opacity-40 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              JSON
            </button>
            <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded-md bg-black text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Download
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div
        className={`${theme.responseClass} rounded-md p-3 border min-h-[calc(100vh-429px)]`}
      >
        {isLoading ? (
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>Generating...</span>
          </div>
        ) : response ? (
          <pre className="whitespace-pre-wrap text-sm leading-relaxed">
            {response}
          </pre>
        ) : (
          <p className="text-gray-500 italic text-sm">No response yet...</p>
        )}
      </div>
    </div>
  );
};

export default ResponseSection;
