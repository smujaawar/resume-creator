import React from "react";
import { Link, useLocation } from "react-router-dom";

const steps = [
  { to: "/", label: "Basic" },
  { to: "/education", label: "Education" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects/Skills" },
  { to: "/review", label: "Review" },
];

export default function Layout({ children }) {
  const loc = useLocation();
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-bold text-lg">Resume Builder</h1>
          <nav className="space-x-2">
            {steps.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className={`px-3 py-1 rounded ${
                  loc.pathname === s.to
                    ? "bg-blue-600 text-white"
                    : "text-blue-600 hover:underline"
                }`}
              >
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">{children}</main>
    </div>
  );
}
