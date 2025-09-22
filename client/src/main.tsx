import { createRoot } from "react-dom/client";
import App from "./App";

// CSS is now loaded asynchronously via HTML script to prevent render blocking
// // CSS loaded via async loading in index.html to prevent render blocking
// import "./index.css"; // Commented out - loaded async

createRoot(document.getElementById("root")!).render(<App />);
