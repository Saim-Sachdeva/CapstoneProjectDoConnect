import React, { Component } from "react";

class AuthorInfo extends Component {
  componentDidMount() {
    console.log("Author info displayed");
  }

  render() {
    const { author } = this.props;

    return (
      <div className="card mt-4 p-3 bg-light">
        <h4>About {author.author}</h4>
        <p>{author.bio}</p>

        <h5>Top 3 Books:</h5>
        <ul>
          {author.topBooks.map((book, index) => (
            <li key={index}>{book}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default AuthorInfo;