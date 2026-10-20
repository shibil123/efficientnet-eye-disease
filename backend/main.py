"""
RetinaAI – FastAPI Backend
==========================
Provides REST API endpoints for the RetinaAI frontend.

IMPORTANT: The EfficientNet model is NOT yet integrated.
POST /api/analyze will return a 'pending_model' status
and will never fabricate disease predictions.

Endpoints:
  GET  /api/health   – Health check
  POST /api/upload   – Upload retinal fundus image (validation only)
  POST /api/analyze  – Placeholder for future model inference
  GET  /api/history  – Return screening records
"""

from __future__ import annotations

import os
import uuid
import shutil
from datetime import datetime
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, UploadFile, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ── App ───────────────────────────────────────────────────────
app = FastAPI(
    title="RetinaAI API",
    description="Backend API for EfficientNet-based retinal disease screening prototype.",
    version="0.1.0",
)

# ── CORS ─────────────────────────────────────────────────────
# Read allowed origins from env var (set in Render dashboard).
# Fallback to localhost for local development.
_raw_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://localhost:3000",
)
ALLOWED_ORIGINS_LIST: list[str] = [o.strip() for o in _raw_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS_LIST,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Constants ─────────────────────────────────────────────────
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/jpg", "image/png"}
MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB

# In-memory store (replace with DB in future)
screening_records: list[dict] = []


# ── Schemas ──────────────────────────────────────────────────
class HealthResponse(BaseModel):
    status: str
    message: str
    model_available: bool
    timestamp: str


class UploadResponse(BaseModel):
    success: bool
    file_id: Optional[str] = None
    filename: Optional[str] = None
    message: str


class AnalyzeRequest(BaseModel):
    file_id: Optional[str] = None


class AnalyzeResponse(BaseModel):
    success: bool
    status: str  # "pending_model" | "completed" | "error"
    message: str
    result: Optional[dict] = None


class ScreeningRecord(BaseModel):
    id: str
    filename: str
    upload_date: str
    status: str
    is_demo: bool = False


# ── Routes ───────────────────────────────────────────────────

@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    """Returns backend health status and model availability."""
    return HealthResponse(
        status="ok",
        message="Backend is running. EfficientNet model integration is pending.",
        model_available=False,  # Will become True after model training
        timestamp=datetime.utcnow().isoformat(),
    )


@app.post("/api/upload", response_model=UploadResponse)
async def upload_image(file: UploadFile = File(...)):
    """
    Accept a retinal fundus image and validate file type / size.
    Saves the file to the uploads/ directory with a unique ID.
    """
    # Validate content type
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file type: {file.content_type}. Use JPG or PNG.",
        )

    # Read and validate size
    content = await file.read()
    if len(content) > MAX_FILE_SIZE_BYTES:
        size_mb = len(content) / (1024 * 1024)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File too large ({size_mb:.1f} MB). Maximum is 10 MB.",
        )

    # Save file
    file_id = str(uuid.uuid4())
    ext = Path(file.filename or "upload.jpg").suffix
    save_path = UPLOAD_DIR / f"{file_id}{ext}"
    save_path.write_bytes(content)

    # Add to in-memory records
    screening_records.append({
        "id": f"SCR-{file_id[:8].upper()}",
        "filename": file.filename,
        "upload_date": datetime.utcnow().isoformat(),
        "status": "pending",
        "file_id": file_id,
        "is_demo": False,
    })

    return UploadResponse(
        success=True,
        file_id=file_id,
        filename=file.filename,
        message="Image uploaded successfully. Awaiting model integration for analysis.",
    )


@app.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze_image(body: AnalyzeRequest):
    """
    Placeholder endpoint for future EfficientNet model inference.

    IMPORTANT: The model is NOT integrated yet.
    This endpoint will NEVER return fabricated disease predictions.
    """
    # Verify file exists if file_id provided
    if body.file_id:
        matching = [
            p for p in UPLOAD_DIR.iterdir()
            if p.stem == body.file_id
        ]
        if not matching:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"File with ID '{body.file_id}' not found.",
            )

    return AnalyzeResponse(
        success=False,
        status="pending_model",
        message=(
            "AI model integration is pending. "
            "The image has been selected successfully, but no diagnostic "
            "prediction has been generated. Predictions will be available "
            "after EfficientNet training and integration are complete."
        ),
        result=None,
    )


@app.get("/api/history", response_model=list[ScreeningRecord])
async def get_history():
    """Return all screening records (real uploads + empty if none)."""
    return [
        ScreeningRecord(
            id=r["id"],
            filename=r["filename"] or "unknown.jpg",
            upload_date=r["upload_date"],
            status=r["status"],
            is_demo=r.get("is_demo", False),
        )
        for r in screening_records
    ]


# ── Entry point ───────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
