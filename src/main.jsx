import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "tiny-slider/dist/tiny-slider.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
