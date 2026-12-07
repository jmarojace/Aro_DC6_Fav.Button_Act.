"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      onClick={() => setIsFavorited((favorited) => !favorited)}
      aria-pressed={isFavorited}
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
