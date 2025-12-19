import { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const StarRating = ({ recipeId }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);

  // Load previous rating from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`rating-${recipeId}`);
    if (saved) setRating(Number(saved));
  }, [recipeId]);

  const handleRating = (value) => {
    setRating(value);
    localStorage.setItem(`rating-${recipeId}`, value);
  };

  return (
    <div className="flex items-center gap-1 mt-4">
      {[...Array(5)].map((_, index) => {
        const value = index + 1;
        return (
          <FaStar
            key={value}
            size={26}
            className="cursor-pointer transition"
            color={value <= (hover || rating) ? "#facc15" : "#d1d5db"}
            onClick={() => handleRating(value)}
            onMouseEnter={() => setHover(value)}
            onMouseLeave={() => setHover(null)}
          />
        );
      })}
      <span className="ml-2 text-gray-700 dark:text-gray-300">
        {rating ? `Rated ${rating}/5` : "No rating yet"}
      </span>
    </div>
  );
};

export default StarRating;
