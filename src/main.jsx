import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "water.css/out/dark.min.css";
import App from "./components/app/index";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
