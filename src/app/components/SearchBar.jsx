"use client";

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/solid";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <span
        className="
        absolute left-3 top-1/2 -translate-y-1/2
        text-white text-base
      "
      >
        <MagnifyingGlassIcon width={20} height={20} />
      </span>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search Pokémon..."
        className="
          w-full pl-9 pr-8 py-2
          font-inter text-md text-white
          bg-red-400 font-semibold
          border-2 border-transparent
          rounded-xl shadow-sm
          outline-none cursor-pointer
        "
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="
            absolute right-3 top-1/2 -translate-y-1/2
            text-gray-100 hover:text-gray-200
            text-xs font-inter cursor-pointer
          "
        >
          <XMarkIcon width={20} height={20} />
        </button>
      )}
    </div>
  );
}
