import React, { Component } from "react";
import PropTypes from "prop-types";

class BookCard extends Component {
  componentDidMount() {
    console.log(`Book Loaded: ${this.props.book.title}`);
  }

  render() {
    const { book, onClick } = this.props;

    return (
      <div className="card mb-3 shadow-sm" onClick={onClick}>
        <div className="card-body">
          <h5 className="card-title">{book.title}</h5>
          <p className="card-text">Author: {book.author}</p>
        </div>
      </div>
    );
  }
}

BookCard.propTypes = {
  book: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    topBooks: PropTypes.array.isRequired
  }).isRequired,
  onClick: PropTypes.func.isRequired
};

export default BookCard;