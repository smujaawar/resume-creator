import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BasicDetails from "./pages/BasicDetails";
import Education from "./pages/Education";
import Layout from "./components/Layout";
import Experience from "./pages/Experience";
import ProjectsSkills from "./pages/ProjectsSkills";
import Review from "./pages/Review";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<BasicDetails />} />
        <Route path="/education" element={<Education />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<ProjectsSkills />} />
        <Route path="/review" element={<Review />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  );
}
