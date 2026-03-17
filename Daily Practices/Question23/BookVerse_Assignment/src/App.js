import React, { Component, createRef } from "react";
import BookList from "./components/BookList";
import AuthorInfo from "./components/AuthorInfo";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { selectedAuthor: null };
    this.searchInputRef = createRef();
  }

  componentDidMount() {
    console.log("App mounted - Data Loaded");
  }

  focusSearch = () => {
    this.searchInputRef.current.focus();
  };

  handleAuthorSelect = (author) => {
    this.setState({ selectedAuthor: author });
  };

  render() {
    return (
      <div className="container mt-4">
        <h1 className="text-center mb-4">📚 BookVerse</h1>

        <div className="d-flex mb-3">
          <input
            type="text"
            ref={this.searchInputRef}
            className="form-control me-2"
            placeholder="Search books..."
          />
          <button className="btn btn-primary" onClick={this.focusSearch}>
            Focus Search
          </button>
        </div>

        <BookList onAuthorSelect={this.handleAuthorSelect} />

        {this.state.selectedAuthor && (
          <AuthorInfo author={this.state.selectedAuthor} />
        )}
      </div>
    );
  }
}

export default App;