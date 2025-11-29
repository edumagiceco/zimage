from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # API Settings
    app_name: str = "Z-Image API"
    debug: bool = False

    # Model Settings
    model_name: str = "Tongyi-MAI/Z-Image-Turbo"
    device: str = "cuda"
    torch_dtype: str = "bfloat16"

    # Generation Defaults
    default_width: int = 1024
    default_height: int = 1024
    default_steps: int = 8
    default_guidance_scale: float = 0.0

    # Storage
    generated_images_dir: str = "/app/generated_images"

    # CORS
    cors_origins: list[str] = ["http://localhost:3000", "http://localhost:5173"]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
