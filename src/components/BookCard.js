import React from "react";
import "../App.css";

const BookCard = ({ book }) => {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <div className="book-card">
      <img src={coverUrl} alt={book.title} className="book-cover" />
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="book-year">
        Year: {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
};

export default BookCard;
