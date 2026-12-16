import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Global styles load first so component modules can override them.
import "./index.scss";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
