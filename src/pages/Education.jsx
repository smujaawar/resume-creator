import React, { useContext } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../context/ResumeContext";

const schema = Yup.object({
  school: Yup.string().required("Required"),
  degree: Yup.string(),
  field: Yup.string(),
  start: Yup.string(),
  end: Yup.string(),
  description: Yup.string(),
});

export default function Education() {
  const { resume, addEducation, removeEducation } = useContext(ResumeContext);
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold">Education</h2>

      <Formik
        initialValues={{
          school: "",
          degree: "",
          field: "",
          start: "",
          end: "",
          description: "",
        }}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          addEducation(values);
          resetForm();
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-2">
            <div className="grid grid-cols-2 gap-3">
              <Field
                name="school"
                placeholder="School / University"
                className="border p-2 rounded"
              />
              <Field
                name="degree"
                placeholder="Degree (B.Sc, M.Sc)"
                className="border p-2 rounded"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field
                name="field"
                placeholder="Field of study"
                className="border p-2 rounded"
              />
              <div className="flex gap-2">
                <Field
                  name="start"
                  placeholder="Start year"
                  className="border p-2 rounded"
                />
                <Field
                  name="end"
                  placeholder="End year"
                  className="border p-2 rounded"
                />
              </div>
            </div>
            <Field
              as="textarea"
              name="description"
              placeholder="Description / achievements"
              className="w-full border p-2 rounded"
            />

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Add Education
              </button>
              <button
                type="button"
                onClick={() => navigate("/experience")}
                className="ml-auto bg-blue-600 text-white px-3 py-1 rounded"
              >
                Next: Experience
              </button>
            </div>
          </Form>
        )}
      </Formik>

      <div>
        <h3 className="font-semibold mt-4">Added educations</h3>
        <ul className="space-y-2 mt-2">
          {resume.education.map((e, i) => (
            <li
              key={i}
              className="p-3 border rounded flex justify-between items-start"
            >
              <div>
                <div className="font-bold">
                  {e.school} — {e.degree}
                </div>
                <div className="text-sm text-gray-600">
                  {e.field} • {e.start} - {e.end}
                </div>
                <div className="mt-1">{e.description}</div>
              </div>
              <div>
                <button
                  onClick={() => removeEducation(i)}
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
