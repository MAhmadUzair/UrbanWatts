'use client'

import { format } from 'date-fns'
import { AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react'

interface Anomaly {
  timestamp: string
  neighborhood: string
  actual_consumption: number
  anomaly_score: number
  is_anomaly: boolean
  anomaly_type?: string
  severity?: number
}

interface AnomalyListProps {
  anomalies: Anomaly[]
}

export default function AnomalyList({ anomalies }: AnomalyListProps) {
  if (anomalies.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-400">
        No anomalies detected
      </div>
    )
  }

  const getAnomalyIcon = (type?: string) => {
    if (type === 'spike') return <TrendingUp className="h-5 w-5 text-red-500" />
    if (type === 'drop') return <TrendingDown className="h-5 w-5 text-blue-500" />
    return <AlertTriangle className="h-5 w-5 text-yellow-500" />
  }

  const getSeverityColor = (severity?: number) => {
    if (!severity) return 'bg-gray-800 border-gray-700'
    if (severity >= 0.8) return 'bg-red-500/20 border-red-500/30'
    if (severity >= 0.6) return 'bg-yellow-500/20 border-yellow-500/30'
    return 'bg-green-500/20 border-green-500/30'
  }

  const sortedAnomalies = [...anomalies].sort((a, b) => {
    const severityA = a.severity || a.anomaly_score || 0
    const severityB = b.severity || b.anomaly_score || 0
    return severityB - severityA
  })

  return (
    <div className="h-80 overflow-y-auto">
      <div className="space-y-3">
        {sortedAnomalies.slice(0, 10).map((anomaly, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-lg border ${getSeverityColor(anomaly.severity)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                {getAnomalyIcon(anomaly.anomaly_type)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="font-semibold text-gray-100">{anomaly.neighborhood}</p>
                    {anomaly.anomaly_type && (
                      <span className="text-xs px-2 py-0.5 bg-gray-700 rounded text-gray-200 border border-gray-600">
                        {anomaly.anomaly_type}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-300">
                    {format(new Date(anomaly.timestamp), 'MMM dd, yyyy HH:mm')}
                  </p>
                  <p className="text-sm font-medium text-gray-100 mt-1">
                    Consumption: {anomaly.actual_consumption.toFixed(2)} kWh
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-100">
                  {(anomaly.severity || anomaly.anomaly_score || 0).toFixed(2)}
                </p>
                <p className="text-xs text-gray-400">Severity</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

