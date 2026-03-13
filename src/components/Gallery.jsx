import React, { useReducer, useState, useCallback, useMemo } from "react";
import PhotoCard from "./PhotoCard";
import useFetchPhotos from "../hooks/useFetchPhotos";
import {
  favoritesReducer,
  getInitialState,
  TOGGLE_FAVORITE,
} from "../reducers/favoritesReducer";

const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos();
  const [favoriteIds, dispatch] = useReducer(
    favoritesReducer,
    [],
    getInitialState,
  );
  const [query, setQuery] = useState("");
  const handleSearch = useCallback((e) => {
    setQuery(e.target.value);
  }, []);

  const handleToggle = useCallback((id) => {
    dispatch({ type: TOGGLE_FAVORITE, payload: id });
  }, []);

  const filteredPhotos = useMemo(() => {
    if (query.trim() === "") return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(query.toLowerCase()),
    );
  }, [photos, query]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-500">
        <p>Something went wrong: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search by author name..."
        className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <p className="text-sm text-gray-400 mb-4">
        Showing {filteredPhotos.length} of {photos.length} photos
      </p>

      {filteredPhotos.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          No photos found for "{query}"
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFavorite={favoriteIds.includes(photo.id)}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
