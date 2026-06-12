'use client'

import { ScorePrediction } from '@/types'

interface Props { scores: ScorePrediction[] }

const MEDALS = ['🥇', '🥈', '🥉']

export default function ScoreGrid({ scores }: Props) {
  const max = scores[0]?.probability ?? 1

  return (
    <div className="animate-fade-up delay-200">
      <p className="section-title mb-4">Top 10 Scores les plus probables</p>
      <div className="card p-6">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {scores.map((s, i) => (
            <ScoreCard key={s.score} score={s} rank={i} maxProb={max} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ScoreCard({ score, rank, maxProb }: { score: ScorePrediction; rank: number; maxProb: number }) {
  const pct = (score.probability / maxProb) * 100
  const isTop = rank < 3

  return (
    <div className="group relative rounded-xl p-4 cursor-default transition-all duration-200 hover:scale-105"
      style={{
        background: isTop
          ? 'linear-gradient(135deg, rgba(255,92,26,0.15), rgba(255,92,26,0.05))'
          : 'rgba(255,255,255,0.03)',
        border: isTop
          ? '1px solid rgba(255,92,26,0.3)'
          : '1px solid rgba(255,255,255,0.07)',
      }}>

      {/* Rank */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-lg leading-none">{rank < 3 ? MEDALS[rank] : <span className="text-xs text-txt-700 font-bold">#{rank + 1}</span>}</span>
        <span className="text-xs font-bold" style={{ color: isTop ? 'var(--orange)' : '#8ba3c4' }}>
          {score.probability}%
        </span>
      </div>

      {/* Score */}
      <div className="text-2xl font-black text-center my-2 text-txt-100">{score.score}</div>

      {/* Bar */}
      <div className="progress-track mt-2" style={{ height: '4px' }}>
        <div className="progress-bar"
          style={{
            width: `${pct}%`,
            background: isTop
              ? 'linear-gradient(90deg, #ff5c1a, #ff8c5a)'
              : 'rgba(139,163,196,0.5)',
            transition: 'width 1.2s cubic-bezier(0.22,1,0.36,1)',
          }} />
      </div>
    </div>
  )
}
