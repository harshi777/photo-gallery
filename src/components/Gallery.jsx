import { useState, useReducer, useEffect, useCallback, useMemo } from "react";

import useFetchPhotos from "../hooks/useFetchPhotos";

import {
  favouritesReducer,
  loadFavourites,
  saveFavourites,
} from "../hooks/favouritesReducer";

import PhotoCard from "./PhotoCard";
import SearchBar from "./SearchBar";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos();
  const [query, setQuery] = useState("");
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    undefined,
    loadFavourites,
  );

  useEffect(() => {
    saveFavourites(favourites);
  }, [favourites]);

  const handleSearchChange = useCallback((value) => {
    setQuery(value);
  }, []);

  const filteredPhotos = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(trimmed),
    );
  }, [photos, query]);

  const handleToggleFavourite = useCallback((photoId) => {
    dispatch({ type: "TOGGLE", payload: photoId });
  }, []);

  const favouriteCount = favourites.size;

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-stone-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl text-stone-900 leading-tight">
              Photo Gallery
            </h1>
            {!loading && !error && (
              <p className="text-stone-400 text-xs mt-0.5">
                {filteredPhotos.length} photo
                {filteredPhotos.length !== 1 ? "s" : ""}
                {favouriteCount > 0 && (
                  <span className="ml-2 text-red-400">
                    · {favouriteCount} favourite
                    {favouriteCount !== 1 ? "s" : ""}
                  </span>
                )}
              </p>
            )}
          </div>

          {!loading && !error && (
            <SearchBar query={query} onChange={handleSearchChange} />
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && filteredPhotos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <p className="text-stone-500 text-lg">
              No photos found for "{query}"
            </p>
            <p className="text-stone-400 text-sm">
              Try a different author name.
            </p>
          </div>
        )}

        {!loading && !error && filteredPhotos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredPhotos.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavourited={favourites.has(photo.id)}
                onToggle={handleToggleFavourite}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Gallery;
