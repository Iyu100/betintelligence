'use client'

import { useState } from 'react'
import { BetRecommendation, BettingRecos } from '@/types'
import { TrendingUp, Info, ChevronDown, ChevronUp } from 'lucide-react'

interface Props { betting: BettingRecos }

const COLUMNS = [
  {
    key:   'safe' as const,
    emoji: '🟢',
    label: 'Paris Sécurisés',
    sub:   'Confiance élevée',
    color: '#10b981',
    dimBg: 'rgba(16,185,129,0.07)',
    dimBorder: 'rgba(16,185,129,0.25)',
  },
  {
    key:   'balanced' as const,
    emoji: '🟡',
    label: 'Paris Équilibrés',
    sub:   'Risque modéré',
    color: '#f59e0b',
    dimBg: 'rgba(245,158,11,0.07)',
    dimBorder: 'rgba(245,158,11,0.25)',
  },
  {
    key:   'aggressive' as const,
    emoji: '🔴',
    label: 'Paris Agressifs',
    sub:   'Risque élevé',
    color: '#ef4444',
    dimBg: 'rgba(239,68,68,0.07)',
    dimBorder: 'rgba(239,68,68,0.25)',
  },
]

function levelColor(level: string): string {
  if (level === 'Excellent')        return '#10b981'
  if (level === 'Très intéressant') return '#4f8ef7'
  if (level === 'Intéressant')      return '#f59e0b'
  return '#8ba3c4'
}

function BetCard({ bet, accentColor }: { bet: BetRecommendation; accentColor: string }) {
  const [expanded, setExpanded] = useState(false)
  const evPos = bet.expected_value >= 0
  const edgePos = bet.edge >= 0

  return (
    <div className="rounded-xl overflow-hidden transition-all duration-200"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>

      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <p className="text-sm font-bold text-txt-100 leading-tight">{bet.name}</p>
            <p className="text-xs text-txt-700 mt-0.5">{bet.market}</p>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
            style={{ color: levelColor(bet.level), background: `${levelColor(bet.level)}18`, border: `1px solid ${levelColor(bet.level)}40` }}>
            {bet.level}
          </span>
        </div>

        {/* Odds + AI prob */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-txt-700 mb-0.5">Cote bookmaker</p>
            <p className="odds-value">{bet.bookmaker_odds.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-txt-700 mb-0.5">Probabilité IA</p>
            <p className="text-xl font-black" style={{ color: accentColor }}>{bet.ai_probability}%</p>
          </div>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-3 border-t border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        {[
          { label: 'Edge', value: `${edgePos ? '+' : ''}${bet.edge}%`, pos: edgePos },
          { label: 'EV', value: `${evPos ? '+' : ''}${bet.expected_value}%`, pos: evPos },
          { label: 'Kelly', value: `${bet.kelly}%`, pos: true },
        ].map(m => (
          <div key={m.label} className="flex flex-col items-center py-3 px-2"
            style={{ borderRight: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-[10px] text-txt-700 mb-1">{m.label}</p>
            <p className="text-sm font-bold" style={{ color: m.pos ? '#10b981' : '#ef4444' }}>{m.value}</p>
          </div>
        ))}
      </div>

      {/* Bk implied */}
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-xs text-txt-700">Prob. implicite bookmaker</span>
        <span className="text-xs font-semibold text-txt-400">{bet.bookmaker_probability}%</span>
      </div>

      {/* Explanation toggle */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-semibold transition-colors"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          color: 'var(--orange)',
          background: expanded ? 'rgba(255,92,26,0.05)' : 'transparent',
        }}>
        <div className="flex items-center gap-1.5">
          <Info size={12} /> Justification IA
        </div>
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {expanded && (
        <div className="px-4 pb-4 text-xs text-txt-400 leading-relaxed animate-fade-in"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px' }}>
          <TrendingUp size={12} className="inline mr-1.5" style={{ color: 'var(--orange)' }} />
          {bet.explanation}
        </div>
      )}
    </div>
  )
}

export default function BettingSection({ betting }: Props) {
  return (
    <div className="animate-fade-up delay-300">
      <p className="section-title mb-4">Paris Recommandés</p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {COLUMNS.map(col => (
          <div key={col.key} className="rounded-2xl overflow-hidden"
            style={{ border: `1px solid ${col.dimBorder}`, background: col.dimBg }}>
            {/* Column header */}
            <div className="px-5 py-4 flex items-center gap-3"
              style={{ borderBottom: `1px solid ${col.dimBorder}` }}>
              <span className="text-xl">{col.emoji}</span>
              <div>
                <p className="font-black text-base text-txt-100">{col.label}</p>
                <p className="text-xs text-txt-700">{col.sub}</p>
              </div>
              <div className="ml-auto rounded-full w-7 h-7 flex items-center justify-center text-xs font-black"
                style={{ background: col.dimBorder, color: col.color }}>
                {betting[col.key].length}
              </div>
            </div>

            {/* Bet cards */}
            <div className="p-4 space-y-3">
              {betting[col.key].map((bet, i) => (
                <BetCard key={i} bet={bet} accentColor={col.color} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
