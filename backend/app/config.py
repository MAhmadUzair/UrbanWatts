import os
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent
DATA_DIR = BASE_DIR / "data"
RAW_DATA_DIR = DATA_DIR / "raw"
PROCESSED_DATA_DIR = DATA_DIR / "processed"
MODELS_DIR = BASE_DIR / "models"
REPORTS_DIR = BASE_DIR / "reports"

DATA_DIR.mkdir(exist_ok=True)
RAW_DATA_DIR.mkdir(exist_ok=True)
PROCESSED_DATA_DIR.mkdir(exist_ok=True)
MODELS_DIR.mkdir(exist_ok=True)
REPORTS_DIR.mkdir(exist_ok=True)

NEIGHBORHOODS = [
    "Downtown", "Midtown", "Uptown", "Eastside", "Westside",
    "Riverside", "Harbor", "Parkview", "Hillcrest", "Central"
]

FORECAST_HORIZON_HOURS = 24
ANOMALY_THRESHOLD = 0.7
MIN_ANOMALY_SEVERITY = 0.5

