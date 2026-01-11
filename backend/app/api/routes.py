from fastapi import APIRouter, HTTPException
from typing import Optional
from app.services.forecast_service import forecast_service_wrapper
from app.services.anomaly_service import anomaly_service_wrapper
from app.services.insights_service import insights_service
from app.config import FORECAST_HORIZON_HOURS
import pandas as pd
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
from fastapi.responses import Response
import io

router = APIRouter()

@router.get("/forecasts")
async def get_forecasts(neighborhood: Optional[str] = None, hours: int = FORECAST_HORIZON_HOURS):
    try:
        forecasts = forecast_service_wrapper.get_forecasts(neighborhood, hours)
        return {"forecasts": forecasts, "count": len(forecasts)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/forecasts/summary")
async def get_forecast_summary(neighborhood: Optional[str] = None):
    try:
        summary = forecast_service_wrapper.get_forecast_summary(neighborhood)
        return {"summary": summary}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/anomalies")
async def get_anomalies(neighborhood: Optional[str] = None, days_back: int = 7):
    try:
        anomalies = anomaly_service_wrapper.get_anomalies(neighborhood, days_back)
        return {"anomalies": anomalies, "count": len(anomalies)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/anomalies/summary")
async def get_anomaly_summary(neighborhood: Optional[str] = None):
    try:
        summary = anomaly_service_wrapper.get_anomaly_summary(neighborhood)
        return {"summary": summary}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/insights")
async def get_insights(neighborhood: Optional[str] = None):
    try:
        insights = insights_service.generate_insights_report(neighborhood)
        return insights
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/export/csv")
async def export_csv(neighborhood: Optional[str] = None, data_type: str = "forecasts"):
    try:
        if data_type == "forecasts":
            data = forecast_service_wrapper.get_forecasts(neighborhood)
            df = pd.DataFrame(data)
        elif data_type == "anomalies":
            data = anomaly_service_wrapper.get_anomalies(neighborhood)
            df = pd.DataFrame(data)
        else:
            raise HTTPException(status_code=400, detail="Invalid data_type. Use 'forecasts' or 'anomalies'")
        
        csv_buffer = io.StringIO()
        df.to_csv(csv_buffer, index=False)
        csv_content = csv_buffer.getvalue()
        
        return Response(
            content=csv_content,
            media_type="text/csv",
            headers={"Content-Disposition": f"attachment; filename={data_type}_{neighborhood or 'all'}.csv"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/export/pdf")
async def export_pdf(neighborhood: Optional[str] = None):
    try:
        insights = insights_service.generate_insights_report(neighborhood)
        
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter)
        story = []
        styles = getSampleStyleSheet()
        
        title = Paragraph("UrbanWatts - Energy Forecasting & Anomaly Detection Report", styles['Title'])
        story.append(title)
        story.append(Spacer(1, 12))
        
        info_text = f"""
        <b>Generated:</b> {insights['generated_at']}<br/>
        <b>Neighborhood:</b> {insights['neighborhood']}<br/>
        <b>Current Avg Consumption:</b> {insights['current_avg_consumption']:.2f} kWh<br/>
        <b>Forecasted Avg Consumption:</b> {insights['forecasted_avg_consumption']:.2f} kWh<br/>
        <b>Trend:</b> {insights['trend']}<br/>
        """
        story.append(Paragraph(info_text, styles['Normal']))
        story.append(Spacer(1, 12))
        
        anomaly_summary = insights['anomaly_summary']
        summary_data = [
            ['Metric', 'Value'],
            ['Total Anomalies', str(anomaly_summary['total_anomalies'])],
            ['High Severity', str(anomaly_summary['high_severity'])],
            ['Medium Severity', str(anomaly_summary['medium_severity'])],
            ['Low Severity', str(anomaly_summary['low_severity'])]
        ]
        
        summary_table = Table(summary_data)
        summary_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 14),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        story.append(summary_table)
        story.append(Spacer(1, 12))
        
        if insights['recommendations']:
            story.append(Paragraph("<b>Recommendations:</b>", styles['Heading2']))
            for rec in insights['recommendations']:
                rec_text = f"<b>{rec['priority'].upper()}:</b> {rec['action']}"
                if rec['count']:
                    rec_text += f" ({rec['count']} occurrences)"
                story.append(Paragraph(rec_text, styles['Normal']))
                story.append(Spacer(1, 6))
        
        doc.build(story)
        buffer.seek(0)
        
        return Response(
            content=buffer.read(),
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename=insights_report_{neighborhood or 'all'}.pdf"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

