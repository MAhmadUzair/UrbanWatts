import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import os
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))

from app.config import RAW_DATA_DIR, NEIGHBORHOODS

np.random.seed(42)

def generate_energy_data(start_date, end_date, neighborhoods):
    dates = pd.date_range(start=start_date, end=end_date, freq='H')
    data = []
    
    for date in dates:
        hour = date.hour
        day_of_week = date.weekday()
        is_weekend = day_of_week >= 5
        
        for neighborhood in neighborhoods:
            base_load = np.random.normal(500, 100)
            
            hour_pattern = 0.5 + 0.5 * np.sin(2 * np.pi * (hour - 6) / 24)
            if hour >= 22 or hour < 6:
                hour_pattern *= 0.4
            
            weekend_factor = 0.85 if is_weekend else 1.0
            
            seasonal_factor = 1.0 + 0.3 * np.sin(2 * np.pi * date.dayofyear / 365)
            
            consumption = base_load * hour_pattern * weekend_factor * seasonal_factor
            consumption = max(0, consumption + np.random.normal(0, 50))
            
            data.append({
                'timestamp': date,
                'neighborhood': neighborhood,
                'energy_consumption_kwh': round(consumption, 2),
                'sensor_id': f"SENSOR_{neighborhood}_{np.random.randint(1000, 9999)}"
            })
    
    return pd.DataFrame(data)

def generate_weather_data(start_date, end_date):
    dates = pd.date_range(start=start_date, end=end_date, freq='H')
    data = []
    
    for date in dates:
        day_of_year = date.dayofyear
        hour = date.hour
        
        base_temp = 20 + 10 * np.sin(2 * np.pi * (day_of_year - 80) / 365)
        daily_variation = 8 * np.sin(2 * np.pi * (hour - 6) / 24)
        temperature = base_temp + daily_variation + np.random.normal(0, 2)
        
        humidity = 50 + 20 * np.sin(2 * np.pi * hour / 24) + np.random.normal(0, 5)
        humidity = max(20, min(95, humidity))
        
        solar_intensity = max(0, 800 * np.sin(2 * np.pi * (hour - 6) / 24))
        if hour < 6 or hour > 20:
            solar_intensity = 0
        solar_intensity += np.random.normal(0, 50)
        solar_intensity = max(0, solar_intensity)
        
        wind_speed = 5 + 5 * np.random.exponential(1)
        
        data.append({
            'timestamp': date,
            'temperature_c': round(temperature, 1),
            'humidity_percent': round(humidity, 1),
            'solar_intensity_wm2': round(solar_intensity, 1),
            'wind_speed_ms': round(wind_speed, 2)
        })
    
    return pd.DataFrame(data)

def generate_mobility_data(start_date, end_date, neighborhoods):
    dates = pd.date_range(start=start_date, end=end_date, freq='H')
    data = []
    
    for date in dates:
        hour = date.hour
        day_of_week = date.weekday()
        is_weekend = day_of_week >= 5
        
        for neighborhood in neighborhoods:
            base_mobility = 1000
            
            hour_pattern = 0.3 + 0.7 * np.sin(2 * np.pi * (hour - 6) / 24)
            if hour >= 22 or hour < 6:
                hour_pattern *= 0.2
            
            weekend_factor = 0.7 if is_weekend else 1.0
            
            population_count = base_mobility * hour_pattern * weekend_factor
            population_count = max(0, population_count + np.random.normal(0, 100))
            
            data.append({
                'timestamp': date,
                'neighborhood': neighborhood,
                'population_count': int(population_count),
                'mobility_index': round(population_count / 1000, 2)
            })
    
    return pd.DataFrame(data)

def inject_anomalies(df_energy):
    df_anomaly = df_energy.copy()
    
    anomaly_indices = np.random.choice(len(df_anomaly), size=int(len(df_anomaly) * 0.02), replace=False)
    
    for idx in anomaly_indices:
        anomaly_type = np.random.choice(['spike', 'drop', 'sustained'])
        
        if anomaly_type == 'spike':
            df_anomaly.iloc[idx, df_anomaly.columns.get_loc('energy_consumption_kwh')] *= 2.5
        elif anomaly_type == 'drop':
            df_anomaly.iloc[idx, df_anomaly.columns.get_loc('energy_consumption_kwh')] *= 0.3
        else:
            df_anomaly.iloc[idx, df_anomaly.columns.get_loc('energy_consumption_kwh')] *= 1.8
    
    return df_anomaly

if __name__ == "__main__":
    start_date = datetime.now() - timedelta(days=90)
    end_date = datetime.now()
    
    print("Generating energy consumption data...")
    df_energy = generate_energy_data(start_date, end_date, NEIGHBORHOODS)
    df_energy_anomaly = inject_anomalies(df_energy)
    df_energy_anomaly.to_csv(RAW_DATA_DIR / "energy_consumption.csv", index=False)
    print(f"Generated {len(df_energy_anomaly)} energy records")
    
    print("Generating weather data...")
    df_weather = generate_weather_data(start_date, end_date)
    df_weather.to_csv(RAW_DATA_DIR / "weather_data.csv", index=False)
    print(f"Generated {len(df_weather)} weather records")
    
    print("Generating mobility data...")
    df_mobility = generate_mobility_data(start_date, end_date, NEIGHBORHOODS)
    df_mobility.to_csv(RAW_DATA_DIR / "mobility_data.csv", index=False)
    print(f"Generated {len(df_mobility)} mobility records")
    
    print("Data generation complete!")

