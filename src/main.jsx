import React from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
// Self-hosted brand typefaces (SIL OFL 1.1); loaded before app styles so tokens resolve.
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
// Arabic faces (Arabic subset only): Amiri for headings, IBM Plex Sans Arabic for text.
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./app/styles/index.css";
import "react-toastify/dist/ReactToastify.css";
import "./shared/theme/theme.js";
import "./shared/i18n/language.js";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
