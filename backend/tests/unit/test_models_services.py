import pytest
from backend.src.models.book import Book, BookCreate, BookUpdate
from backend.src.models.chapter import Chapter, ChapterCreate, ChapterUpdate
from backend.src.models.section import Section, SectionCreate, SectionUpdate
from backend.src.models.code_example import CodeExample, CodeExampleCreate, CodeExampleUpdate

def test_book_model():
    book_create = BookCreate(title="Test Book", authors=["Author One"])
    book = Book(id="1", **book_create.dict())
    assert book.id == "1"
    assert book.title == "Test Book"

def test_chapter_model():
    chapter_create = ChapterCreate(title="Test Chapter", order=1)
    chapter = Chapter(id="1", book_id="book1", **chapter_create.dict())
    assert chapter.order == 1
    assert chapter.book_id == "book1"

def test_section_model():
    section_create = SectionCreate(title="Test Section", order=1, content="Some content")
    section = Section(id="1", chapter_id="chap1", **section_create.dict())
    assert section.content == "Some content"

def test_code_example_model():
    code_example_create = CodeExampleCreate(language="python", code="print('hello')")
    code_example = CodeExample(id="1", section_id="sec1", **code_example_create.dict())
    assert code_example.language == "python"


# Unit tests for services (basic, more comprehensive would use mocking)
from backend.src.services.book_service import BookService
from backend.src.services.chapter_service import ChapterService
from backend.src.services.section_service import SectionService
from backend.src.services.code_example_service import CodeExampleService

@pytest.fixture
def book_service():
    return BookService()

@pytest.fixture
def chapter_service():
    return ChapterService()

@pytest.fixture
def section_service():
    return SectionService()

@pytest.fixture
def code_example_service():
    return CodeExampleService()

def test_book_service_create_get(book_service: BookService):
    book_create = BookCreate(title="New Book", authors=["Me"])
    book = book_service.create_book(book_create)
    assert book.title == "New Book"
    fetched_book = book_service.get_book_by_id(book.id)
    assert fetched_book == book

def test_chapter_service_create_get(chapter_service: ChapterService):
    chapter_create = ChapterCreate(title="New Chapter", order=1)
    chapter = chapter_service.create_chapter("book1", chapter_create)
    assert chapter.title == "New Chapter"
    fetched_chapters = chapter_service.get_chapters_by_book_id("book1")
    assert len(fetched_chapters) == 1

# Add more tests for update, delete, edge cases for all services
