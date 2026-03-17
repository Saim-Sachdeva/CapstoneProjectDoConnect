import React from 'react';
import BookList from './components/BookList';
import './App.css';

// ── Featured Books Data ────────────────────────────────────────────────────
const FEATURED_BOOKS = [
  {
    id: 1,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    price: 14.99,
    genre: 'Fiction',
    rating: 4,
    cover: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  },
  {
    id: 2,
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 16.99,
    genre: 'Self-Help',
    rating: 5,
    cover: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
  },
  {
    id: 3,
    title: 'Dune',
    author: 'Frank Herbert',
    price: 12.49,
    genre: 'Sci-Fi',
    rating: 5,
    cover: 'linear-gradient(135deg, #c79035 0%, #8b5e1a 50%, #3d2b07 100%)',
  },
  {
    id: 4,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 11.99,
    genre: 'Philosophy',
    rating: 4,
    cover: 'linear-gradient(135deg, #834d9b 0%, #d04ed6 100%)',
  },
  {
    id: 5,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    price: 17.49,
    genre: 'History',
    rating: 4,
    cover: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
  },
  {
    id: 6,
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    price: 15.99,
    genre: 'Sci-Fi',
    rating: 5,
    cover: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
  },
  {
    id: 7,
    title: 'Educated',
    author: 'Tara Westover',
    price: 13.49,
    genre: 'Memoir',
    rating: 4,
    cover: 'linear-gradient(135deg, #b06ab3 0%, #4568dc 100%)',
  },
  {
    id: 8,
    title: 'The Body',
    author: 'Bill Bryson',
    price: 14.29,
    genre: 'Science',
    rating: 4,
    cover: 'linear-gradient(135deg, #d53369 0%, #cbad6d 100%)',
  },
];

// ── App — Root Component ───────────────────────────────────────────────────
function App() {
  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="site-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">📖</span>
            <span className="logo-text">Book<em>Verse</em></span>
          </div>
          <nav className="nav-links">
            <a href="#featured">Featured</a>
            <a href="#genres">Genres</a>
            <a href="#deals">Deals</a>
            <button className="nav-cart">🛒 Cart</button>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">Welcome to BookVerse</p>
          <h1 className="hero-headline">
            Your next great<br /><em>read awaits.</em>
          </h1>
          <p className="hero-sub">
            Discover handpicked books across every genre — from bestsellers to hidden gems.
          </p>
        </div>
        <div className="hero-decoration">
          <div className="deco-ring ring1" />
          <div className="deco-ring ring2" />
        </div>
      </section>

      {/* ── Featured Books ── */}
      <main className="main-content" id="featured">
        <div className="section-header">
          <h2 className="section-title">Featured Books</h2>
          <p className="section-sub">Curated picks for every kind of reader</p>
        </div>
        {/* BookList receives books array as props */}
        <BookList books={FEATURED_BOOKS} />
      </main>

      {/* ── Footer ── */}
      <footer className="site-footer">
        <p>© 2025 BookVerse — Built with React ⚛️</p>
      </footer>
    </div>
  );
}

export default App;
