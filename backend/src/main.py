import logging
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from backend.src.api import book_routes, chapter_routes, section_routes, code_example_routes, export_routes
from backend.src.utils.logger import get_logger

logger = get_logger(__name__)

app = FastAPI()

app.include_router(book_routes.router)
app.include_router(chapter_routes.router)
app.include_router(section_routes.router)
app.include_router(code_example_routes.router)
app.include_router(export_routes.router)

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    detail = exc.errors()
    logger.error(f"Validation error for request: {request.url}, detail: {detail}")
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": detail},
    )

@app.exception_handler(Exception)
async def http_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception for request: {request.url}, detail: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Internal Server Error"},
    )

@app.get("/")
async def root():
    logger.info("Root endpoint accessed")
    return {"message": "AI Robotics Book Backend is running!"}
