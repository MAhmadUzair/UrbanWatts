'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'

interface Forecast {
  timestamp: string
  forecasted_consumption: number
  lower_bound?: number
  upper_bound?: number
  neighborhood: string
  model: string
}

interface ForecastChartProps {
  forecasts: Forecast[]
}

export default function ForecastChart({ forecasts }: ForecastChartProps) {
  const chartData = forecasts.map(f => ({
    time: format(new Date(f.timestamp), 'MMM dd HH:mm'),
    timestamp: f.timestamp,
    forecast: f.forecasted_consumption,
    lower: f.lower_bound || f.forecasted_consumption * 0.9,
    upper: f.upper_bound || f.forecasted_consumption * 1.1,
    neighborhood: f.neighborhood
  }))

  const groupedByNeighborhood = forecasts.reduce((acc, f) => {
    if (!acc[f.neighborhood]) {
      acc[f.neighborhood] = []
    }
    acc[f.neighborhood].push(f)
    return acc
  }, {} as Record<string, Forecast[]>)

  if (chartData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-400">
        No forecast data available
      </div>
    )
  }

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            angle={-45}
            textAnchor="end"
            height={80}
            interval="preserveStartEnd"
          />
          <YAxis label={{ value: 'Consumption (kWh)', angle: -90, position: 'insideLeft' }} />
          <Tooltip
            contentStyle={{ backgroundColor: 'white', border: '1px solid #ccc' }}
            formatter={(value: number) => `${value.toFixed(2)} kWh`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="forecast"
            stroke="#00f0ff"
            strokeWidth={3}
            name="Forecasted"
            dot={false}
            strokeLinecap="round"
          />
          <Line
            type="monotone"
            dataKey="upper"
            stroke="#ffd700"
            strokeWidth={1.5}
            strokeDasharray="5 5"
            name="Upper Bound"
            dot={false}
            opacity={0.6}
          />
          <Line
            type="monotone"
            dataKey="lower"
            stroke="#ffd700"
            strokeWidth={1.5}
            strokeDasharray="5 5"
            name="Lower Bound"
            dot={false}
            opacity={0.6}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

