"use client";

import { useEffect, useState } from "react";
import JobCard from "../../../components/JobCard";
import Spinner from "../../../components/Spinner";
import { fetchJobs } from "../../../lib/fetchJobs";

export default function FavoritesPage() {
  const [jobs, setJobs] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getJobs = async () => {
      setLoading(true);
      const data = await fetchJobs();
      const savedIds = JSON.parse(localStorage.getItem("favorites")) || [];
      const filtered = data.filter((job) => savedIds.includes(job.job_id));

      setJobs(filtered);
      setFavorites(savedIds);
      setLoading(false);
    };

    getJobs();
  }, []);

  return (
    <div className="min-h-screen w-[98.92vw] bg-gray-200 py-10 px-4 sm:px-8 lg:px-16">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Your Favorite Jobs
      </h1>

      {loading ? (
        <Spinner />
      ) : favorites.length === 0 ? (
        <p className="text-center text-gray-500">No favorites saved yet.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <JobCard
              key={job.job_id}
              jobId={job.job_id}
              title={job.job_title}
              company={job.employer_name}
              location={job.job_city}
              jobType={job.job_employment_type}
              postedDate={job.job_posted_at_datetime_utc?.split("T")[0]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
