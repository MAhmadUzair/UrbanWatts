from app.services.forecast_service import forecast_service_wrapper
from app.services.anomaly_service import anomaly_service_wrapper
from app.utils.data_loader import load_energy_data
import pandas as pd
from datetime import datetime, timedelta

class InsightsService:
    def __init__(self):
        self.forecast_service = forecast_service_wrapper
        self.anomaly_service = anomaly_service_wrapper
        
    def generate_insights_report(self, neighborhood=None):
        forecasts = self.forecast_service.get_forecasts(neighborhood)
        anomalies = self.anomaly_service.get_anomalies(neighborhood, days_back=7)
        anomaly_summary = self.anomaly_service.get_anomaly_summary(neighborhood)
        
        energy_data = load_energy_data()
        if neighborhood:
            energy_data = energy_data[energy_data['neighborhood'] == neighborhood]
        
        recent_data = energy_data[
            pd.to_datetime(energy_data['timestamp']) >= datetime.now() - timedelta(days=7)
        ]
        
        current_avg = recent_data['energy_consumption_kwh'].mean() if len(recent_data) > 0 else 0
        
        forecast_df = pd.DataFrame(forecasts)
        if len(forecast_df) > 0:
            forecast_avg = forecast_df['forecasted_consumption'].mean()
        else:
            forecast_avg = current_avg
        
        trend = "increasing" if forecast_avg > current_avg * 1.1 else (
            "decreasing" if forecast_avg < current_avg * 0.9 else "stable"
        )
        
        high_priority_anomalies = [
            a for a in anomalies if a.get('severity', 0) >= 0.8
        ][:5]
        
        recommendations = []
        
        if anomaly_summary['high_severity'] > 0:
            recommendations.append({
                'priority': 'high',
                'action': 'Immediate investigation required for high-severity anomalies',
                'count': anomaly_summary['high_severity']
            })
        
        if trend == "increasing":
            recommendations.append({
                'priority': 'medium',
                'action': 'Energy consumption is forecasted to increase. Consider load balancing.',
                'count': None
            })
        
        if len(high_priority_anomalies) > 0:
            top_neighborhood = high_priority_anomalies[0].get('neighborhood', 'Unknown')
            recommendations.append({
                'priority': 'high',
                'action': f'Priority maintenance check recommended for {top_neighborhood}',
                'count': len([a for a in high_priority_anomalies if a.get('neighborhood') == top_neighborhood])
            })
        
        return {
            'generated_at': datetime.now().isoformat(),
            'neighborhood': neighborhood or 'All',
            'current_avg_consumption': float(current_avg),
            'forecasted_avg_consumption': float(forecast_avg),
            'trend': trend,
            'anomaly_summary': anomaly_summary,
            'high_priority_anomalies': high_priority_anomalies[:10],
            'recommendations': recommendations,
            'forecast_count': len(forecasts),
            'anomaly_count': len(anomalies)
        }

insights_service = InsightsService()

