"use client";
import React from "react";
import { Send, RefreshCw } from "lucide-react";
import { Theme } from "./themes";
import CategoryDropdown from "./CategoryDropdown";

interface PromptSectionProps {
  theme: Theme;
  prompt: string;
  setPrompt: (val: string) => void;
  selectedModel: string;
  setSelectedModel: (val: string) => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  models: string[];
  categories: string[];
  handleSubmit: () => void;
  isLoading: boolean;
}

const PromptSection: React.FC<PromptSectionProps> = ({
  theme,
  prompt,
  setPrompt,
  selectedModel,
  setSelectedModel,
  selectedCategory,
  setSelectedCategory,
  models,
  categories,
  handleSubmit,
  isLoading,
}) => {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-md rounded-b-2xl">
      {/* Textarea */}
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className={`w-full h-15 sm:h-32 px-4 py-3 ${theme.inputClass} border rounded-lg focus:ring-2 ${theme.focusClass} resize-none text-black`}
        placeholder="Ask me anything..."
      />

      {/* Mobile Layout */}
      <div className="mt-4 space-y-3 sm:hidden">
        {/* Model + Category side by side */}
        <div className="flex gap-3">
          <div className="flex-1 min-w-[120px] cursor-pointer">
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Model
            </label>
            <CategoryDropdown
              selectedCategory={selectedModel}
              setSelectedCategory={setSelectedModel}
              categories={models}
            />
          </div>

          <div className="flex-1 min-w-[120px] cursor-pointer">
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Category
            </label>
            <CategoryDropdown
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categories={categories}
            />
          </div>
        </div>

        {/* Char count + Send button stacked */}
        <div className="flex flex-col gap-3">
          <div className="text-sm text-gray-500">
            {prompt.length} characters
          </div>

          <button
            onClick={handleSubmit}
            disabled={isLoading || !prompt.trim()}
            className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r ${theme.buttonClass} text-black px-6 py-2 rounded-lg disabled:opacity-50`}
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden sm:flex flex-wrap items-end gap-3 mt-4">
        {/* Char count */}
        <div className="text-sm text-gray-500 flex-1 min-w-[120px]">
          {prompt.length} characters
        </div>

        {/* Model */}
        <div className="min-w-[140px] cursor-pointer">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Model
          </label>
          <CategoryDropdown
            selectedCategory={selectedModel}
            setSelectedCategory={setSelectedModel}
            categories={models}
          />
        </div>

        {/* Category */}
        <div className="min-w-[140px] cursor-pointer">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Category
          </label>
          <CategoryDropdown
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
          />
        </div>

        {/* Send button */}
        <button
          onClick={handleSubmit}
          disabled={isLoading || !prompt.trim()}
          className={`flex items-center gap-2 bg-gradient-to-r ${theme.buttonClass} text-black px-6 py-2 rounded-lg disabled:opacity-50 cursor-pointer`}
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PromptSection;
