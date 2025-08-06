"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchJobDetail } from "../../../lib/fetchJobDetail";
import Spinner from "../../../components/Spinner";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function JobDetailPage() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      const data = await fetchJobDetail(id);
      setJob(data);
      setLoading(false);

      const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
      setIsFavorited(favorites.includes(id));
    };

    fetchDetail();
  }, [id]);

  const toggleFavorite = () => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    let updated;

    if (stored.includes(id)) {
      updated = stored.filter((favId) => favId !== id);
      setIsFavorited(false);
    } else {
      updated = [...stored, id];
      setIsFavorited(true);
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (loading) return <Spinner />;

  if (!job) return <p className="text-center mt-10">Job not found.</p>;

  return (
    <div className="min-h-screen px-6 sm:px-12 lg:px-24 py-10 bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg relative">
        <button
          className="absolute top-6 right-6 text-red-500 text-xl"
          onClick={toggleFavorite}
        >
          {isFavorited ? <FaHeart /> : <FaRegHeart />}
        </button>

        <h1 className="text-2xl font-bold mb-2">{job.job_title}</h1>
        <p className="text-gray-700">{job.employer_name}</p>
        <p className="text-gray-500 text-sm mb-4">{job.job_city}</p>

        <div className="flex flex-wrap gap-2 text-sm mb-6">
          <span className="bg-gray-200 px-2 py-1 rounded">
            {job.job_employment_type}
          </span>
          <span className="text-gray-500">{job.job_posted_at_datetime_utc?.split("T")[0]}</span>
        </div>

        <div className="text-gray-800 whitespace-pre-line mb-6">
          {job.job_description || "No job description available."}
        </div>

        <a
          href={job.job_apply_link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
}
