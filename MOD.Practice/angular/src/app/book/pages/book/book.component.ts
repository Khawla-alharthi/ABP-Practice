import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../../proxy/books/book.service';
import { BookDto, CreateUpdateBookDto } from '../../../proxy/books/models';
import { BookType, bookTypeOptions } from '../../../proxy/books/book-type.enum';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class BookComponent implements OnInit {

  // Array to store the list of books fetched from the server.
  books: BookDto[] = [];
  // Holds the enum options for book types to use in dropdowns.
  bookTypes = bookTypeOptions;
  
  // Modal control
  isModalOpen = false;
  // selectedBook can either be a BookDto object or nothing (null)
  selectedBook: BookDto | null = null;
  
  // Form model
  bookForm: CreateUpdateBookDto = {
    name: '',
    type: BookType.Undefined,
    publishDate: '',
    price: 0
  };

  // Injects BookService for API calls
  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    // fetch a list of books
    this.bookService.getList({
      skipCount: 0,
      maxResultCount: 100,
      sorting: 'name asc'
    }).subscribe(res => {  // subscribe listens to the API response asynchronously
      // Stores the result in books array and logs it
      this.books = res.items;
      console.log('Books loaded:', res);
    });
  }

  openCreateModal(): void {
    // Sets selectedBook to null and resets the form
    this.selectedBook = null;
    this.bookForm = {
      name: '',
      type: BookType.Undefined,
      publishDate: new Date().toISOString().split('T')[0],
      price: 0
    };
    // to show the modal
    this.isModalOpen = true;
  }

  // Prepares the modal for editing an existing book
  openEditModal(book: BookDto): void {
    // Copies the book data to bookForm
    this.selectedBook = book;
    this.bookForm = {
      name: book.name || '',
      type: book.type || BookType.Undefined,
      // Converts publishDate to YYYY-MM-DD format for input type="date"
      publishDate: book.publishDate ? book.publishDate.split('T')[0] : '',
      price: book.price || 0
    };
    this.isModalOpen = true;
  }

  // Simply hides the modal and resets selectedBook
  closeModal(): void {
    this.isModalOpen = false;
    this.selectedBook = null;
  }

  // Checks if selectedBook exists.
  // Yes → Update using bookService.update().
  // No → Create using bookService.create().
  save(): void {
    if (this.selectedBook) {
      // Update existing book
      this.bookService.update(this.selectedBook.id!, this.bookForm).subscribe({ // On success, reloads the book list and closes the modal.
        next: () => {
          console.log('Book updated successfully');
          this.loadBooks();
          this.closeModal();
        },
        error: (err) => { // On error, logs it and shows an alert.
          console.error('Error updating book:', err);
          alert('Failed to update book. Please try again.');
        }
      });
    } else {
      // Create new book
      this.bookService.create(this.bookForm).subscribe({
        next: () => {
          console.log('Book created successfully');
          this.loadBooks();
          this.closeModal();
        },
        error: (err) => {
          console.error('Error creating book:', err);
          alert('Failed to create book. Please try again.');
        }
      });
    }
  }

  deleteBook(book: BookDto): void {
    // Prompts the user for confirmation before deleting.
    if (confirm(`Are you sure you want to delete "${book.name}"?`)) {
      // Calls bookService.delete() and reloads the list after deletion.
      this.bookService.delete(book.id!).subscribe({
        next: () => {
          console.log('Book deleted successfully');
          this.loadBooks();
        },
        error: (err) => {
          console.error('Error deleting book:', err);
          alert('Failed to delete book. Please try again.');
        }
      });
    }
  }

  // Converts BookType enum value to a readable string for display in the table.
  getBookTypeName(type: BookType | undefined): string {
    // Returns 'Unknown' if the type is missing.
    if (type === undefined) return 'Unknown';
    const option = this.bookTypes.find(t => t.value === type);
    return option ? option.key : 'Unknown';
  }
}