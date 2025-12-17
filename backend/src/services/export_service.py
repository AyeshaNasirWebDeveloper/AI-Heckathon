from typing import Literal
from backend.src.services.book_service import BookService
from backend.src.services.chapter_service import ChapterService
from backend.src.services.section_service import SectionService
from backend.src.services.code_example_service import CodeExampleService

class ExportService:
    def __init__(self):
        self.book_service = BookService()
        self.chapter_service = ChapterService()
        self.section_service = SectionService()
        self.code_example_service = CodeExampleService()

    async def export_book(self, book_id: str, format: Literal["pdf", "html", "epub"]) -> str:
        book = self.book_service.get_book_by_id(book_id)
        if not book:
            raise ValueError("Book not found")

        content_markdown = f"# {book.title}\n\n"
        content_markdown += f"Authors: {', '.join(book.authors)}\n\n"

        chapters = self.chapter_service.get_chapters_by_book_id(book_id)
        for chapter in sorted(chapters, key=lambda c: c.order):
            content_markdown += f"\n## {chapter.order}. {chapter.title}\n\n"
            sections = self.section_service.get_sections_by_chapter_id(chapter.id)
            for section in sorted(sections, key=lambda s: s.order):
                content_markdown += f"\n### {section.order}. {section.title}\n\n"
                content_markdown += f"{section.content}\n\n"

                code_examples = self.code_example_service.get_code_examples_by_section_id(section.id)
                for example in code_examples:
                    content_markdown += f"``` {example.language}\n{example.code}\n```\n\n"
                    if example.description:
                        content_markdown += f"*{example.description}*\n\n"

        # In a real application, this would involve a library like WeasyPrint (for PDF)
        # or more sophisticated templating for HTML/EPUB. For this exercise, we'll just
        # return the markdown content as a string, simulating the export.
        if format == "html":
            return f"<html><body><pre>{content_markdown}</pre></body></html>"
        elif format == "pdf":
            return f"Simulated PDF content for: {book.title}\n\n{content_markdown}"
        elif format == "epub":
            return f"Simulated EPUB content for: {book.title}\n\n{content_markdown}"
        else:
            raise ValueError("Unsupported export format")
