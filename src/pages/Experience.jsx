import React, { useContext } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../context/ResumeContext";

const schema = Yup.object({
  company: Yup.string().required("Required"),
  role: Yup.string().required("Required"),
  start: Yup.string(),
  end: Yup.string(),
  responsibilities: Yup.string(),
});

export default function Experience() {
  const { resume, addExperience, removeExperience } = useContext(ResumeContext);
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold">Experience</h2>

      <Formik
        initialValues={{
          company: "",
          role: "",
          start: "",
          end: "",
          responsibilities: "",
        }}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          addExperience(values);
          resetForm();
        }}
      >
        {() => (
          <Form className="space-y-2">
            <div className="grid grid-cols-2 gap-3">
              <Field
                name="company"
                placeholder="Company"
                className="border p-2 rounded"
              />
              <Field
                name="role"
                placeholder="Role"
                className="border p-2 rounded"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field
                name="start"
                placeholder="Start (e.g. 2021)"
                className="border p-2 rounded"
              />
              <Field
                name="end"
                placeholder="End (e.g. Present)"
                className="border p-2 rounded"
              />
            </div>
            <Field
              as="textarea"
              name="responsibilities"
              placeholder="Responsibilities / achievements"
              className="w-full border p-2 rounded"
            />

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Add Experience
              </button>
              <button
                type="button"
                onClick={() => navigate("/projects")}
                className="ml-auto bg-blue-600 text-white px-3 py-1 rounded"
              >
                Next: Projects & Skills
              </button>
            </div>
          </Form>
        )}
      </Formik>

      <div>
        <h3 className="font-semibold mt-4">Added experiences</h3>
        <ul className="space-y-2 mt-2">
          {resume.experience.map((e, i) => (
            <li
              key={i}
              className="p-3 border rounded flex justify-between items-start"
            >
              <div>
                <div className="font-bold">
                  {e.role} @ {e.company}
                </div>
                <div className="text-sm text-gray-600">
                  {e.start} - {e.end}
                </div>
                <div className="mt-1">{e.responsibilities}</div>
              </div>
              <div>
                <button
                  onClick={() => removeExperience(i)}
                  className="text-red-600"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
