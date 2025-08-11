import React, { createContext, useEffect, useState } from "react";

export const ResumeContext = createContext();

const DEFAULT = {
  basic: {
    firstName: "",
    lastName: "",
    title: "",
    email: "",
    phone: "",
    summary: "",
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
};

export const ResumeProvider = ({ children }) => {
  const [resume, setResume] = useState(() => {
    const saved = localStorage.getItem("resumeData");
    return saved ? JSON.parse(saved) : DEFAULT;
  });

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resume));
  }, [resume]);

  const updateBasic = (basic) => setResume((p) => ({ ...p, basic }));
  const addEducation = (edu) =>
    setResume((p) => ({ ...p, education: [...p.education, edu] }));
  const removeEducation = (idx) =>
    setResume((p) => ({
      ...p,
      education: p.education.filter((_, i) => i !== idx),
    }));

  const addExperience = (exp) =>
    setResume((p) => ({ ...p, experience: [...p.experience, exp] }));
  const removeExperience = (idx) =>
    setResume((p) => ({
      ...p,
      experience: p.experience.filter((_, i) => i !== idx),
    }));

  const addProject = (proj) =>
    setResume((p) => ({ ...p, projects: [...p.projects, proj] }));
  const removeProject = (idx) =>
    setResume((p) => ({
      ...p,
      projects: p.projects.filter((_, i) => i !== idx),
    }));

  const addSkill = (skill) => {
    if (!skill) return;
    setResume((p) => ({
      ...p,
      skills: Array.from(new Set([...p.skills, skill])),
    }));
  };
  const removeSkill = (skill) =>
    setResume((p) => ({ ...p, skills: p.skills.filter((s) => s !== skill) }));

  const clearAll = () => {
    setResume(DEFAULT);
    localStorage.removeItem("resumeData");
  };

  return (
    <ResumeContext.Provider
      value={{
        resume,
        updateBasic,
        addEducation,
        removeEducation,
        addExperience,
        removeExperience,
        addProject,
        removeProject,
        addSkill,
        removeSkill,
        clearAll,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};
