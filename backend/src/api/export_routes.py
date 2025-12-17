from fastapi import APIRouter, HTTPException
from typing import Literal
from backend.src.services.export_service import ExportService

router = APIRouter()
export_service = ExportService()

@router.post("/export/book/{book_id}")
async def export_book_endpoint(book_id: str, format: Literal["pdf", "html", "epub"]):
    try:
        exported_content = await export_service.export_book(book_id, format)
        # In a real application, you would return a file response
        return {"message": "Book export initiated", "format": format, "content_preview": exported_content[:500]}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Export failed: {str(e)}")
