from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.config import NEIGHBORHOODS

app = FastAPI(title="UrbanWatts API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api", tags=["api"])

@app.get("/")
async def root():
    return {
        "message": "UrbanWatts - Adaptive Urban Energy Forecasting & Anomaly Detection API",
        "version": "1.0.0",
        "endpoints": {
            "forecasts": "/api/forecasts",
            "anomalies": "/api/anomalies",
            "insights": "/api/insights",
            "export": "/api/export/csv or /api/export/pdf"
        }
    }

@app.get("/health")
async def health():
    return {"status": "healthy"}

