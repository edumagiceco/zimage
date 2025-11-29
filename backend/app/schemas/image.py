from pydantic import BaseModel, Field
from typing import Optional


class ImageGenerationRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=2000, description="Text prompt for image generation")
    width: int = Field(default=1024, ge=256, le=2048, description="Image width")
    height: int = Field(default=1024, ge=256, le=2048, description="Image height")
    num_inference_steps: int = Field(default=8, ge=1, le=50, description="Number of inference steps")
    guidance_scale: float = Field(default=0.0, ge=0.0, le=20.0, description="Guidance scale")
    seed: Optional[int] = Field(default=None, description="Random seed for reproducibility")

    class Config:
        json_schema_extra = {
            "example": {
                "prompt": "A beautiful sunset over mountains with vibrant colors",
                "width": 1024,
                "height": 1024,
                "num_inference_steps": 8,
                "seed": None,
            }
        }


class ImageGenerationResponse(BaseModel):
    success: bool
    image_id: str
    image_base64: str
    seed: int
    generation_time_ms: int
    message: Optional[str] = None


class ErrorResponse(BaseModel):
    success: bool = False
    error: str
    detail: Optional[str] = None


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_name: str
