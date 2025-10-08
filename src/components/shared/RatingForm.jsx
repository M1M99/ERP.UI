import { useContext, useState } from "react";
import axios from "axios";
import { token } from "../../helpers/GetToken";
import { context } from "../../context/AppContext";

export default function RatingForm({ productId, onRated }) {
  const [score, setScore] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useContext(context)
  const handleRating = async () => {
    try {
      setLoading(true);
      setError(null);

      await axios.post(
        "http://localhost:8000/api/ratings/",
        {
          product_id: productId,
          score: score
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (onRated) onRated();
    } catch (err) {
      setError("Failed to submit rating.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-2">
      <div className="flex space-x-1 mb-2">
        {Array.from({ length: 5 }).map((_, index) => {
          const starValue = index + 1;
          return (
            <svg
              key={index}
              onClick={() => setScore(starValue)}
              onMouseEnter={() => setHovered(starValue)}
              onMouseLeave={() => setHovered(0)}
              className={`w-4 h-4 cursor-pointer ${starValue <= (hovered || score)
                  ? "text-yellow-400"
                  : "text-gray-300"
                }`}
              fill="currentColor"
              viewBox="0 0 22 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
            </svg>
          );
        })}
      </div>
      {user &&
        <button
          disabled={loading || score === 0}
          onClick={handleRating}
          className="text-white bg-green-600 hover:bg-green-700 font-medium rounded text-sm px-4 py-1.5"
        >
          {loading ? "Submitting..." : "Submit Rating"}
        </button>}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
