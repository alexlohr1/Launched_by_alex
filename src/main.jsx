import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { LanguageProvider } from "./LanguageContext.jsx";
import "./index.css";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
);

// Hydrate the static, fully indexable page instead of erasing it on load.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
