import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// No StrictMode: the demo runs on `vite dev` where StrictMode double-invokes effects,
// which would start the camera / scan timers twice. Reliability over dev double-checks.
createRoot(document.getElementById("root")!).render(<App />);
