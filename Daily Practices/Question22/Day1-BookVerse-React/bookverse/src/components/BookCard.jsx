import React from 'react';

// BookCard — displays a single book's title, author, and price
// Accepts: book object, viewMode ("grid" | "list")
function BookCard({ book, viewMode }) {
  const { title, author, price, genre, rating, cover } = book;

  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < Math.floor(rating) ? '#c9a84c' : '#d0c9b8' }}>★</span>
  ));

  if (viewMode === 'list') {
    return (
      <div className="book-card list-card">
        <div className="book-cover-small" style={{ background: cover }}>
          <span className="book-initials">{title.charAt(0)}</span>
        </div>
        <div className="book-info-list">
          <div className="book-genre-tag">{genre}</div>
          <h3 className="book-title">{title}</h3>
          <p className="book-author">by {author}</p>
        </div>
        <div className="book-meta-list">
          <div className="book-rating">{stars}</div>
          <div className="book-price">${price.toFixed(2)}</div>
          <button className="btn-add">Add to Cart</button>
        </div>
      </div>
    );
  }

  return (
    <div className="book-card grid-card">
      <div className="book-cover" style={{ background: cover }}>
        <span className="book-initials">{title.charAt(0)}</span>
        <div className="book-genre-tag">{genre}</div>
      </div>
      <div className="book-info">
        <h3 className="book-title">{title}</h3>
        <p className="book-author">by {author}</p>
        <div className="book-footer">
          <div className="book-rating">{stars}</div>
          <div className="book-price">${price.toFixed(2)}</div>
        </div>
        <button className="btn-add">Add to Cart</button>
      </div>
    </div>
  );
}

export default BookCard;
