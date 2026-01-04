import { Book } from './book';
import type { BookId } from './types';

export class Library {
  private books: Map<BookId, Book> = new Map();

  add(book: Book): void {
    if (this.books.has(book.id)) {
      throw new Error("Item already exists");
    }
    this.books.set(book.id, book);
  }

  remove(id: BookId): void {
    const book = this.books.get(id);
    if (!book) {
      throw new Error("Book not found");
    }
    if (book.getStatus() === "borrowed") {
      throw new Error("Cannot remove borrowed item");
    }
    this.books.delete(id);
  }

  listAll(): Book[] {
    return Array.from(this.books.values());
  }

  listAvailable(): Book[] {
    return Array.from(this.books.values()).filter(
      (book) => book.getStatus() === "available"
    );
  }

  borrow(bookId: BookId, personName: string): void {
    const book = this.books.get(bookId);
    if (!book) {
      throw new Error("Book not found");
    }
    book.markBorrowed(personName);
  }

  return(bookId: BookId): void {
    const book = this.books.get(bookId);
    if (!book) {
      throw new Error("Book not found");
    }
    book.markReturned();
  }
}