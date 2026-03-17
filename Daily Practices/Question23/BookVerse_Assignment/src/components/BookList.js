import React, { Component } from "react";
import BookCard from "./BookCard";

class BookList extends Component {
  state = {
    books: [
      {
        id: 1,
        title: "Harry Potter",
        author: "J.K. Rowling",
        bio: "British author, best known for the Harry Potter series.",
        topBooks: ["Philosopher's Stone", "Chamber of Secrets", "Goblet of Fire"]
      },
      {
        id: 2,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        bio: "English writer, poet, and philologist.",
        topBooks: ["The Hobbit", "The Lord of the Rings", "Silmarillion"]
      }
    ]
  };

  render() {
    return (
      <div className="row">
        {this.state.books.map((book) => (
          <div className="col-md-4" key={book.id}>
            <BookCard
              book={book}
              onClick={() => this.props.onAuthorSelect(book)}
            />
          </div>
        ))}
      </div>
    );
  }
}

export default BookList;