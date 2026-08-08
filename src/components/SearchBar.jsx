"use client";

import { useState } from "react";

export default function SearchBar({
  placeholder = "Search movies...",
}) {
  const [query, setQuery] = useState("");

  const handleChange = (event) => {
    setQuery(event.target.value);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        aria-label="Search movies"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
      />

      <p>
        Search:{" "}
        <span data-testid="search-value">
          {query}
        </span>
      </p>
    </div>
  );
}