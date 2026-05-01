"use client";

import typeColors from "../lib/typeColors";

const ALL_TYPES = [
  "all",
  "fire",
  "water",
  "grass",
  "poison",
  "electric",
  "psychic",
  "ice",
  "dragon",
  "dark",
  "fairy",
  "fighting",
  "flying",
  "rock",
  "ground",
  "ghost",
  "bug",
  "steel",
  "normal",
];

export default function TypeFilter({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {ALL_TYPES.map((type) => {
        const isSelected = selected === type;
        const colors = typeColors[type];

        // "All" button styling
        if (type === "all") {
          return (
            <button
              key="all"
              onClick={() => onSelect("all")}
              className={`
                px-3 py-1.5 rounded-full text-xs font-inter font-semibold
                transition-all duration-200 capitalize
                ${
                  isSelected
                    ? "bg-gray-800 text-white scale-105 shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400"
                }
              `}
            >
              All
            </button>
          );
        }

        // Type buttons
        return (
          <button
            key={type}
            onClick={() => onSelect(type)}
            className={`
              px-3 py-1.5 rounded-full text-xs font-inter font-semibold
              transition-all duration-200 capitalize cursor-pointer
              ${
                isSelected
                  ? `${colors.bg} ${colors.text} scale-105 shadow-md`
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400"
              }
            `}
          >
            {type}
          </button>
        );
      })}
    </div>
  );
}
