import React, { useContext, useState } from "react";
import { Formik, Form, Field } from "formik";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../context/ResumeContext";

export default function ProjectsSkills() {
  const { resume, addProject, removeProject, addSkill, removeSkill } =
    useContext(ResumeContext);
  const [skillInput, setSkillInput] = useState("");
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold">Projects</h2>

      <Formik
        initialValues={{ name: "", description: "", link: "", tech: "" }}
        onSubmit={(values, { resetForm }) => {
          addProject(values);
          resetForm();
        }}
      >
        {() => (
          <Form className="space-y-2">
            <Field
              name="name"
              placeholder="Project name"
              className="border p-2 rounded w-full"
            />
            <Field
              name="description"
              placeholder="Short description"
              as="textarea"
              className="border p-2 rounded w-full"
            />
            <div className="grid grid-cols-2 gap-3">
              <Field
                name="link"
                placeholder="Demo / repo link"
                className="border p-2 rounded"
              />
              <Field
                name="tech"
                placeholder="Tech stack (comma separated)"
                className="border p-2 rounded"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Add Project
              </button>
              <button
                type="button"
                className="ml-auto bg-blue-600 text-white px-3 py-1 rounded"
                onClick={() => navigate("/review")}
              >
                Next: Review
              </button>
            </div>
          </Form>
        )}
      </Formik>

      <div>
        <h3 className="font-semibold mt-4">Added projects</h3>
        <ul className="space-y-2 mt-2">
          {resume.projects.map((p, i) => (
            <li key={i} className="p-3 border rounded flex justify-between">
              <div>
                <div className="font-bold">{p.name}</div>
                <div className="text-sm text-gray-600">{p.tech}</div>
                <div>{p.description}</div>
                {p.link && (
                  <a
                    className="text-blue-600"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Link
                  </a>
                )}
              </div>
              <button className="text-red-600" onClick={() => removeProject(i)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold">Skills</h3>
        <div className="flex gap-2 mt-2">
          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            placeholder="Type skill and click Add"
            className="border p-2 rounded flex-1"
          />
          <button
            onClick={() => {
              addSkill(skillInput.trim());
              setSkillInput("");
            }}
            className="bg-indigo-600 text-white px-3 py-1 rounded"
          >
            Add Skill
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {resume.skills.map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-gray-100 border"
            >
              <span>{s}</span>
              <button className="text-red-500" onClick={() => removeSkill(s)}>
                x
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
