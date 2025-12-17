from fastapi import APIRouter, HTTPException
from typing import List
from backend.src.models.book import Book, BookCreate, BookUpdate
from backend.src.services.book_service import BookService

router = APIRouter()
book_service = BookService()

@router.post("/books", response_model=Book)
async def create_book_endpoint(book: BookCreate):
    return book_service.create_book(book)

@router.get("/books", response_model=List[Book])
async def get_all_books_endpoint():
    return book_service.get_all_books()

@router.get("/books/{book_id}", response_model=Book)
async def get_book_endpoint(book_id: str):
    book = book_service.get_book_by_id(book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Book not found")
    return book

@router.put("/books/{book_id}", response_model=Book)
async def update_book_endpoint(book_id: str, book: BookUpdate):
    updated_book = book_service.update_book(book_id, book)
    if not updated_book:
        raise HTTPException(status_code=404, detail="Book not found")
    return updated_book

@router.delete("/books/{book_id}", status_code=204)
async def delete_book_endpoint(book_id: str):
    if not book_service.delete_book(book_id):
        raise HTTPException(status_code=404, detail="Book not found")
