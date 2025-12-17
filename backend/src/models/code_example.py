from pydantic import BaseModel, Field
from typing import Optional

class CodeExample(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    section_id: str
    language: str
    code: str
    description: Optional[str] = None

class CodeExampleCreate(BaseModel):
    language: str
    code: str
    description: Optional[str] = None

class CodeExampleUpdate(BaseModel):
    language: Optional[str] = None
    code: Optional[str] = None
    description: Optional[str] = None
