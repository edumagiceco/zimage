from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import logging
from pathlib import Path

from .api import router
from .core import settings

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler."""
    logger.info("Starting Z-Image API...")

    # Ensure generated images directory exists
    Path(settings.generated_images_dir).mkdir(parents=True, exist_ok=True)

    # Model is loaded on first request via singleton pattern
    logger.info("API ready to accept requests")

    yield

    logger.info("Shutting down Z-Image API...")


app = FastAPI(
    title=settings.app_name,
    description="Z-Image: Efficient Image Generation API",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for generated images
app.mount(
    "/images",
    StaticFiles(directory=settings.generated_images_dir),
    name="images",
)

# Include API routes
app.include_router(router, prefix="/api")


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "name": settings.app_name,
        "version": "1.0.0",
        "docs": "/docs",
    }
