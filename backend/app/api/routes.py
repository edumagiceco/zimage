from fastapi import APIRouter, HTTPException
import logging

from ..schemas import (
    ImageGenerationRequest,
    ImageGenerationResponse,
    HealthResponse,
)
from ..core import generator, settings

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Check API and model health status."""
    return HealthResponse(
        status="healthy" if generator.is_loaded else "loading",
        model_loaded=generator.is_loaded,
        model_name=settings.model_name,
    )


@router.post("/generate", response_model=ImageGenerationResponse)
async def generate_image(request: ImageGenerationRequest):
    """Generate an image from a text prompt."""
    try:
        if not generator.is_loaded:
            raise HTTPException(
                status_code=503,
                detail="Model is still loading. Please try again later.",
            )

        result = generator.generate(
            prompt=request.prompt,
            width=request.width,
            height=request.height,
            num_inference_steps=request.num_inference_steps,
            guidance_scale=request.guidance_scale,
            seed=request.seed,
        )

        return ImageGenerationResponse(
            success=True,
            image_id=result["image_id"],
            image_base64=result["image_base64"],
            seed=result["seed"],
            generation_time_ms=result["generation_time_ms"],
            message="Image generated successfully",
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.exception("Error generating image")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate image: {str(e)}",
        )


@router.get("/models")
async def list_models():
    """List available models."""
    return {
        "models": [
            {
                "id": "turbo",
                "name": "Z-Image-Turbo",
                "description": "Fast generation with 8 steps, sub-second latency",
                "default_steps": 8,
            },
            {
                "id": "base",
                "name": "Z-Image-Base",
                "description": "Base model for fine-tuning",
                "default_steps": 20,
            },
            {
                "id": "edit",
                "name": "Z-Image-Edit",
                "description": "Optimized for image editing tasks",
                "default_steps": 20,
            },
        ],
        "current": "turbo",
    }
