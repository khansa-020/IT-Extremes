"use client";

import { useEffect, useState } from "react";
import JobCard from "../../components/JobCard";
import Spinner from "../../components/Spinner";
import { fetchJobs } from "../../lib/fetchJobs";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 10;

  // Load jobs from API and sessionStorage
  useEffect(() => {
    const loadJobs = async () => {
      setLoading(true);

      try {
        const apiJobs = await fetchJobs();

        const localJobs = JSON.parse(sessionStorage.getItem("jobs") || "[]");
        const formattedLocalJobs = localJobs.map((job) => ({
          job_id: job.id,
          job_title: job.title,
          employer_name: job.company,
          job_city: job.location,
          job_employment_type: job.jobType,
          job_posted_at_datetime_utc: job.postedDate,
        }));

        const combined = [...formattedLocalJobs, ...apiJobs];
        setJobs(combined);
      } catch (err) {
        console.error("Failed to load jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  // Pagination logic
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  // UI rendering
  return (
    <div className="min-h-screen w-full bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 py-10 px-4 sm:px-8 lg:px-16">
      <h1 className="text-3xl font-bold text-center mb-10">
        Explore Job Listings
      </h1>

      {loading ? (
        <Spinner />
      ) : jobs.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
          No jobs found. Try again later.
        </p>
      ) : (
        <>
          {/* Job Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {currentJobs.map((job) => (
              <JobCard
                key={job.job_id}
                jobId={job.job_id}
                title={job.job_title}
                company={job.employer_name}
                location={job.job_city}
                jobType={job.job_employment_type}
                postedDate={
                  job.job_posted_at_datetime_utc?.split("T")[0] || "N/A"
                }
              />
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="mt-8 flex justify-center items-center gap-4">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-50"
            >
              Previous
            </button>

            <span className="text-sm font-medium">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  prev < totalPages ? prev + 1 : prev
                )
              }
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
