"use client";

import { useState, useEffect } from "react";

// Read from localStorage directly as initial state
function getInitialFavorites() {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem("pokedex-favorites");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function useFavorites() {
  // ✅ Load directly as initial value — no useEffect needed
  const [favorites, setFavorites] = useState(getInitialFavorites);

  // Save to localStorage whenever favorites change
  useEffect(() => {
    try {
      localStorage.setItem("pokedex-favorites", JSON.stringify(favorites));
    } catch (error) {
      console.error("Failed to save favorites:", error);
    }
  }, [favorites]);

  const isFavorite = (id) => favorites.includes(id);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((fav) => fav !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  return { favorites, isFavorite, toggleFavorite };
}
