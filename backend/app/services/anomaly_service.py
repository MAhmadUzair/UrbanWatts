from app.models.anomaly_detector import anomaly_detector
from app.config import NEIGHBORHOODS
import pandas as pd
from datetime import datetime, timedelta
import threading

class AnomalyServiceWrapper:
    def __init__(self):
        self.detector = anomaly_detector
        self.training_in_progress = False
        
    def _train_models_async(self):
        if not self.training_in_progress and not self.detector.is_trained:
            self.training_in_progress = True
            def train():
                try:
                    neighborhoods_to_train = [n for n in NEIGHBORHOODS 
                                            if n not in self.detector.isolation_forests]
                    for n in neighborhoods_to_train[:3]:
                        try:
                            self.detector.train_isolation_forest(n)
                        except:
                            pass
                finally:
                    self.training_in_progress = False
            
            thread = threading.Thread(target=train, daemon=True)
            thread.start()
        
    def get_anomalies(self, neighborhood=None, days_back=7):
        self._train_models_async()
        
        neighborhoods_to_check = [neighborhood] if neighborhood else NEIGHBORHOODS[:3]
        
        all_anomalies = []
        for n in neighborhoods_to_check:
            if n not in self.detector.isolation_forests:
                try:
                    self.detector.train_isolation_forest(n)
                except:
                    continue
            
            try:
                anomalies = self.detector.get_detailed_anomalies(n)
                if len(anomalies) > 0:
                    cutoff_date = datetime.now() - timedelta(days=days_back)
                    anomalies = anomalies[pd.to_datetime(anomalies['timestamp']) >= cutoff_date]
                    all_anomalies.append(anomalies)
            except:
                continue
        
        if len(all_anomalies) == 0:
            return []
        
        result_df = pd.concat(all_anomalies, ignore_index=True)
        result_df = result_df.sort_values('severity', ascending=False)
        
        return result_df.to_dict('records')
        
    def get_anomaly_summary(self, neighborhood=None):
        anomalies = self.get_anomalies(neighborhood)
        
        if len(anomalies) == 0:
            return {
                'total_anomalies': 0,
                'high_severity': 0,
                'medium_severity': 0,
                'low_severity': 0,
                'by_type': {},
                'by_neighborhood': {}
            }
        
        df = pd.DataFrame(anomalies)
        
        high_severity = len(df[df['severity'] >= 0.8])
        medium_severity = len(df[(df['severity'] >= 0.6) & (df['severity'] < 0.8)])
        low_severity = len(df[df['severity'] < 0.6])
        
        by_type = df['anomaly_type'].value_counts().to_dict()
        by_neighborhood = df['neighborhood'].value_counts().to_dict()
        
        return {
            'total_anomalies': len(df),
            'high_severity': int(high_severity),
            'medium_severity': int(medium_severity),
            'low_severity': int(low_severity),
            'by_type': by_type,
            'by_neighborhood': by_neighborhood
        }

anomaly_service_wrapper = AnomalyServiceWrapper()

