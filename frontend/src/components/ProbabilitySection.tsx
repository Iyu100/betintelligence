'use client'

import { useEffect, useRef, useState } from 'react'
import { Probabilities } from '@/types'

interface Props { probs: Probabilities; homeTeam: string; awayTeam: string }

function CircleGauge({ value, color, label }: { value: number; color: string; label: string }) {
  const [display, setDisplay] = useState(0)
  const r = 52
  const circ = 2 * Math.PI * r
  const strokeDash = circ - (display / 100) * circ

  useEffect(() => {
    const start = Date.now()
    const duration = 1400
    const raf = requestAnimationFrame(function tick() {
      const t = Math.min(1, (Date.now() - start) / duration)
      const ease = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(value * ease))
      if (t < 1) requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [value])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg width="130" height="130" viewBox="0 0 120 120">
          {/* Track */}
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10"/>
          {/* Progress */}
          <circle
            cx="60" cy="60" r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={strokeDash}
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dashoffset 0.05s', filter: `drop-shadow(0 0 6px ${color}88)` }}
          />
          {/* Center text */}
          <text x="60" y="56" textAnchor="middle" fill="white" fontSize="22" fontWeight="900" fontFamily="Inter">
            {display}%
          </text>
          <text x="60" y="73" textAnchor="middle" fill="#4a6380" fontSize="10" fontFamily="Inter">
            probabilité
          </text>
        </svg>
      </div>
      <p className="text-sm font-bold text-txt-400 text-center">{label}</p>
    </div>
  )
}

function ProgressBar({ value, color, label, delay }: { value: number; color: string; label: string; delay: number }) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (barRef.current) barRef.current.style.width = `${value}%`
    }, delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return (
    <div className="flex items-center gap-4">
      <span className="text-xs text-txt-400 w-24 flex-shrink-0 truncate">{label}</span>
      <div className="flex-1 progress-track">
        <div ref={barRef} className="progress-bar" style={{ background: color }} />
      </div>
      <span className="text-sm font-bold w-12 text-right" style={{ color }}>{value}%</span>
    </div>
  )
}

export default function ProbabilitySection({ probs, homeTeam, awayTeam }: Props) {
  const items = [
    { value: probs.home_win, color: '#ff5c1a', label: `Victoire ${homeTeam}` },
    { value: probs.draw,     color: '#8ba3c4', label: 'Match Nul' },
    { value: probs.away_win, color: '#4f8ef7', label: `Victoire ${awayTeam}` },
  ]

  return (
    <div className="animate-fade-up delay-100">
      <p className="section-title mb-4">Probabilités IA</p>
      <div className="card p-6">
        {/* Gauges */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {items.map(item => (
            <CircleGauge key={item.label} value={item.value} color={item.color} label={item.label} />
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '20px' }} />

        {/* Progress bars */}
        <div className="space-y-4">
          {items.map((item, i) => (
            <ProgressBar key={item.label} value={item.value} color={item.color} label={item.label} delay={600 + i * 150} />
          ))}
        </div>

        {/* xG summary */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl p-4 text-center"
            style={{ background: 'rgba(255,92,26,0.08)', border: '1px solid rgba(255,92,26,0.2)' }}>
            <p className="section-title mb-1">xG Domicile</p>
            <p className="text-3xl font-black" style={{ color: 'var(--orange)' }}>{probs.home_xg}</p>
          </div>
          <div className="rounded-xl p-4 text-center"
            style={{ background: 'rgba(79,142,247,0.08)', border: '1px solid rgba(79,142,247,0.2)' }}>
            <p className="section-title mb-1">xG Extérieur</p>
            <p className="text-3xl font-black" style={{ color: 'var(--blue-acc)' }}>{probs.away_xg}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
