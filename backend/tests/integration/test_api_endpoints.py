import pytest
from fastapi.testclient import TestClient
from backend.src.main import app

client = TestClient(app)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "AI Robotics Book Backend is running!"}

def test_create_and_get_book():
    # Create a book
    book_data = {"title": "Integration Test Book", "authors": ["Test Author"]}
    response = client.post("/books", json=book_data)
    assert response.status_code == 200
    book = response.json()
    assert book["title"] == "Integration Test Book"
    assert "id" in book

    # Get the book by ID
    response = client.get(f"/books/{book["id"]}")
    assert response.status_code == 200
    assert response.json()["title"] == "Integration Test Book"

def test_create_and_get_chapter():
    # Create a book first
    book_data = {"title": "Book for Chapter", "authors": ["Chapter Author"]}
    book_response = client.post("/books", json=book_data)
    book_id = book_response.json()["id"]

    # Create a chapter
    chapter_data = {"title": "Test Chapter", "order": 1}
    chapter_response = client.post(f"/books/{book_id}/chapters", json=chapter_data)
    assert chapter_response.status_code == 200
    chapter = chapter_response.json()
    assert chapter["title"] == "Test Chapter"
    assert "id" in chapter

    # Get chapters by book ID
    chapters_response = client.get(f"/books/{book_id}/chapters")
    assert chapters_response.status_code == 200
    assert len(chapters_response.json()) == 1
    assert chapters_response.json()[0]["title"] == "Test Chapter"


# Add more integration tests for update, delete, sections, code examples, export
