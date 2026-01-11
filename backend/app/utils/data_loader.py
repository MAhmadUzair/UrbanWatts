import pandas as pd
from pathlib import Path
from app.config import RAW_DATA_DIR, PROCESSED_DATA_DIR

def load_energy_data():
    file_path = RAW_DATA_DIR / "energy_consumption.csv"
    if not file_path.exists():
        raise FileNotFoundError(f"Energy data not found at {file_path}")
    df = pd.read_csv(file_path, parse_dates=['timestamp'])
    return df

def load_weather_data():
    file_path = RAW_DATA_DIR / "weather_data.csv"
    if not file_path.exists():
        raise FileNotFoundError(f"Weather data not found at {file_path}")
    df = pd.read_csv(file_path, parse_dates=['timestamp'])
    return df

def load_mobility_data():
    file_path = RAW_DATA_DIR / "mobility_data.csv"
    if not file_path.exists():
        raise FileNotFoundError(f"Mobility data not found at {file_path}")
    df = pd.read_csv(file_path, parse_dates=['timestamp'])
    return df

def load_all_data():
    energy = load_energy_data()
    weather = load_weather_data()
    mobility = load_mobility_data()
    return energy, weather, mobility

