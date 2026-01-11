'use client'

import { Insights } from '@/lib/api'
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle } from 'lucide-react'

interface InsightsCardProps {
  insights: Insights
}

export default function InsightsCard({ insights }: InsightsCardProps) {
  const getTrendIcon = () => {
    if (insights.trend === 'increasing') return <TrendingUp className="h-5 w-5 text-red-500" />
    if (insights.trend === 'decreasing') return <TrendingDown className="h-5 w-5 text-green-500" />
    return <Minus className="h-5 w-5 text-gray-500" />
  }

  const getTrendColor = () => {
    if (insights.trend === 'increasing') return 'text-red-600'
    if (insights.trend === 'decreasing') return 'text-green-600'
    return 'text-gray-600'
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-primary-500/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all duration-300">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-energy-electric to-energy-power bg-clip-text text-transparent mb-6">
        Key Insights
      </h2>
      
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-primary-500/20 to-energy-electric/20 rounded-xl p-4 border border-energy-electric/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-200 transform hover:scale-105">
          <p className="text-sm text-gray-300 mb-1">Current Avg Consumption</p>
          <p className="text-2xl font-bold text-gray-100">{insights.current_avg_consumption.toFixed(2)} kWh</p>
        </div>
        <div className="bg-gradient-to-br from-energy-power/20 to-energy-charge/20 rounded-xl p-4 border border-energy-power/30 hover:shadow-[0_0_15px_rgba(255,215,0,0.3)] transition-all duration-200 transform hover:scale-105">
          <p className="text-sm text-gray-300 mb-1">Forecasted Avg</p>
          <p className="text-2xl font-bold text-gray-100">{insights.forecasted_avg_consumption.toFixed(2)} kWh</p>
        </div>
        <div className="bg-gradient-to-br from-primary-500/20 to-energy-electric/20 rounded-xl p-4 border border-energy-electric/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-200 transform hover:scale-105">
          <p className="text-sm text-gray-300 mb-1">Trend</p>
          <div className="flex items-center space-x-2">
            {getTrendIcon()}
            <p className={`text-2xl font-bold ${getTrendColor()}`}>{insights.trend}</p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl p-4 border border-red-500/30 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all duration-200 transform hover:scale-105">
          <p className="text-sm text-gray-300 mb-1">Total Anomalies</p>
          <p className="text-2xl font-bold text-gray-100">{insights.anomaly_summary.total_anomalies}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="border-l-4 border-red-500 pl-4">
          <p className="text-sm text-gray-300">High Severity</p>
          <p className="text-xl font-bold text-gray-100">{insights.anomaly_summary.high_severity}</p>
        </div>
        <div className="border-l-4 border-energy-power pl-4">
          <p className="text-sm text-gray-300">Medium Severity</p>
          <p className="text-xl font-bold text-gray-100">{insights.anomaly_summary.medium_severity}</p>
        </div>
        <div className="border-l-4 border-energy-electric pl-4">
          <p className="text-sm text-gray-300">Low Severity</p>
          <p className="text-xl font-bold text-gray-100">{insights.anomaly_summary.low_severity}</p>
        </div>
      </div>

      {insights.recommendations && insights.recommendations.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-100 mb-3">Recommendations</h3>
          <div className="space-y-2">
            {insights.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg flex items-start space-x-2 ${
                  rec.priority === 'high' ? 'bg-red-500/20 border border-red-500/30' :
                  rec.priority === 'medium' ? 'bg-energy-power/20 border border-energy-power/30' :
                  'bg-primary-500/20 border border-primary-500/30'
                }`}
              >
                {rec.priority === 'high' ? (
                  <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-energy-electric mt-0.5 flex-shrink-0" />
                )}
                <div>
                  <p className="text-sm font-medium text-gray-100">{rec.action}</p>
                  {rec.count && (
                    <p className="text-xs text-gray-400 mt-1">{rec.count} occurrences</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

