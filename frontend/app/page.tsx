import Link from 'next/link'
import { Zap, TrendingUp, AlertTriangle, BarChart3, MapPin, Cloud, ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navigation />

      <main className="container mx-auto px-6 py-16">
        <section className="text-center mb-20">
          <h1 className="text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-energy-electric via-energy-power to-energy-electric bg-clip-text text-transparent">
              UrbanWatts
            </span>
            <br />
            <span className="text-gray-100">Adaptive Urban Energy Forecasting</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Real-time energy consumption predictions and anomaly detection for smart cities.
            Leverage IoT sensors, weather data, and population patterns for intelligent energy management.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/dashboard"
              className="group px-8 py-4 bg-gradient-to-r from-primary-500 to-energy-electric text-white rounded-xl text-lg font-semibold hover:from-primary-600 hover:to-energy-electric transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transform hover:scale-105 flex items-center space-x-2 border border-energy-electric/50"
            >
              <span>Get Started</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-gray-800 text-energy-electric rounded-xl text-lg font-semibold border-2 border-energy-electric hover:bg-gray-700 transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transform hover:scale-105"
            >
              View Dashboard
            </Link>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-primary-500/30">
            <div className="p-3 bg-gradient-to-br from-primary-500/20 to-energy-electric/20 rounded-xl w-fit mb-4 border border-energy-electric/30">
              <TrendingUp className="h-8 w-8 text-energy-electric" />
            </div>
            <h3 className="text-2xl font-bold text-gray-100 mb-3">Energy Forecasting</h3>
            <p className="text-gray-300">
              Predict hourly and day-ahead energy consumption at neighborhood levels using advanced ML models.
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-energy-power/30">
            <div className="p-3 bg-gradient-to-br from-energy-power/20 to-energy-charge/20 rounded-xl w-fit mb-4 border border-energy-power/30">
              <AlertTriangle className="h-8 w-8 text-energy-power" />
            </div>
            <h3 className="text-2xl font-bold text-gray-100 mb-3">Anomaly Detection</h3>
            <p className="text-gray-300">
              Detect unusual spikes, drops, and patterns that may indicate faults or infrastructure issues.
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-primary-500/30">
            <div className="p-3 bg-gradient-to-br from-primary-500/20 to-energy-electric/20 rounded-xl w-fit mb-4 border border-energy-electric/30">
              <BarChart3 className="h-8 w-8 text-energy-electric" />
            </div>
            <h3 className="text-2xl font-bold text-gray-100 mb-3">Actionable Insights</h3>
            <p className="text-gray-300">
              Get automated reports with severity scoring and recommendations for maintenance and optimization.
            </p>
          </div>
        </section>

        <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-12 mb-20 border border-primary-500/30">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-energy-electric to-energy-power bg-clip-text text-transparent mb-8 text-center">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <MapPin className="h-6 w-6 text-energy-electric mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-100 mb-2">Multi-Source Data Integration</h3>
                <p className="text-gray-300">
                  Combine IoT smart meters, weather data, and population movement patterns for comprehensive analysis.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Cloud className="h-6 w-6 text-energy-electric mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-100 mb-2">Adaptive Modeling</h3>
                <p className="text-gray-300">
                  Models adapt to dynamic changes in urban behavior, weather patterns, and seasonal variations.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Zap className="h-6 w-6 text-energy-power mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-100 mb-2">Real-Time Processing</h3>
                <p className="text-gray-300">
                  Process and analyze data streams in real-time for immediate insights and alerts.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <BarChart3 className="h-6 w-6 text-energy-electric mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-100 mb-2">Visual Dashboard</h3>
                <p className="text-gray-300">
                  Interactive heatmaps, forecast graphs, and anomaly timelines for intuitive data exploration.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-4xl font-bold text-gray-100 mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Explore the dashboard and see how UrbanWatts can optimize your energy management.
          </p>
          <Link
            href="/dashboard"
            className="group inline-block px-10 py-4 bg-gradient-to-r from-primary-500 to-energy-electric text-white rounded-xl text-lg font-semibold hover:from-primary-600 hover:to-energy-electric transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transform hover:scale-105 flex items-center space-x-2 mx-auto w-fit border border-energy-electric/50"
          >
            <span>Launch Dashboard</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </section>
      </main>

      <footer className="container mx-auto px-6 py-8 border-t border-gray-700 mt-20">
        <div className="text-center text-gray-400">
          <p>&copy; 2024 UrbanWatts. Adaptive Urban Energy Forecasting & Anomaly Detection.</p>
        </div>
      </footer>
    </div>
  )
}

