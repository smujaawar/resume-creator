import React, { useContext } from "react";
import { ResumeContext } from "../context/ResumeContext";

export default function ResumePreview({ className = "" }) {
  const { resume } = useContext(ResumeContext);

  const { basic, education, experience, projects, skills } = resume;

  return (
    <div
      id="resume-preview"
      className={`p-6 bg-white text-black max-w-3xl ${className}`}
    >
      <header className="mb-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold">
              {basic.firstName} {basic.lastName}
            </h1>
            <div className="text-sm text-gray-700">{basic.title}</div>
            <div className="text-sm">
              {basic.email} • {basic.phone}
            </div>
          </div>
        </div>
        {basic.summary && <p className="mt-3">{basic.summary}</p>}
      </header>

      <section className="mb-4">
        <h3 className="font-semibold">Experience</h3>
        {experience.map((e, i) => (
          <div key={i} className="mt-2">
            <div className="font-bold">
              {e.role} • <span className="font-normal">{e.company}</span>
            </div>
            <div className="text-sm text-gray-600">
              {e.start} - {e.end}
            </div>
            <div>{e.responsibilities}</div>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <h3 className="font-semibold">Education</h3>
        {education.map((ed, i) => (
          <div key={i} className="mt-2">
            <div className="font-bold">
              {ed.school} — {ed.degree}
            </div>
            <div className="text-sm text-gray-600">
              {ed.field} • {ed.start} - {ed.end}
            </div>
            <div>{ed.description}</div>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <h3 className="font-semibold">Projects</h3>
        {projects.map((p, i) => (
          <div key={i} className="mt-2">
            <div className="font-bold">{p.name}</div>
            <div className="text-sm text-gray-600">{p.tech}</div>
            <div>{p.description}</div>
            {p.link && (
              <div>
                <a href={p.link}>{p.link}</a>
              </div>
            )}
          </div>
        ))}
      </section>

      {skills.length > 0 && (
        <section className="mb-4">
          <h3 className="font-semibold">Skills</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.map((s) => (
              <span key={s} className="px-2 py-1 border rounded text-sm">
                {s}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
