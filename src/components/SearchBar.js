import React, { useState, useEffect } from "react";
import "../App.css";

const SearchBar = ({ onSearch, resetTrigger }) => {
  const [query, setQuery] = useState("");

  // Clear input when resetTrigger toggles (only after Try Again)
  useEffect(() => {
    setQuery("");
  }, [resetTrigger]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder="Search books by title..."
        className="search-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="search-button">Search</button>
    </form>
  );
};

export default SearchBar;
