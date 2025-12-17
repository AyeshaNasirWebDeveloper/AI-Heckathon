from typing import List, Optional
from backend.src.models.book import Book, BookCreate, BookUpdate

class BookService:
    def __init__(self):
        self.books: List[Book] = []
        self.next_id = 1

    def create_book(self, book_data: BookCreate) -> Book:
        book = Book(id=str(self.next_id), **book_data.dict())
        self.books.append(book)
        self.next_id += 1
        return book

    def get_all_books(self) -> List[Book]:
        return self.books

    def get_book_by_id(self, book_id: str) -> Optional[Book]:
        for book in self.books:
            if book.id == book_id:
                return book
        return None

    def update_book(self, book_id: str, book_data: BookUpdate) -> Optional[Book]:
        for i, book in enumerate(self.books):
            if book.id == book_id:
                updated_data = book_data.dict(exclude_unset=True)
                updated_book = book.copy(update=updated_data)
                self.books[i] = updated_book
                return updated_book
        return None

    def delete_book(self, book_id: str) -> bool:
        initial_len = len(self.books)
        self.books = [book for book in self.books if book.id != book_id]
        return len(self.books) < initial_len
