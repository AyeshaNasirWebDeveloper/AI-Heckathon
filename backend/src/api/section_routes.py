from fastapi import APIRouter, HTTPException
from typing import List
from backend.src.models.section import Section, SectionCreate, SectionUpdate
from backend.src.services.section_service import SectionService
from backend.src.services.chapter_service import ChapterService

router = APIRouter()
section_service = SectionService()
chapter_service = ChapterService()

@router.post("/chapters/{chapter_id}/sections", response_model=Section)
async def create_section_endpoint(chapter_id: str, section: SectionCreate):
    chapter = chapter_service.get_chapter_by_id(chapter_id)
    if not chapter:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return section_service.create_section(chapter_id, section)

@router.get("/chapters/{chapter_id}/sections", response_model=List[Section])
async def get_sections_by_chapter_id_endpoint(chapter_id: str):
    chapter = chapter_service.get_chapter_by_id(chapter_id)
    if not chapter:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return section_service.get_sections_by_chapter_id(chapter_id)

@router.get("/chapters/{chapter_id}/sections/{section_id}", response_model=Section)
async def get_section_endpoint(chapter_id: str, section_id: str):
    section = section_service.get_section_by_id(section_id)
    if not section or section.chapter_id != chapter_id:
        raise HTTPException(status_code=404, detail="Section not found or does not belong to the specified chapter")
    return section

@router.put("/chapters/{chapter_id}/sections/{section_id}", response_model=Section)
async def update_section_endpoint(chapter_id: str, section_id: str, section: SectionUpdate):
    existing_section = section_service.get_section_by_id(section_id)
    if not existing_section or existing_section.chapter_id != chapter_id:
        raise HTTPException(status_code=404, detail="Section not found or does not belong to the specified chapter")
    updated_section = section_service.update_section(section_id, section)
    return updated_section

@router.delete("/chapters/{chapter_id}/sections/{section_id}", status_code=204)
async def delete_section_endpoint(chapter_id: str, section_id: str):
    existing_section = section_service.get_section_by_id(section_id)
    if not existing_section or existing_section.chapter_id != chapter_id:
        raise HTTPException(status_code=404, detail="Section not found or does not belong to the specified chapter")
    if not section_service.delete_section(section_id):
        raise HTTPException(status_code=404, detail="Section not found")
