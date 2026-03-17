
// Create a Java class named Book to represent a book. The class should have the following features:
package org.example.Day1;

public class LibraryBook {

    String bookTitle;
    String bookAuthor;
    int publishYear;

    LibraryBook() {
        bookTitle = "Not specified";
        bookAuthor = "Unknown";
        publishYear = 0;
    }

    LibraryBook(String bookTitle, String bookAuthor, int publishYear) {
        this.bookTitle = bookTitle;
        this.bookAuthor = bookAuthor;
        this.publishYear = publishYear;
    }

    public void showDetails() {
        System.out.println("Title: " + bookTitle);
        System.out.println("Author: " + bookAuthor);
        System.out.println("Year: " + publishYear);
        System.out.println();
    }

    public static void main(String[] args) {

        System.out.println("Book 1:");
        LibraryBook b1 = new LibraryBook();
        b1.showDetails();

        System.out.println("Book 2:");
        LibraryBook b2 = new LibraryBook("Java Programming", "Sakshi", 2024);
        b2.showDetails();
    }
}