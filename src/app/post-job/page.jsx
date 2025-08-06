"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const PostJob = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    jobType: "",
    applyLink: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { title, company, location, description, jobType, applyLink } = formData;

    // Basic validation
    if (!title || !company || !location || !description || !jobType || !applyLink) {
      setError("All fields are required.");
      return;
    }

    const newJob = {
      ...formData,
      id: Date.now(), // Unique ID
      postedDate: new Date().toISOString(),
    };

    const existing = JSON.parse(sessionStorage.getItem("jobs") || "[]");
    sessionStorage.setItem("jobs", JSON.stringify([newJob, ...existing]));

    router.push("/"); // Navigate back to home or job list
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Post a Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { label: "Job Title", name: "title" },
          { label: "Company", name: "company" },
          { label: "Location", name: "location" },
          { label: "Description", name: "description", type: "textarea" },
          { label: "Job Type", name: "jobType" },
          { label: "Apply Link", name: "applyLink" },
        ].map(({ label, name, type }) => (
          <div key={name}>
            <label className="block font-medium">{label}</label>
            {type === "textarea" ? (
              <textarea
                name={name}
                className="w-full border p-2 rounded"
                value={formData[name]}
                onChange={handleChange}
              />
            ) : (
              <input
                type="text"
                name={name}
                className="w-full border p-2 rounded"
                value={formData[name]}
                onChange={handleChange}
              />
            )}
          </div>
        ))}
         {error && <p className="text-red-500 mb-4">{error}</p>}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Post Job
        </button>
      </form>
    </div>
  );
};

export default PostJob;
