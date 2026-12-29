import { createRoot } from "react-dom/client";
import "./index.css";
import { startSectionScroll, startTilt } from "./motion";
import App from "./App.jsx";

startTilt();
startSectionScroll();

createRoot(document.getElementById("root")).render(<App />);
