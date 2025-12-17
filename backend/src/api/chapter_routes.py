from fastapi import APIRouter, HTTPException
from typing import List
from backend.src.models.chapter import Chapter, ChapterCreate, ChapterUpdate
from backend.src.services.chapter_service import ChapterService

router = APIRouter()
chapter_service = ChapterService()

@router.post("/books/{book_id}/chapters", response_model=Chapter)
async def create_chapter_endpoint(book_id: str, chapter: ChapterCreate):
    return chapter_service.create_chapter(book_id, chapter)

@router.get("/books/{book_id}/chapters", response_model=List[Chapter])
async def get_chapters_by_book_id_endpoint(book_id: str):
    return chapter_service.get_chapters_by_book_id(book_id)

@router.get("/books/{book_id}/chapters/{chapter_id}", response_model=Chapter)
async def get_chapter_endpoint(book_id: str, chapter_id: str):
    chapter = chapter_service.get_chapter_by_id(chapter_id)
    if not chapter or chapter.book_id != book_id:
        raise HTTPException(status_code=404, detail="Chapter not found or does not belong to the specified book")
    return chapter

@router.put("/books/{book_id}/chapters/{chapter_id}", response_model=Chapter)
async def update_chapter_endpoint(book_id: str, chapter_id: str, chapter: ChapterUpdate):
    existing_chapter = chapter_service.get_chapter_by_id(chapter_id)
    if not existing_chapter or existing_chapter.book_id != book_id:
        raise HTTPException(status_code=404, detail="Chapter not found or does not belong to the specified book")
    updated_chapter = chapter_service.update_chapter(chapter_id, chapter)
    return updated_chapter

@router.delete("/books/{book_id}/chapters/{chapter_id}", status_code=204)
async def delete_chapter_endpoint(book_id: str, chapter_id: str):
    existing_chapter = chapter_service.get_chapter_by_id(chapter_id)
    if not existing_chapter or existing_chapter.book_id != book_id:
        raise HTTPException(status_code=404, detail="Chapter not found or does not belong to the specified book")
    if not chapter_service.delete_chapter(chapter_id):
        raise HTTPException(status_code=404, detail="Chapter not found")
