from pydantic import BaseModel, Field
from typing import List, Optional

class Book(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    title: str
    authors: List[str] = []
    metadata: dict = {}

class BookCreate(BaseModel):
    title: str
    authors: List[str] = []
    metadata: dict = {}

class BookUpdate(BaseModel):
    title: Optional[str] = None
    authors: Optional[List[str]] = None
    metadata: Optional[dict] = None
