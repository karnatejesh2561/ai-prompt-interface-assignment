# Frontend & UI/UX Designer Assessment

## 📌 Objective

Survey several leading AI platforms, choose the **6–8 core features** you find most compelling, then research, design, and build a polished, frontend-only prototype of your own AI interface exposing those essentials.

---

## 🛠 Tech Stack

- **Next.js** (functional components, TypeScript with strict mode)
- **Tailwind CSS**
- **Storybook** (component library showcase)
- **Deployment:** Vercel

---

## 📖 Research

Reviewed the following platforms:

1. **OpenAI Playground** – clear UI, rich parameter controls, great for experimentation.
2. **Hugging Face Spaces** – community-driven, variety of AI apps, flexible templates.
3. **Anthropic Claude UI** – simple prompt/response design, focus on safety.
4. **Microsoft Copilot** – integrated into workflows, polished minimal UI.

### ✅ Key Features Chosen (6–8):

- Dropdown **Model Selector** (e.g., GPT-3.5, GPT-4, Claude, Custom).
- **Prompt Editor** with template selection.
- **Parameters Panel** (temperature, tokens, max length, etc.).
- **Chat/Output Area** with prompt → response flow.
- **Theme Toggle** (light/dark, persistent in localStorage).
- **Responsive Layout** (mobile-first).
- **Reusable Component Library** (button, slider, modal, chat bubble).
- **Accessibility**: focus states, ARIA labels, keyboard navigation.

---

## 🎨 Design

- **Tool Used**:
- Created mockup by claude ai of main interface including:
  - Model dropdown
  - Parameters panel
  - Prompt area
  - Response chat window
- Used **Tailwind grid + responsive breakpoints** for layout.

---

## ⚙️ Development

### Components Implemented

1. **Model Selector** – dropdown to choose between models.
2. **Prompt Editor** – textarea with templates (dummy JSON data).
3. **Parameters Panel** – sliders/inputs for temperature, tokens, max length.
4. **Chat/Output Area** – displays prompt & response (with “copy” & “download JSON”).
5. **Theme Toggle** – light/dark/color mode stored in localStorage.
6. **Reusable UI Components** – Button, Slider, Modal, ChatBubble.

### Accessibility

- Fully keyboard navigable.
- Added ARIA labels & roles.
- Clear focus states.

---

## 📚 Component Library & Storybook

- Storybook configured.
- Wrote stories for:
  - **Button**
  - **Slider**
  - **Modal**
  - **ChatBubble**

---

## 🚀 Deployment

- Deployed on **Vercel** (or Netlify).
- **Live Link:**

---

## 📂 Project Structure

├── components/ # Reusable UI components
│ ├── Button.tsx
│ ├── Modal.tsx
│ ├── Slider.tsx
│ └── ChatBubble.tsx
├── pages/ # Next.js pages
│ ├── index.tsx
│ └── api/ (mock JSON data)
├── styles/ # Tailwind global styles
├── public/ # Static assets
├── .storybook/ # Storybook config
├── README.md
└── tsconfig.json # Strict TypeScript config

---

## 📝 Implementation Notes

- All components built with **TypeScript (strict mode)**.
- Used Tailwind utility classes for responsive design.
- LocalStorage persists **theme settings**.

---

## 📦 Submission Includes

- ✅ Live deployed URL
- ✅ Full TypeScript source code (strict mode)
- ✅ README.md (this file)
- ✅ Dummy Json
- ✅ Storybook setup with 4+ components

---

## 📄 License

This project is open source under the [MIT License](LICENSE).
