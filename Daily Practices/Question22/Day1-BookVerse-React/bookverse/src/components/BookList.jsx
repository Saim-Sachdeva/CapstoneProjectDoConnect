import React, { useState } from 'react';
import BookCard from './BookCard';

// BookList — parent component managing view mode + search filter
function BookList({ books }) {
  // State: view mode toggle — "grid" or "list"
  const [viewMode, setViewMode] = useState('grid');

  // State: controlled search input
  const [searchQuery, setSearchQuery] = useState('');

  // Controlled component: filter books based on search query
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Event handler: switch view mode
  const handleViewToggle = (mode) => {
    setViewMode(mode);
  };

  // Event handler: update search query (controlled input)
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <section className="book-list-section">
      {/* Controls: Search + View Toggle */}
      <div className="controls-bar">
        <div className="search-wrapper">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by title, author, or genre…"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        <div className="view-toggle">
          {/* Button click event handler to switch layout */}
          <button
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => handleViewToggle('grid')}
            title="Grid View"
          >
            ⊞ Grid
          </button>
          <button
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => handleViewToggle('list')}
            title="List View"
          >
            ☰ List
          </button>
        </div>
      </div>

      {/* Results count */}
      <p className="results-count">
        {filteredBooks.length === 0
          ? 'No books found.'
          : `Showing ${filteredBooks.length} of ${books.length} books`}
      </p>

      {/* Book Grid or List — passes viewMode and book data as props */}
      <div className={`books-container ${viewMode === 'grid' ? 'grid-layout' : 'list-layout'}`}>
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} viewMode={viewMode} />
        ))}
      </div>
    </section>
  );
}

export default BookList;
