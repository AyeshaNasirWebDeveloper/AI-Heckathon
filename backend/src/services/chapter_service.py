from typing import List, Optional
from backend.src.models.chapter import Chapter, ChapterCreate, ChapterUpdate

class ChapterService:
    def __init__(self):
        self.chapters: List[Chapter] = []
        self.next_id = 1

    def create_chapter(self, book_id: str, chapter_data: ChapterCreate) -> Chapter:
        chapter = Chapter(id=str(self.next_id), book_id=book_id, **chapter_data.dict())
        self.chapters.append(chapter)
        self.next_id += 1
        return chapter

    def get_chapters_by_book_id(self, book_id: str) -> List[Chapter]:
        return [chapter for chapter in self.chapters if chapter.book_id == book_id]

    def get_chapter_by_id(self, chapter_id: str) -> Optional[Chapter]:
        for chapter in self.chapters:
            if chapter.id == chapter_id:
                return chapter
        return None

    def update_chapter(self, chapter_id: str, chapter_data: ChapterUpdate) -> Optional[Chapter]:
        for i, chapter in enumerate(self.chapters):
            if chapter.id == chapter_id:
                updated_data = chapter_data.dict(exclude_unset=True)
                updated_chapter = chapter.copy(update=updated_data)
                self.chapters[i] = updated_chapter
                return updated_chapter
        return None

    def delete_chapter(self, chapter_id: str) -> bool:
        initial_len = len(self.chapters)
        self.chapters = [chapter for chapter in self.chapters if chapter.id != chapter_id]
        return len(self.chapters) < initial_len
