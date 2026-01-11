import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler
from app.utils.data_loader import load_all_data

def create_features(df):
    df = df.copy()
    df['hour'] = df['timestamp'].dt.hour
    df['day_of_week'] = df['timestamp'].dt.dayofweek
    df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)
    df['month'] = df['timestamp'].dt.month
    df['day_of_year'] = df['timestamp'].dt.dayofyear
    
    df['hour_sin'] = np.sin(2 * np.pi * df['hour'] / 24)
    df['hour_cos'] = np.cos(2 * np.pi * df['hour'] / 24)
    df['day_sin'] = np.sin(2 * np.pi * df['day_of_week'] / 7)
    df['day_cos'] = np.cos(2 * np.pi * df['day_of_week'] / 7)
    df['month_sin'] = np.sin(2 * np.pi * df['month'] / 12)
    df['month_cos'] = np.cos(2 * np.pi * df['month'] / 12)
    
    return df

def merge_datasets(energy_df, weather_df, mobility_df):
    energy_df = create_features(energy_df)
    
    weather_df = weather_df.set_index('timestamp')
    mobility_df = mobility_df.set_index(['timestamp', 'neighborhood'])
    
    merged = energy_df.set_index(['timestamp', 'neighborhood']).join(
        weather_df, on='timestamp', how='left'
    ).join(
        mobility_df, on=['timestamp', 'neighborhood'], how='left'
    ).reset_index()
    
    merged = merged.sort_values(['neighborhood', 'timestamp'])
    
    for neighborhood in merged['neighborhood'].unique():
        mask = merged['neighborhood'] == neighborhood
        merged.loc[mask, 'energy_consumption_kwh'] = merged.loc[mask, 'energy_consumption_kwh'].fillna(
            merged.loc[mask, 'energy_consumption_kwh'].mean()
        )
        merged.loc[mask, 'energy_ma_24h'] = merged.loc[mask, 'energy_consumption_kwh'].rolling(
            window=24, min_periods=1
        ).mean()
        merged.loc[mask, 'energy_ma_7d'] = merged.loc[mask, 'energy_consumption_kwh'].rolling(
            window=168, min_periods=1
        ).mean()
        merged.loc[mask, 'energy_lag_24h'] = merged.loc[mask, 'energy_consumption_kwh'].shift(24)
        merged.loc[mask, 'energy_lag_168h'] = merged.loc[mask, 'energy_consumption_kwh'].shift(168)
    
    merged['temperature_c'] = merged['temperature_c'].fillna(merged['temperature_c'].mean())
    merged['humidity_percent'] = merged['humidity_percent'].fillna(merged['humidity_percent'].mean())
    merged['solar_intensity_wm2'] = merged['solar_intensity_wm2'].fillna(merged['solar_intensity_wm2'].mean())
    merged['wind_speed_ms'] = merged['wind_speed_ms'].fillna(merged['wind_speed_ms'].mean())
    merged['population_count'] = merged['population_count'].fillna(merged['population_count'].mean())
    merged['mobility_index'] = merged['mobility_index'].fillna(merged['mobility_index'].mean())
    
    merged = merged.bfill().ffill()
    
    return merged

def prepare_forecast_data(neighborhood=None):
    energy, weather, mobility = load_all_data()
    merged = merge_datasets(energy, weather, mobility)
    
    if neighborhood:
        merged = merged[merged['neighborhood'] == neighborhood]
    
    return merged

def prepare_anomaly_data(neighborhood=None):
    merged = prepare_forecast_data(neighborhood)
    
    feature_cols = [
        'energy_consumption_kwh', 'temperature_c', 'humidity_percent',
        'solar_intensity_wm2', 'wind_speed_ms', 'population_count',
        'mobility_index', 'hour_sin', 'hour_cos', 'day_sin', 'day_cos',
        'month_sin', 'month_cos', 'is_weekend', 'energy_ma_24h',
        'energy_ma_7d', 'energy_lag_24h', 'energy_lag_168h'
    ]
    
    X = merged[feature_cols].values
    timestamps = merged['timestamp'].values
    neighborhoods = merged['neighborhood'].values
    actual_consumption = merged['energy_consumption_kwh'].values
    
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    return {
        'X': X_scaled,
        'timestamps': timestamps,
        'neighborhoods': neighborhoods,
        'actual_consumption': actual_consumption,
        'scaler': scaler,
        'feature_cols': feature_cols,
        'merged_df': merged
    }

