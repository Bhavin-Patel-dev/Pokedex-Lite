"use client";

import { useState } from "react";
import SearchBar from "./SearchBar";
import PokemonGrid from "./PokemonGrid";
import TypeFilter from "./TypeFilter";
import Pagination from "./Pagination";
import { useFavorites } from "../lib/useFavorites";
import { HeartIcon } from "@heroicons/react/24/solid";
import { HeartIcon as HeartOutlineIcon } from "@heroicons/react/24/outline";

export default function PokemonClientView({
  pokemon = [],
  total,
  currentPage,
  totalPages,
  limit,
}) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [showFavorites, setShowFavorites] = useState(false);

  // ✅ Call useFavorites ONCE here only
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const filtered = pokemon.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesType =
      selectedType === "all" || p.types.includes(selectedType);
    const matchesFavorite = !showFavorites || isFavorite(p.id);
    return matchesSearch && matchesType && matchesFavorite;
  });

  const rangeStart = (currentPage - 1) * limit + 1;
  const rangeEnd = Math.min(currentPage * limit, total);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-red-600 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <p className="font-semibold text-white text-lg font-press-start">
              Pokedex Lite
            </p>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <SearchBar value={search} onChange={setSearch} />
          </div>

          {/* Favorites toggle */}
          <button
            onClick={() => setShowFavorites((prev) => !prev)}
            className={`
              shrink-0 flex items-center gap-1.5
              px-3 py-2 rounded-xl
              font-inter text-xs font-semibold
              transition-all duration-200
              ${
                showFavorites
                  ? "bg-white text-red-500 shadow-md"
                  : "bg-red-700 text-white hover:bg-red-800"
              }
            `}
          >
            {showFavorites ? (
              <HeartIcon className="w-4 h-4 text-red-500" />
            ) : (
              <HeartOutlineIcon className="w-4 h-4 text-white" />
            )}
            <span className="hidden sm:block">Favorites</span>
            {favorites.length > 0 && (
              <span
                className={`
                w-5 h-5 rounded-full text-xs
                flex items-center justify-center font-bold
                ${
                  showFavorites
                    ? "bg-red-500 text-white"
                    : "bg-yellow-400 text-black"
                }
              `}
              >
                {favorites.length}
              </span>
            )}
          </button>

          {/* Counter */}
          <div className="shrink-0 hidden sm:block font-inter text-md text-red-200">
            <span className="text-white font-bold">
              {rangeStart}–{rangeEnd}
            </span>{" "}
            of <span className="text-white font-bold">{total}</span>
          </div>
        </div>
      </header>

      {/* Type Filter */}
      <div className="bg-white/70 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <TypeFilter selected={selectedType} onSelect={setSelectedType} />
        </div>
      </div>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto w-full px-4 py-8 flex-1">
        {/* Favorites empty state */}
        {showFavorites && favorites.length === 0 && (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🤍</p>
            <p className="font-inter text-gray-500 text-sm">
              No favorites yet!
            </p>
            <p className="font-inter text-gray-400 text-xs mt-2">
              Click the ❤️ on any Pokémon card to favorite it.
            </p>
            <button
              onClick={() => setShowFavorites(false)}
              className="mt-4 font-inter text-sm text-red-500 hover:underline"
            >
              Browse Pokémon
            </button>
          </div>
        )}

        {/* No results */}
        {!showFavorites && filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-4xl mb-4 text-red-500 font-semibold">Opps! 😔</p>
            <p className="font-inter text-red-500 text-lg font-semibold">
              No Pokémon found
              {search && (
                <span>
                  {" "}
                  for{" "}
                  <span className="text-red-500 text-lg font-semibold">
                    {search}
                  </span>
                </span>
              )}
              {selectedType !== "all" && (
                <span>
                  {" "}
                  in{" "}
                  <span className="text-red-500 text-lg font-semibold">
                    {selectedType}
                  </span>{" "}
                  type
                </span>
              )}
            </p>
            <div className="flex gap-3 justify-center mt-4">
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="font-inter text-md font-semibold cursor-pointer text-white bg-red-500 px-3 py-3 rounded-md"
                >
                  Clear search
                </button>
              )}
              {selectedType !== "all" && (
                <button
                  onClick={() => setSelectedType("all")}
                  className="font-inter text-md font-semibold cursor-pointer text-white bg-red-500 px-3 py-3 rounded-md"
                >
                  Clear filter
                </button>
              )}
            </div>
          </div>
        )}

        {/* Grid — pass toggleFavorite and isFavorite as props */}
        {filtered.length > 0 && (
          <PokemonGrid
            pokemon={filtered}
            isFavorite={isFavorite}
            toggleFavorite={toggleFavorite}
          />
        )}

        {/* Pagination */}
        {!showFavorites && (
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        )}
      </section>
    </div>
  );
}
