import torch
from diffusers import ZImagePipeline
from typing import Optional
import logging
import time
from pathlib import Path
import uuid
import base64
from io import BytesIO

from .config import settings

logger = logging.getLogger(__name__)


class ZImageGenerator:
    _instance: Optional["ZImageGenerator"] = None
    _pipeline: Optional[ZImagePipeline] = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

    def __init__(self):
        if self._pipeline is None:
            self._load_pipeline()

    def _load_pipeline(self):
        """Load the Z-Image pipeline."""
        logger.info(f"Loading Z-Image pipeline: {settings.model_name}")
        start_time = time.time()

        torch_dtype = getattr(torch, settings.torch_dtype)

        self._pipeline = ZImagePipeline.from_pretrained(
            settings.model_name,
            torch_dtype=torch_dtype,
            low_cpu_mem_usage=True,
        )
        self._pipeline.to(settings.device)

        # Warm up the model
        logger.info("Warming up the model...")
        self._warmup()

        elapsed = time.time() - start_time
        logger.info(f"Pipeline loaded in {elapsed:.2f} seconds")

    def _warmup(self):
        """Warm up the model with a dummy generation."""
        try:
            _ = self._pipeline(
                prompt="warmup",
                height=512,
                width=512,
                num_inference_steps=1,
                guidance_scale=0.0,
            )
            logger.info("Model warmup completed")
        except Exception as e:
            logger.warning(f"Warmup failed (non-critical): {e}")

    def generate(
        self,
        prompt: str,
        width: int = 1024,
        height: int = 1024,
        num_inference_steps: int = 8,
        guidance_scale: float = 0.0,
        seed: Optional[int] = None,
    ) -> dict:
        """
        Generate an image from a text prompt.

        Returns:
            dict containing image_base64, seed, and generation_time_ms
        """
        if self._pipeline is None:
            raise RuntimeError("Pipeline not initialized")

        # Set seed
        if seed is None:
            seed = torch.randint(0, 2**32, (1,)).item()

        generator = torch.Generator(device=settings.device).manual_seed(seed)

        logger.info(f"Generating image for prompt: {prompt[:50]}...")
        start_time = time.time()

        # Generate image
        result = self._pipeline(
            prompt=prompt,
            height=height,
            width=width,
            num_inference_steps=num_inference_steps,
            guidance_scale=guidance_scale,
            generator=generator,
        )

        image = result.images[0]
        generation_time_ms = int((time.time() - start_time) * 1000)

        # Save image to file
        image_id = str(uuid.uuid4())
        image_path = Path(settings.generated_images_dir) / f"{image_id}.png"
        image.save(image_path)

        # Convert to base64
        buffered = BytesIO()
        image.save(buffered, format="PNG")
        image_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

        logger.info(f"Image generated in {generation_time_ms}ms")

        return {
            "image_id": image_id,
            "image_base64": f"data:image/png;base64,{image_base64}",
            "image_path": str(image_path),
            "seed": seed,
            "generation_time_ms": generation_time_ms,
        }

    @property
    def is_loaded(self) -> bool:
        return self._pipeline is not None


# Singleton instance
generator = ZImageGenerator()
