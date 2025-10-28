import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import "./App.css";

const App = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(false); // used to clear input

  const fetchBooks = async (query) => {
    if (!query) return;
    setLoading(true);
    setError("");
    setHasSearched(true);

    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("Your searching book is not found.");
        setBooks([]);
        // ❌ Do NOT clear input here
      } else {
        setBooks(data.docs.slice(0, 20));
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleTryAgain = () => {
    setError("");
    setBooks([]);
    setHasSearched(false);
    setResetTrigger((prev) => !prev); // ✅ clear input only when Try Again clicked
  };

  return (
    <div className="app-container">
      <h1 className="app-title">📚 Book Finder</h1>

      <SearchBar onSearch={fetchBooks} resetTrigger={resetTrigger} />

      {loading && <p className="message">Loading...</p>}

      {error && (
        <div className="error-section">
          <p className="message error">{error}</p>
          <button className="try-again-btn" onClick={handleTryAgain}>
            Try Again
          </button>
        </div>
      )}

      {hasSearched && !loading && !error && books.length > 0 && (
        <div className="book-grid">
          {books.map((book, index) => (
            <BookCard key={index} book={book} />
          ))}
        </div>
      )}

      {!hasSearched && !loading && !error && (
        <p className="message">Search for a book title to begin...</p>
      )}
    </div>
  );
};

export default App;
