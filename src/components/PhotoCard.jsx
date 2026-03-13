import React from "react";

const PhotoCard = ({ photo, isFavorite, onToggle }) => {
  const imageUrl = "https://picsum.photos/id/" + photo.id + "/600/400";

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-md transition-shadow duration-200">
      <img
        src={imageUrl}
        alt={`Photo by ${photo.author}`}
        loading="lazy"
        className="w-full h-48 object-cover"
      />

      <div className="flex items-center justify-between px-3 py-2">
        <p className="text-sm text-gray-700 font-medium truncate">
          {photo.author}
        </p>

        <button
          onClick={() => onToggle(photo.id)}
          className="text-xl focus:outline-none"
          aria-label="Toggle favorite"
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
};

export default PhotoCard;
