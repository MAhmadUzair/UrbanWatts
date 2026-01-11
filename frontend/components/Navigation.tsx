'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Zap, LayoutDashboard, Home } from 'lucide-react'

export default function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="bg-gray-900/80 backdrop-blur-md shadow-lg border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-to-br from-primary-500 to-energy-electric rounded-lg group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-energy-electric to-energy-power bg-clip-text text-transparent">
              UrbanWatts
            </span>
          </Link>
          
          <div className="flex items-center space-x-1 bg-gray-800 rounded-lg p-1 border border-gray-700">
            <Link
              href="/"
              className={`px-4 py-2 rounded-md flex items-center space-x-2 transition-all duration-200 ${
                isActive('/')
                  ? 'bg-gray-700 text-energy-electric shadow-md border border-energy-electric/30'
                  : 'text-gray-400 hover:text-energy-electric'
              }`}
            >
              <Home className="h-4 w-4" />
              <span className="font-medium">Home</span>
            </Link>
            <Link
              href="/dashboard"
              className={`px-4 py-2 rounded-md flex items-center space-x-2 transition-all duration-200 ${
                isActive('/dashboard')
                  ? 'bg-gray-700 text-energy-electric shadow-md border border-energy-electric/30'
                  : 'text-gray-400 hover:text-energy-electric'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span className="font-medium">Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

