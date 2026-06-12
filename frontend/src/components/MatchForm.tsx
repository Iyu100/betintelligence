'use client'

import { useState, FormEvent } from 'react'
import { Search, Zap, BarChart2, Target, Brain, Shield } from 'lucide-react'

interface Props {
  onAnalyze: (home: string, away: string) => void
  loading: boolean
  error: string | null
}

const SUGGESTIONS = [
  'PSG', 'Real Madrid', 'Barcelona', 'Manchester City', 'Bayern Munich',
  'Liverpool', 'Chelsea', 'Juventus', 'AC Milan', 'Inter Milan',
  'Marseille', 'Lyon', 'Arsenal', 'Atletico Madrid', 'Borussia Dortmund',
]

export default function MatchForm({ onAnalyze, loading, error }: Props) {
  const [home, setHome] = useState('')
  const [away, setAway] = useState('')
  const [focusedField, setFocusedField] = useState<'home' | 'away' | null>(null)

  const filteredSuggestions = (val: string) =>
    val.length >= 2
      ? SUGGESTIONS.filter(s => s.toLowerCase().startsWith(val.toLowerCase()) && s.toLowerCase() !== val.toLowerCase()).slice(0, 5)
      : []

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!home.trim() || !away.trim()) return
    onAnalyze(home.trim(), away.trim())
  }

  const features = [
    { icon: <Brain size={16} />,    label: 'IA Multi-modèles',       desc: 'Poisson + ML Ensemble' },
    { icon: <BarChart2 size={16} />, label: 'Analyse complète',        desc: 'xG, Probabilités, Scores' },
    { icon: <Target size={16} />,    label: 'Value Betting',           desc: 'Edge & Expected Value' },
    { icon: <Zap size={16} />,       label: 'Kelly Criterion',         desc: 'Gestion optimale de mise' },
    { icon: <Shield size={16} />,    label: 'Paris sécurisés',         desc: 'Recommandations graduées' },
  ]

  return (
    <div className="min-h-screen bg-brand-900 bg-mesh flex flex-col">
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full animate-orb-pulse"
          style={{ background: 'radial-gradient(circle, rgba(255,92,26,0.12) 0%, transparent 70%)' }} />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full animate-orb-pulse"
          style={{ background: 'radial-gradient(circle, rgba(79,142,247,0.10) 0%, transparent 70%)', animationDelay: '3s' }} />
      </div>

      {/* Nav */}
      <nav className="nav-blur sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-black"
              style={{ background: 'linear-gradient(135deg, #ff5c1a, #e04515)' }}>⚽</div>
            <span className="font-black text-xl tracking-tight">
              BET<span style={{ color: 'var(--orange)' }}>INTELLIGENCE</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge-green hidden sm:inline-block">BETA</span>
            <span className="text-xs text-txt-700 hidden sm:block">v1.0 · Modèle Poisson IA</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10">
        <div className="w-full max-w-2xl animate-fade-up">

          {/* Hero title */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-xs font-semibold"
              style={{ background: 'rgba(255,92,26,0.1)', border: '1px solid rgba(255,92,26,0.25)', color: 'var(--orange)' }}>
              <Zap size={12} /> Analyse IA en temps réel · Distribution de Poisson
            </div>
            <h1 className="text-5xl sm:text-6xl font-black tracking-tight mb-4 leading-none">
              Analysez vos<br />
              <span style={{ background: 'linear-gradient(135deg, #ff5c1a, #ff8c5a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                paris sportifs
              </span>
            </h1>
            <p className="text-txt-400 text-lg max-w-md mx-auto leading-relaxed">
              Probabilités IA, scores probables, value bets et Kelly Criterion pour chaque match.
            </p>
          </div>

          {/* Form card */}
          <form onSubmit={handleSubmit}>
            <div className="card-glow p-8">
              <p className="section-title mb-6">Sélectionner les équipes</p>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-start mb-6">

                {/* Home team */}
                <div className="relative">
                  <label className="block text-xs font-semibold text-txt-400 mb-2 flex items-center gap-1.5">
                    <span className="text-base">🏠</span> Équipe Domicile
                  </label>
                  <input
                    className="input-field px-4 py-3.5"
                    placeholder="ex: PSG"
                    value={home}
                    onChange={e => setHome(e.target.value)}
                    onFocus={() => setFocusedField('home')}
                    onBlur={() => setTimeout(() => setFocusedField(null), 150)}
                    disabled={loading}
                    autoComplete="off"
                  />
                  {focusedField === 'home' && filteredSuggestions(home).length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 z-50 rounded-xl overflow-hidden"
                      style={{ background: '#0f1c32', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                      {filteredSuggestions(home).map(s => (
                        <button key={s} type="button" onMouseDown={() => setHome(s)}
                          className="w-full text-left px-4 py-2.5 text-sm text-txt-400 hover:text-white transition-colors"
                          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,92,26,0.08)')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* VS badge */}
                <div className="flex items-end justify-center pb-3.5 sm:pb-0 sm:items-center sm:mt-7">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black text-txt-700"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    VS
                  </div>
                </div>

                {/* Away team */}
                <div className="relative">
                  <label className="block text-xs font-semibold text-txt-400 mb-2 flex items-center gap-1.5">
                    <span className="text-base">✈️</span> Équipe Extérieur
                  </label>
                  <input
                    className="input-field px-4 py-3.5"
                    placeholder="ex: Real Madrid"
                    value={away}
                    onChange={e => setAway(e.target.value)}
                    onFocus={() => setFocusedField('away')}
                    onBlur={() => setTimeout(() => setFocusedField(null), 150)}
                    disabled={loading}
                    autoComplete="off"
                  />
                  {focusedField === 'away' && filteredSuggestions(away).length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 z-50 rounded-xl overflow-hidden"
                      style={{ background: '#0f1c32', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                      {filteredSuggestions(away).map(s => (
                        <button key={s} type="button" onMouseDown={() => setAway(s)}
                          className="w-full text-left px-4 py-2.5 text-sm text-txt-400 hover:text-white transition-colors"
                          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,92,26,0.08)')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {error && (
                <div className="mb-4 px-4 py-3 rounded-xl text-sm"
                  style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444' }}>
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary w-full py-4 flex items-center justify-center gap-3 text-base"
                disabled={loading || !home.trim() || !away.trim()}>
                {loading ? (
                  <>
                    <span className="inline-block w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Analyse en cours…
                  </>
                ) : (
                  <>
                    <Search size={18} />
                    Analyser le match
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Features */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-8 animate-fade-up delay-200">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ color: 'var(--orange)' }}>{f.icon}</div>
                <p className="text-xs font-semibold text-txt-100 leading-tight">{f.label}</p>
                <p className="text-[10px] text-txt-700 leading-tight">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 px-4 text-xs text-txt-700 relative z-10">
        BetIntelligence · Analyse statistique uniquement · Paris responsables
      </footer>
    </div>
  )
}
