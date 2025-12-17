from fastapi import APIRouter, HTTPException
from typing import List
from backend.src.models.code_example import CodeExample, CodeExampleCreate, CodeExampleUpdate
from backend.src.services.code_example_service import CodeExampleService
from backend.src.services.section_service import SectionService

router = APIRouter()
code_example_service = CodeExampleService()
section_service = SectionService()

@router.post("/sections/{section_id}/code-examples", response_model=CodeExample)
async def create_code_example_endpoint(section_id: str, code_example: CodeExampleCreate):
    section = section_service.get_section_by_id(section_id)
    if not section:
        raise HTTPException(status_code=404, detail="Section not found")
    return code_example_service.create_code_example(section_id, code_example)

@router.get("/sections/{section_id}/code-examples", response_model=List[CodeExample])
async def get_code_examples_by_section_id_endpoint(section_id: str):
    section = section_service.get_section_by_id(section_id)
    if not section:
        raise HTTPException(status_code=404, detail="Section not found")
    return code_example_service.get_code_examples_by_section_id(section_id)

@router.get("/sections/{section_id}/code-examples/{example_id}", response_model=CodeExample)
async def get_code_example_endpoint(section_id: str, example_id: str):
    code_example = code_example_service.get_code_example_by_id(example_id)
    if not code_example or code_example.section_id != section_id:
        raise HTTPException(status_code=404, detail="Code example not found or does not belong to the specified section")
    return code_example

@router.put("/sections/{section_id}/code-examples/{example_id}", response_model=CodeExample)
async def update_code_example_endpoint(section_id: str, example_id: str, code_example: CodeExampleUpdate):
    existing_code_example = code_example_service.get_code_example_by_id(example_id)
    if not existing_code_example or existing_code_example.section_id != section_id:
        raise HTTPException(status_code=404, detail="Code example not found or does not belong to the specified section")
    updated_code_example = code_example_service.update_code_example(example_id, code_example)
    return updated_code_example

@router.delete("/sections/{section_id}/code-examples/{example_id}", status_code=204)
async def delete_code_example_endpoint(section_id: str, example_id: str):
    existing_code_example = code_example_service.get_code_example_by_id(example_id)
    if not existing_code_example or existing_code_example.section_id != section_id:
        raise HTTPException(status_code=404, detail="Code example not found or does not belong to the specified section")
    if not code_example_service.delete_code_example(example_id):
        raise HTTPException(status_code=404, detail="Code example not found")
