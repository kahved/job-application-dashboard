import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import ApplicationDetails from "./pages/ApplicationDetails";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/applications" replace />}
                />

                <Route path="/applications" element={<App />} />
                <Route
                    path="/applications/:id"
                    element={<ApplicationDetails />}
                />
            </Routes>
        </BrowserRouter>
    </StrictMode>,
);
