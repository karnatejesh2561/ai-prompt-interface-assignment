export type ThemeKey =
  | "yellow"
  | "blue"
  | "purple"
  | "green"
  | "orange"
  | "dark"
  | "light";

export interface Theme {
  name?: string;
  bgClass?: string;
  headerClass?: string;
  titleClass?: string;
  accentClass?: string;
  accentBgClass?: string;
  accentBorderClass?: string;
  buttonClass?: string;
  responseClass?: string;
  inputClass?: string;
  focusClass?: string;

  // extra optional classes
  cardClass?: string;
  textClass?: string;
  textSecondaryClass?: string;
}

export const colorThemes: Record<ThemeKey, Theme> = {
  yellow: {
    name: "Yellow Tech",
    bgClass: "from-yellow-50 to-yellow-100",
    headerClass: "from-gray-900 via-gray-800 to-black",
    titleClass: "from-white to-yellow-200",
    accentClass: "text-yellow-400",
    accentBgClass: "bg-yellow-400/20",
    accentBorderClass: "border-yellow-400/30",
    buttonClass:
      "from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600",
    responseClass: "bg-yellow-50 border-yellow-200",
    inputClass: "bg-yellow-50 border-yellow-200",
    focusClass: "focus:ring-yellow-400",
  },
  blue: {
    name: "Azure AI",
    bgClass: "from-blue-50 to-indigo-50",
    headerClass: "from-slate-900 via-blue-900 to-indigo-900",
    titleClass: "from-white to-blue-200",
    accentClass: "text-blue-400",
    accentBgClass: "bg-blue-400/20",
    accentBorderClass: "border-blue-400/30",
    buttonClass:
      "from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700",
    responseClass: "bg-blue-50 border-blue-200",
    inputClass: "bg-blue-50 border-blue-200",
    focusClass: "focus:ring-blue-400",
  },
  purple: {
    name: "Neural Purple",
    bgClass: "from-purple-50 to-violet-50",
    headerClass: "from-gray-900 via-purple-900 to-violet-900",
    titleClass: "from-white to-purple-200",
    accentClass: "text-purple-400",
    accentBgClass: "bg-purple-400/20",
    accentBorderClass: "border-purple-400/30",
    buttonClass:
      "from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700",
    responseClass: "bg-purple-50 border-purple-200",
    inputClass: "bg-purple-50 border-purple-200",
    focusClass: "focus:ring-purple-400",
  },
  green: {
    name: "Emerald AI",
    bgClass: "from-emerald-50 to-teal-50",
    headerClass: "from-gray-900 via-emerald-900 to-teal-900",
    titleClass: "from-white to-emerald-200",
    accentClass: "text-emerald-400",
    accentBgClass: "bg-emerald-400/20",
    accentBorderClass: "border-emerald-400/30",
    buttonClass:
      "from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700",
    responseClass: "bg-emerald-50 border-emerald-200",
    inputClass: "bg-emerald-50 border-emerald-200",
    focusClass: "focus:ring-emerald-400",
  },
  orange: {
    name: "Cyber Orange",
    bgClass: "from-orange-50 to-amber-50",
    headerClass: "from-gray-900 via-orange-900 to-amber-900",
    titleClass: "from-white to-orange-200",
    accentClass: "text-orange-400",
    accentBgClass: "bg-orange-400/20",
    accentBorderClass: "border-orange-400/30",
    buttonClass:
      "from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700",
    responseClass: "bg-orange-50 border-orange-200",
    inputClass: "bg-orange-50 border-orange-200",
    focusClass: "focus:ring-orange-400",
  },
  dark: {
    name: "Dark Mode",
    bgClass: "from-[#0d0d0d] to-[#1a1a1a]", // smooth dark gradient
    headerClass: "from-black via-[#1b1b1b] to-[#2a2a2a]",
    titleClass: "from-white to-white", // always white
    accentClass: "text-white", // white text for accents
    accentBgClass: "bg-gray-700/30 backdrop-blur-sm",
    accentBorderClass: "border-gray-700/50",
    buttonClass:
      "from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 active:scale-[0.98] transition text-white",
    responseClass:
      "bg-[#1c1c1c] border border-gray-700 rounded-xl shadow-sm text-white",
    inputClass:
      "bg-[#1c1c1c]/90 border border-gray-700 focus:ring-2 focus:ring-gray-400 focus:outline-none rounded-lg backdrop-blur-sm text-white placeholder-gray-400",
    focusClass: "focus:ring-gray-400 focus:border-gray-500",
    cardClass:
      "bg-[#1a1a1a]/95 border border-gray-800 shadow-lg rounded-2xl text-white",
    textClass: "text-white", // primary text white
    textSecondaryClass: "text-white/80", // slightly dimmed but still white
  },
  light: {
    name: "Light Mode",
    bgClass: "from-gray-50 to-white",
    headerClass: "from-gray-100 via-gray-200 to-gray-300",
    titleClass: "from-black to-gray-700",
    accentClass: "text-gray-700",
    accentBgClass: "bg-gray-200/50",
    accentBorderClass: "border-gray-300/50",
    buttonClass:
      "from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400",
    responseClass: "bg-white border-gray-300",
    inputClass: "bg-white border-gray-300",
    focusClass: "focus:ring-gray-400",
    cardClass: "bg-white",
    textClass: "text-black",
    textSecondaryClass: "text-gray-600",
  },
};
