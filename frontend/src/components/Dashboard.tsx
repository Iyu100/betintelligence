'use client'

import { PredictionData } from '@/types'
import MatchHeader from './MatchHeader'
import ProbabilitySection from './ProbabilitySection'
import ScoreGrid from './ScoreGrid'
import BettingSection from './BettingSection'
import StatsSection from './StatsSection'
import { ArrowLeft, RefreshCw } from 'lucide-react'

interface Props {
  data: PredictionData
  onBack: () => void
}

export default function Dashboard({ data, onBack }: Props) {
  const { match, probabilities, top_scores, betting, stats } = data

  return (
    <div className="min-h-screen bg-brand-900 bg-mesh">
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-60 -left-60 w-[700px] h-[700px] rounded-full opacity-50"
          style={{ background: 'radial-gradient(circle, rgba(255,92,26,0.08) 0%, transparent 70%)' }} />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-50"
          style={{ background: 'radial-gradient(circle, rgba(79,142,247,0.07) 0%, transparent 70%)' }} />
      </div>

      {/* Nav */}
      <nav className="nav-blur sticky top-0 z-50 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack}
              className="flex items-center gap-2 text-sm font-semibold text-txt-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5">
              <ArrowLeft size={16} /> Retour
            </button>
            <div className="w-px h-5 bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black"
                style={{ background: 'linear-gradient(135deg, #ff5c1a, #e04515)' }}>⚽</div>
              <span className="font-black text-lg tracking-tight">
                BET<span style={{ color: 'var(--orange)' }}>INTELLIGENCE</span>
              </span>
            </div>
          </div>
          <button onClick={onBack}
            className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl transition-all"
            style={{ background: 'rgba(255,92,26,0.1)', border: '1px solid rgba(255,92,26,0.25)', color: 'var(--orange)' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,92,26,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,92,26,0.1)')}>
            <RefreshCw size={12} /> Nouvelle analyse
          </button>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 relative z-10">

        {/* Quick stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-up">
          {[
            { label: 'Équipe favorite',  value: probabilities.home_win >= probabilities.away_win ? match.home_team : match.away_team, color: 'var(--orange)' },
            { label: 'Prob. favorite',   value: `${Math.max(probabilities.home_win, probabilities.away_win)}%`, color: 'var(--orange)' },
            { label: 'Total xG prévu',   value: `${(probabilities.home_xg + probabilities.away_xg).toFixed(1)} buts`, color: 'var(--blue-acc)' },
            { label: 'Niveau de confiance', value: `${probabilities.confidence}%`, color: '#10b981' },
          ].map((s, i) => (
            <div key={i} className="card px-4 py-3.5">
              <p className="section-title mb-1">{s.label}</p>
              <p className="font-black text-lg truncate" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Match header */}
        <MatchHeader match={match} probs={probabilities} />

        {/* 2-col: Probabilities + Scores */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProbabilitySection probs={probabilities} homeTeam={match.home_team} awayTeam={match.away_team} />
          <ScoreGrid scores={top_scores} />
        </div>

        {/* Betting */}
        <BettingSection betting={betting} />

        {/* Stats */}
        <StatsSection stats={stats} homeTeam={match.home_team} awayTeam={match.away_team} />

        {/* Footer disclaimer */}
        <div className="text-center py-6">
          <p className="text-xs text-txt-700 max-w-lg mx-auto leading-relaxed">
            BetIntelligence est un outil d'aide à la décision basé sur des modèles statistiques.
            Les résultats ne constituent pas des conseils financiers. Pariez de manière responsable.
            18+ · <span style={{ color: 'var(--orange)' }}>joueurs-info-service.fr · 09 74 75 13 13</span>
          </p>
        </div>
      </main>
    </div>
  )
}
