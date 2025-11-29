# Z-Image Studio

Docker-based image generation service powered by [Z-Image](https://github.com/Tongyi-MAI/Z-Image).

## Features

- Text-to-image generation with Z-Image Turbo model
- Modern React frontend with animated loading states
- FastAPI backend with GPU acceleration
- Docker Compose for easy deployment

## Requirements

- Docker & Docker Compose
- NVIDIA GPU with 16GB+ VRAM
- NVIDIA Container Toolkit

## Quick Start

### Production

```bash
docker-compose up -d
```

Access the UI at http://localhost:3000

### Development

```bash
docker-compose -f docker-compose.dev.yml up
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/generate` | Generate image |
| GET | `/api/models` | List available models |

### Generate Image

```bash
curl -X POST http://localhost:8000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "A beautiful sunset over mountains",
    "width": 1024,
    "height": 1024,
    "num_inference_steps": 8
  }'
```

## Configuration

Copy `.env.example` to `.env` and configure:

| Variable | Description | Default |
|----------|-------------|---------|
| `MODEL_NAME` | HuggingFace model ID | `Tongyi-MAI/Z-Image-Turbo` |
| `DEVICE` | Compute device | `cuda` |
| `TORCH_DTYPE` | Model precision | `bfloat16` |

## Project Structure

```
zimage/
├── backend/
│   ├── app/
│   │   ├── api/         # API routes
│   │   ├── core/        # Config & pipeline
│   │   └── schemas/     # Pydantic models
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── hooks/       # Custom hooks
│   │   └── api/         # API client
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── docker-compose.dev.yml
```

## License

MIT
