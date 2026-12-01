import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .history import history
from .ai.training import router

app = FastAPI(title="house-price-prediction")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("FRONTEND_ORIGINS", "https://house-price-prediction-alpha-five.vercel.app,http://localhost:3000").split(","),
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-Prediction-Session"],
)
app.include_router(router)
app.include_router(history)

@app.get("/health")
def health():
    return {"status": "ok"}
