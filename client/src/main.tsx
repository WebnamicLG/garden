import { createRoot } from "react-dom/client";
import App from "./App";

// CSS loaded dynamically after React hydration to prevent render blocking
// Dynamic import ensures Vite treats CSS as async chunk, not blocking stylesheet
import("./index.css").then(() => {
  // Remove critical CSS after full CSS loads to prevent conflicts
  setTimeout(() => {
    const critical = document.getElementById("critical-css");
    if (critical) critical.remove();
  }, 100);
});

createRoot(document.getElementById("root")!).render(<App />);
