'use client'

import { useEffect, useState } from 'react'
import { fetchForecasts, fetchAnomalies, fetchInsights, exportCSV, exportPDF, Insights } from '@/lib/api'
import ForecastChart from '@/components/ForecastChart'
import AnomalyList from '@/components/AnomalyList'
import InsightsCard from '@/components/InsightsCard'
import HeatmapChart from '@/components/HeatmapChart'
import Navigation from '@/components/Navigation'
import { Download, FileText, RefreshCw, Loader2 } from 'lucide-react'

export default function Dashboard() {
  const [insights, setInsights] = useState<Insights | null>(null)
  const [forecasts, setForecasts] = useState<any[]>([])
  const [anomalies, setAnomalies] = useState<any[]>([])
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const neighborhoods = [
    'All',
    'Downtown',
    'Midtown',
    'Uptown',
    'Eastside',
    'Westside',
    'Riverside',
    'Harbor',
    'Parkview',
    'Hillcrest',
    'Central'
  ]

  const loadData = async () => {
    try {
      setRefreshing(true)
      const neighborhood = selectedNeighborhood === 'All' ? undefined : selectedNeighborhood
      
      const [insightsData, forecastsData, anomaliesData] = await Promise.all([
        fetchInsights(neighborhood),
        fetchForecasts(neighborhood, 24),
        fetchAnomalies(neighborhood, 7)
      ])
      
      setInsights(insightsData)
      setForecasts(forecastsData)
      setAnomalies(anomaliesData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    if (selectedNeighborhood === '') {
      setSelectedNeighborhood('All')
      return
    }
    loadData()
  }, [selectedNeighborhood])

  const handleExportCSV = async (type: 'forecasts' | 'anomalies') => {
    const neighborhood = selectedNeighborhood === 'All' ? undefined : selectedNeighborhood
    await exportCSV(neighborhood, type)
  }

  const handleExportPDF = async () => {
    const neighborhood = selectedNeighborhood === 'All' ? undefined : selectedNeighborhood
    await exportPDF(neighborhood)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <Navigation />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-energy-electric to-energy-power rounded-full blur-2xl opacity-20 animate-pulse-slow"></div>
              <Loader2 className="h-16 w-16 text-energy-electric animate-spin mx-auto mb-6 relative z-10 drop-shadow-[0_0_20px_rgba(0,240,255,0.5)]" />
            </div>
            <h3 className="text-2xl font-bold text-gray-100 mb-2">Loading Dashboard</h3>
            <p className="text-gray-300 mb-4">Initializing models and fetching data...</p>
            <div className="w-64 h-2 bg-gray-700 rounded-full overflow-hidden mx-auto">
              <div className="h-full bg-gradient-to-r from-primary-500 to-energy-electric rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navigation />
      
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6 animate-slide-down">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-energy-electric to-energy-power bg-clip-text text-transparent">
              Energy Dashboard
            </h1>
            <p className="text-gray-300 mt-1">Real-time insights and forecasts</p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="px-4 py-2 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-energy-electric bg-gray-800 text-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              {neighborhoods.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <button
              onClick={loadData}
              disabled={refreshing}
              className="px-4 py-2 bg-gradient-to-r from-primary-500 to-energy-electric text-white rounded-xl hover:from-primary-600 hover:to-energy-electric disabled:opacity-50 flex items-center space-x-2 shadow-md hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-200 transform hover:scale-105 border border-energy-electric/50"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {insights && <div className="animate-fade-in"><InsightsCard insights={insights} /></div>}

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-primary-500/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all duration-300 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-100">Energy Forecasts</h2>
              <button
                onClick={() => handleExportCSV('forecasts')}
                className="px-3 py-1 text-sm bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 flex items-center space-x-1 transition-colors border border-gray-600"
              >
                <Download className="h-4 w-4" />
                <span>CSV</span>
              </button>
            </div>
            <ForecastChart forecasts={forecasts} />
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-energy-power/30 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-100">Anomaly Detection</h2>
              <button
                onClick={() => handleExportCSV('anomalies')}
                className="px-3 py-1 text-sm bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 flex items-center space-x-1 transition-colors border border-gray-600"
              >
                <Download className="h-4 w-4" />
                <span>CSV</span>
              </button>
            </div>
            <AnomalyList anomalies={anomalies} />
          </div>
        </div>

        <div className="mt-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-primary-500/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-100">Consumption Heatmap</h2>
            <button
              onClick={handleExportPDF}
              className="px-4 py-2 bg-gradient-to-r from-primary-500 to-energy-electric text-white rounded-xl hover:from-primary-600 hover:to-energy-electric flex items-center space-x-2 shadow-md hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-200 transform hover:scale-105 border border-energy-electric/50"
            >
              <FileText className="h-4 w-4" />
              <span>Export PDF Report</span>
            </button>
          </div>
          <HeatmapChart forecasts={forecasts} />
        </div>
      </div>
    </div>
  )
}

