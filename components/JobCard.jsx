"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaHeart, FaRegHeart } from "react-icons/fa"; // ✅ Don't forget this!

const JobCard = ({ jobId, title, company, location, jobType, postedDate }) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorited(saved.includes(jobId));
  }, [jobId]);

  const toggleFavorite = () => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    let updated;

    if (stored.includes(jobId)) {
      updated = stored.filter((id) => id !== jobId);
      setIsFavorited(false);
    } else {
      updated = [...stored, jobId];
      setIsFavorited(true);
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const handleViewDetails = () => {
    router.push(`/${jobId}`);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col justify-between relative">
      <button
        className="absolute top-3 right-3 text-red-500"
        onClick={toggleFavorite}
      >
        {isFavorited ? <FaHeart /> : <FaRegHeart />}
      </button>

      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
        <p className="text-gray-700 text-sm">{company}</p>
        <p className="text-gray-600 text-sm">{location}</p>
        <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
          <span className="bg-gray-100 px-2 py-1 rounded">{jobType}</span>
          <span>{postedDate}</span>
        </div>
      </div>

      <button
        onClick={handleViewDetails}
        className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
      >
        View Details
      </button>
    </div>
  );
};

export default JobCard; // ✅ this line is required
