import React, { useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../context/ResumeContext";

const schema = Yup.object().shape({
  firstName: Yup.string().required("Required"),
  lastName: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  phone: Yup.string().nullable(),
  title: Yup.string().nullable(),
  summary: Yup.string().nullable(),
});

export default function BasicDetails() {
  const { resume, updateBasic } = useContext(ResumeContext);
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Basic details</h2>
      <Formik
        initialValues={resume.basic}
        validationSchema={schema}
        onSubmit={(values) => {
          updateBasic(values);
          navigate("/education");
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-sm">First name</label>
                <Field name="firstName" className="w-full border p-2 rounded" />
                <ErrorMessage
                  name="firstName"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm">Last name</label>
                <Field name="lastName" className="w-full border p-2 rounded" />
                <ErrorMessage
                  name="lastName"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm">Email</label>
                <Field name="email" className="w-full border p-2 rounded" />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm">Phone</label>
                <Field name="phone" className="w-full border p-2 rounded" />
              </div>
            </div>

            <div>
              <label className="block text-sm">Job title</label>
              <Field name="title" className="w-full border p-2 rounded" />
            </div>

            <div>
              <label className="block text-sm">Professional summary</label>
              <Field
                as="textarea"
                name="summary"
                rows="4"
                className="w-full border p-2 rounded"
              />
            </div>

            <div className="flex justify-between">
              <div />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded"
                disabled={isSubmitting}
              >
                Next: Education
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
