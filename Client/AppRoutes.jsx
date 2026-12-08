
import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import StructuralLayout from "./src/components/StructuralLayout";

import Home from "./src/Pages/HomePage";
import AboutPage from "./src/Pages/AboutPage";
import Services from "./src/Pages/ServicesPage";
import Projects from "./src/Pages/ProjectsPage";
import Contact from "./src/Pages/ContactPage";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<StructuralLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;