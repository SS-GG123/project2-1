import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

/*
 * main.jsx is the entry point of the React app.
 * createRoot mounts the React tree into the <div id="root"> in index.html.
 * StrictMode helps catch potential issues during development (no effect in production).
 */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
