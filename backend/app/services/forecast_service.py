from app.models.forecast_model import forecast_service
from app.config import NEIGHBORHOODS, FORECAST_HORIZON_HOURS
import pandas as pd
import threading
from app.utils.preprocessing import prepare_forecast_data

class ForecastServiceWrapper:
    def __init__(self):
        self.service = forecast_service
        self.training_in_progress = False
        self.training_thread = None
        
    def _train_models_async(self):
        if not self.training_in_progress and not self.service.is_trained:
            self.training_in_progress = True
            def train():
                try:
                    neighborhoods_to_train = [neighborhood for neighborhood in NEIGHBORHOODS 
                                            if neighborhood not in self.service.prophet_models]
                    for n in neighborhoods_to_train[:3]:
                        try:
                            self.service.train_prophet(n)
                        except:
                            pass
                finally:
                    self.training_in_progress = False
            
            self.training_thread = threading.Thread(target=train, daemon=True)
            self.training_thread.start()
        
    def get_forecasts(self, neighborhood=None, hours=FORECAST_HORIZON_HOURS):
        self._train_models_async()
        
        neighborhoods_to_forecast = [neighborhood] if neighborhood else NEIGHBORHOODS[:3]
        
        all_forecasts = []
        for n in neighborhoods_to_forecast:
            if n in self.service.prophet_models:
                forecast = self.service.forecast_prophet(n, hours)
            else:
                try:
                    self.service.train_prophet(n)
                    forecast = self.service.forecast_prophet(n, hours)
                except:
                    df = prepare_forecast_data(n)
                    if len(df) > 0:
                        last_value = df['energy_consumption_kwh'].tail(24).mean()
                        future_dates = pd.date_range(
                            start=df['timestamp'].max() + pd.Timedelta(hours=1),
                            periods=hours,
                            freq='H'
                        )
                        forecast = pd.DataFrame({
                            'timestamp': future_dates,
                            'forecasted_consumption': [last_value] * hours,
                            'lower_bound': [last_value * 0.9] * hours,
                            'upper_bound': [last_value * 1.1] * hours,
                            'neighborhood': n,
                            'model': 'simple'
                        })
                    else:
                        continue
            
            all_forecasts.append(forecast)
        
        if len(all_forecasts) == 0:
            return []
        
        result_df = pd.concat(all_forecasts, ignore_index=True)
        return result_df.to_dict('records')
        
    def get_forecast_summary(self, neighborhood=None):
        forecasts = self.get_forecasts(neighborhood)
        df = pd.DataFrame(forecasts)
        
        summary = []
        for n in df['neighborhood'].unique():
            df_n = df[df['neighborhood'] == n]
            summary.append({
                'neighborhood': n,
                'avg_forecast': df_n['forecasted_consumption'].mean(),
                'min_forecast': df_n['forecasted_consumption'].min(),
                'max_forecast': df_n['forecasted_consumption'].max(),
                'total_forecast_24h': df_n['forecasted_consumption'].sum()
            })
        
        return summary

forecast_service_wrapper = ForecastServiceWrapper()

