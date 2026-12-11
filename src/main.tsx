import { PortfolioErrorBoundary } from "./components/PortfolioErrorBoundary";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<PortfolioErrorBoundary><App /></PortfolioErrorBoundary>);
