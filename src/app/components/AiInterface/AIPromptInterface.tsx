"use client";
import React, { useState } from "react";
import Header from "./Header";
import ResponseSection from "./ResponseSection";
import PromptSection from "./PromptSection";
import ThemeSelectorModal from "./ThemeSelectorModal";
import ParametersModal from "./ParametersModal";

import { colorThemes, ThemeKey } from "./themes";

export default function AIPromptInterface() {
  const [selectedModel, setSelectedModel] = useState("GPT-3.5");
  const [selectedCategory, setSelectedCategory] = useState("General");
  const [prompt, setPrompt] = useState("Ask me anything...");
  const [response, setResponse] = useState("");
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [isLoading, setIsLoading] = useState(false);
  const [showParameters, setShowParameters] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeKey>("blue");
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  const models = ["GPT-3.5", "GPT-4", "Claude", "PaLM"];
  const categories = ["General", "Analysis", "Creative", "Code", "Business"];
  const theme = colorThemes[currentTheme];

  const handleSubmit = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setResponse(
        `Sample response for "${prompt}"\n\nModel: ${selectedModel}, Category: ${selectedCategory}, Temperature: ${temperature}, Tokens: ${maxTokens}`
      );
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-br ${theme.bgClass} p-4`}
    >
      <div className="w-full h-full bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col">
        <Header
          theme={theme}
          setShowThemeSelector={setShowThemeSelector}
          setShowParameters={setShowParameters}
        />
        <ResponseSection
          theme={theme}
          response={response}
          isLoading={isLoading}
        />
        <PromptSection
          theme={theme}
          prompt={prompt}
          setPrompt={setPrompt}
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          models={models}
          categories={categories}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
      </div>

      {/* Modals */}
      {showThemeSelector && (
        <ThemeSelectorModal
          theme={theme}
          currentTheme={currentTheme}
          setCurrentTheme={setCurrentTheme}
          setShowThemeSelector={setShowThemeSelector}
        />
      )}
      {showParameters && (
        <ParametersModal
          theme={theme}
          selectedModel={selectedModel}
          selectedCategory={selectedCategory}
          temperature={temperature}
          maxTokens={maxTokens}
          setTemperature={setTemperature}
          setMaxTokens={setMaxTokens}
          setShowParameters={setShowParameters}
        />
      )}
    </div>
  );
}
