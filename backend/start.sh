#!/bin/bash

echo "Starting UrbanWatts Backend..."
echo "Generating sample data..."
python scripts/generate_data.py

echo "Starting FastAPI server..."
uvicorn main:app --reload --host 0.0.0.0 --port 8000

