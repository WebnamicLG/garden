import { createRoot } from "react-dom/client";
import App from "./App";

// CSS loaded asynchronously via preload in HTML to prevent render blocking
// import "./index.css"; // Loaded via preload to avoid render blocking

createRoot(document.getElementById("root")!).render(<App />);
