# UrbanWatts Backend

FastAPI backend for UrbanWatts - Adaptive Urban Energy Forecasting & Anomaly Detection.

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Generate sample data:
```bash
python scripts/generate_data.py
```

4. Start the server:
```bash
uvicorn main:app --reload
```

Or use the startup script:
- Linux/Mac: `bash start.sh`
- Windows: `start.bat`

## API Endpoints

- `GET /` - API information
- `GET /health` - Health check
- `GET /api/forecasts` - Get energy forecasts
- `GET /api/forecasts/summary` - Get forecast summary
- `GET /api/anomalies` - Get detected anomalies
- `GET /api/anomalies/summary` - Get anomaly summary
- `GET /api/insights` - Get actionable insights report
- `GET /api/export/csv` - Export data as CSV
- `GET /api/export/pdf` - Export insights as PDF

## API Documentation

Once the server is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

