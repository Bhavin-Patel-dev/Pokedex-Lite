"use client";

import Image from "next/image";
import TypeBadge from "./TypeBadge";
import { HeartIcon } from "@heroicons/react/24/solid";
import { HeartIcon as HeartOutlineIcon } from "@heroicons/react/24/outline";

export default function PokemonCard({ pokemon, isFavorite, toggleFavorite }) {
  const pokemonId = String(pokemon.id).padStart(2, "0");
  const favorited = isFavorite(pokemon.id);

  return (
    <div className="relative w-full max-w-xs h-92 bg-white rounded-md shadow-lg overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:shadow-2xl">
      {/* Pokemon Id */}
      <div className="absolute left-5 top-5 text-gray-500 z-10">
        <span className="text-lg font-inter font-bold">{pokemonId}</span>
      </div>

      {/* ✅ Favorite Button (FIXED z-index) */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          console.log("clicked", pokemon.id);
          toggleFavorite(pokemon.id);
        }}
        className={`
          absolute top-4 right-4 z-10
          w-8 h-8 rounded-full
          flex items-center justify-center
          shadow-sm transition-all duration-200
          hover:scale-110
          ${
            favorited
              ? "bg-red-500"
              : "bg-white/80 backdrop-blur-sm hover:bg-red-50"
          }
        `}
      >
        {favorited ? (
          <HeartIcon className="w-4 h-4 text-white" />
        ) : (
          <HeartOutlineIcon className="w-4 h-4 text-red-400" />
        )}
      </button>

      {/* ✅ Card Content (lower z-index) */}
      <div className="relative z-0 flex h-full flex-col items-center justify-center px-6 py-8 text-center">
        <div className="relative w-36 h-36">
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            fill
            className="object-contain"
          />
        </div>

        <h2 className="mt-6 font-inter text-xl font-bold text-gray-900 capitalize">
          {pokemon.name}
        </h2>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </div>
    </div>
  );
}
