from pydantic import BaseModel, Field
from typing import Optional

class Section(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    chapter_id: str
    title: str
    order: int
    content: str

class SectionCreate(BaseModel):
    title: str
    order: int
    content: str

class SectionUpdate(BaseModel):
    title: Optional[str] = None
    order: Optional[int] = None
    content: Optional[str] = None
