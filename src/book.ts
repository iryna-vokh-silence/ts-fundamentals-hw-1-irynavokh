import type { BookId, Genre, LoanStatus } from './types';

interface BookParams {
  id: BookId;
  title: string;
  author: string;
  year: number;
  genre: Genre;
}

export class Book {
  id: BookId;
  title: string;
  author: string;
  year: number;
  genre: Genre;

  private _status: LoanStatus = "available";
  private _borrowedBy: string | null = null;

  constructor(params: BookParams) {
    this.id = params.id;
    this.title = params.title;
    this.author = params.author;
    this.year = params.year;
    this.genre = params.genre;
  }

  getStatus(): LoanStatus {
    return this._status;
  }

  markBorrowed(personName: string): void {
    if (this._status === "borrowed") {
      throw new Error(`Already borrowed by ${this._borrowedBy}`);
    }
    this._status = "borrowed";
    this._borrowedBy = personName;
  }

  markReturned(): void {
    if (this._status === "available") {
      throw new Error("Already available");
    }
    this._status = "available";
    this._borrowedBy = null;
  }

  getInfo(): string {
    const baseInfo = `${this.title} — ${this.author} (${this.year}), ${this.genre}`;
    
    if (this._status === "available") {
      return `${baseInfo} [Available]`;
    } else {
      return `${baseInfo} [Borrowed by ${this._borrowedBy}]`;
    }
  }
}