'use client'

import { format } from 'date-fns'
import { useMemo } from 'react'

interface Forecast {
  timestamp: string
  forecasted_consumption: number
  neighborhood: string
}

interface HeatmapChartProps {
  forecasts: Forecast[]
}

export default function HeatmapChart({ forecasts }: HeatmapChartProps) {
  const heatmapData = useMemo(() => {
    if (forecasts.length === 0) return []

    const grouped = forecasts.reduce((acc, f) => {
      const hour = new Date(f.timestamp).getHours()
      const key = `${f.neighborhood}_${hour}`
      if (!acc[key]) {
        acc[key] = {
          neighborhood: f.neighborhood,
          hour,
          total: 0,
          count: 0
        }
      }
      acc[key].total += f.forecasted_consumption
      acc[key].count += 1
      return acc
    }, {} as Record<string, { neighborhood: string; hour: number; total: number; count: number }>)

    const neighborhoods = Array.from(new Set(forecasts.map(f => f.neighborhood)))
    const hours = Array.from({ length: 24 }, (_, i) => i)

    return neighborhoods.map(neighborhood => {
      const row: any = { neighborhood }
      hours.forEach(hour => {
        const key = `${neighborhood}_${hour}`
        const data = grouped[key]
        row[hour] = data ? data.total / data.count : 0
      })
      return row
    })
  }, [forecasts])

  const maxValue = useMemo(() => {
    return Math.max(...heatmapData.flatMap(row => 
      Object.keys(row).filter(k => k !== 'neighborhood').map(k => row[k])
    ), 1)
  }, [heatmapData])

  const getColorIntensity = (value: number) => {
    const intensity = Math.min(value / maxValue, 1)
    if (intensity < 0.3) {
      const blue = Math.floor(0 + intensity * 100)
      return `rgb(0, ${blue}, 255)`
    } else if (intensity < 0.7) {
      const cyan = Math.floor(0 + (intensity - 0.3) * 255)
      return `rgb(0, 240, ${255 - cyan})`
    } else {
      const yellow = Math.floor((intensity - 0.7) * 255)
      return `rgb(${yellow}, 215, 0)`
    }
  }

  if (heatmapData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-400">
        No data available for heatmap
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border border-gray-600 p-2 bg-gray-800 text-gray-100 text-left sticky left-0 z-10">Neighborhood</th>
            {Array.from({ length: 24 }, (_, i) => (
              <th key={i} className="border border-gray-600 p-2 bg-gray-800 text-gray-100 text-center min-w-[40px]">
                {i.toString().padStart(2, '0')}:00
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {heatmapData.map((row, idx) => (
            <tr key={idx}>
              <td className="border border-gray-600 p-2 bg-gray-800/50 text-gray-100 font-medium sticky left-0 z-10">
                {row.neighborhood}
              </td>
              {Array.from({ length: 24 }, (_, i) => (
                <td
                  key={i}
                  className="border border-gray-600 p-2 text-center"
                  style={{ backgroundColor: getColorIntensity(row[i] || 0) }}
                >
                  <span className="text-xs font-medium text-gray-900">
                    {row[i] ? row[i].toFixed(0) : '-'}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex items-center justify-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-[#0066ff]"></div>
          <span className="text-sm text-gray-300">Low</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-[#00f0ff]"></div>
          <span className="text-sm text-gray-300">Medium</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-[#ffd700]"></div>
          <span className="text-sm text-gray-300">High</span>
        </div>
      </div>
    </div>
  )
}

