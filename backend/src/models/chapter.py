from pydantic import BaseModel, Field
from typing import Optional

class Chapter(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    book_id: str
    title: str
    order: int

class ChapterCreate(BaseModel):
    title: str
    order: int

class ChapterUpdate(BaseModel):
    title: Optional[str] = None
    order: Optional[int] = None
