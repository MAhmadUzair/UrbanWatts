'use client'

import { Zap } from 'lucide-react'

export default function EnergyFlowAnimation() {
  const helixCount = 2
  const particlesPerHelix = 12
  const amplitude = 50

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(helixCount)].map((_, helixIndex) => {
        const baseY = 50 + (helixIndex - 0.5) * 8
        
        return (
          <div key={`helix-${helixIndex}`} className="absolute inset-0">
            {[...Array(particlesPerHelix)].map((_, particleIndex) => {
              const delay = particleIndex * 0.3
              const duration = 6 + helixIndex * 0.3
              
              return (
                <div key={`particle-${helixIndex}-${particleIndex}`}>
                  <div
                    className="absolute"
                    style={{
                      animation: `dnaFlow${helixIndex} ${duration}s linear infinite`,
                      animationDelay: `${delay}s`,
                      opacity: 0,
                    }}
                  >
                    <Zap
                      className={`h-6 w-6 ${
                        particleIndex % 2 === 0
                          ? 'text-energy-electric drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]'
                          : 'text-energy-power drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]'
                      }`}
                      style={{
                        filter: 'drop-shadow(0 0 8px currentColor)',
                      }}
                    />
                  </div>
                  <div
                    className="absolute"
                    style={{
                      animation: `dnaFlow${helixIndex}Reverse ${duration}s linear infinite`,
                      animationDelay: `${delay + 0.5}s`,
                      opacity: 0,
                    }}
                  >
                    <Zap
                      className={`h-6 w-6 ${
                        particleIndex % 2 === 0
                          ? 'text-energy-power drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]'
                          : 'text-energy-electric drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]'
                      }`}
                      style={{
                        filter: 'drop-shadow(0 0 8px currentColor)',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )
      })}
      
      <style jsx>{`
        @keyframes dnaFlow0 {
          0% {
            left: -5%;
            top: ${50 - 0 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(0deg);
          }
          10% {
            opacity: 1;
          }
          25% {
            left: 25%;
            top: ${50 - 0 * 8 - 50}%;
            transform: translateY(0) rotate(90deg);
          }
          50% {
            left: 50%;
            top: ${50 - 0 * 8}%;
            transform: translateY(0) rotate(180deg);
          }
          75% {
            left: 75%;
            top: ${50 - 0 * 8 - 50}%;
            transform: translateY(0) rotate(270deg);
          }
          90% {
            opacity: 1;
          }
          100% {
            left: 105%;
            top: ${50 - 0 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(360deg);
          }
        }
        
        @keyframes dnaFlow0Reverse {
          0% {
            left: -5%;
            top: ${50 - 0 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(0deg);
          }
          10% {
            opacity: 1;
          }
          25% {
            left: 25%;
            top: ${50 - 0 * 8 + 50}%;
            transform: translateY(0) rotate(-90deg);
          }
          50% {
            left: 50%;
            top: ${50 - 0 * 8}%;
            transform: translateY(0) rotate(-180deg);
          }
          75% {
            left: 75%;
            top: ${50 - 0 * 8 + 50}%;
            transform: translateY(0) rotate(-270deg);
          }
          90% {
            opacity: 1;
          }
          100% {
            left: 105%;
            top: ${50 - 0 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(-360deg);
          }
        }
        
        @keyframes dnaFlow1 {
          0% {
            left: -5%;
            top: ${50 + 1 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(0deg);
          }
          10% {
            opacity: 1;
          }
          25% {
            left: 25%;
            top: ${50 + 1 * 8 - 50}%;
            transform: translateY(0) rotate(90deg);
          }
          50% {
            left: 50%;
            top: ${50 + 1 * 8}%;
            transform: translateY(0) rotate(180deg);
          }
          75% {
            left: 75%;
            top: ${50 + 1 * 8 - 50}%;
            transform: translateY(0) rotate(270deg);
          }
          90% {
            opacity: 1;
          }
          100% {
            left: 105%;
            top: ${50 + 1 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(360deg);
          }
        }
        
        @keyframes dnaFlow1Reverse {
          0% {
            left: -5%;
            top: ${50 + 1 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(0deg);
          }
          10% {
            opacity: 1;
          }
          25% {
            left: 25%;
            top: ${50 + 1 * 8 + 50}%;
            transform: translateY(0) rotate(-90deg);
          }
          50% {
            left: 50%;
            top: ${50 + 1 * 8}%;
            transform: translateY(0) rotate(-180deg);
          }
          75% {
            left: 75%;
            top: ${50 + 1 * 8 + 50}%;
            transform: translateY(0) rotate(-270deg);
          }
          90% {
            opacity: 1;
          }
          100% {
            left: 105%;
            top: ${50 + 1 * 8}%;
            opacity: 0;
            transform: translateY(0) rotate(-360deg);
          }
        }
      `}</style>
      
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-energy-electric rounded-full opacity-10 animate-energy-pulse blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-energy-power rounded-full opacity-15 animate-energy-pulse blur-2xl" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  )
}

