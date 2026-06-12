'use client'

import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts'
import { Stats } from '@/types'

interface Props { stats: Stats; homeTeam: string; awayTeam: string }

function FormBadge({ result }: { result: string }) {
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-black form-${result}`}>
      {result}
    </div>
  )
}

function FormBlock({ team, form }: { team: string; form: string[] }) {
  const pts = form.reduce((s, r) => s + (r === 'V' ? 3 : r === 'N' ? 1 : 0), 0)
  return (
    <div>
      <p className="text-xs font-semibold text-txt-400 mb-2 truncate">{team}</p>
      <div className="flex gap-1.5 mb-2">
        {form.map((r, i) => <FormBadge key={i} result={r} />)}
      </div>
      <p className="text-xs text-txt-700">{pts} pts sur les 5 derniers matchs</p>
    </div>
  )
}

export default function StatsSection({ stats, homeTeam, awayTeam }: Props) {
  // Radar data
  const radarData = [
    { subject: 'Attaque',      [homeTeam]: stats.home_radar.attack,      [awayTeam]: stats.away_radar.attack },
    { subject: 'Défense',      [homeTeam]: stats.home_radar.defense,     [awayTeam]: stats.away_radar.defense },
    { subject: 'Possession',   [homeTeam]: stats.home_radar.possession,  [awayTeam]: stats.away_radar.possession },
    { subject: 'Passes',       [homeTeam]: stats.home_radar.passing,     [awayTeam]: stats.away_radar.passing },
    { subject: 'Pressing',     [homeTeam]: stats.home_radar.pressing,    [awayTeam]: stats.away_radar.pressing },
    { subject: 'Physique',     [homeTeam]: stats.home_radar.physicality, [awayTeam]: stats.away_radar.physicality },
  ]

  // Goals distribution
  const goalsData = [0, 1, 2, 3, 4, '5+'].map((g, i) => ({
    goals: String(g),
    [homeTeam]: stats.home_goals_dist.scored[i]   ?? 0,
    [awayTeam]: stats.away_goals_dist.scored[i]   ?? 0,
  }))

  // H2H
  const h2h = stats.h2h

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null
    return (
      <div className="rounded-xl px-3 py-2 text-xs"
        style={{ background: '#0f1c32', border: '1px solid rgba(255,255,255,0.1)' }}>
        <p className="font-bold text-txt-100 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.color }}>{p.dataKey}: {p.value}</p>
        ))}
      </div>
    )
  }

  return (
    <div className="animate-fade-up delay-400">
      <p className="section-title mb-4">Statistiques Avancées</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Form */}
        <div className="card p-6">
          <p className="text-sm font-bold text-txt-100 mb-5">Forme récente (5 derniers matchs)</p>
          <div className="space-y-5">
            <FormBlock team={homeTeam} form={stats.home_form} />
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }} />
            <FormBlock team={awayTeam} form={stats.away_form} />
          </div>
        </div>

        {/* H2H */}
        <div className="card p-6">
          <p className="text-sm font-bold text-txt-100 mb-5">Historique des confrontations</p>
          <div className="space-y-2">
            {h2h.map((r, i) => {
              const hWin = r.home_score > r.away_score
              const aWin = r.away_score > r.home_score
              return (
                <div key={i} className="flex items-center gap-3 py-2 px-3 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <span className="text-xs text-txt-700 w-20 flex-shrink-0">{r.date}</span>
                  <span className="flex-1 text-xs text-right font-semibold truncate"
                    style={{ color: hWin ? '#10b981' : '#8ba3c4' }}>{r.home_team}</span>
                  <span className="text-base font-black px-3"
                    style={{ color: hWin ? '#10b981' : aWin ? '#ef4444' : '#8ba3c4' }}>
                    {r.home_score} - {r.away_score}
                  </span>
                  <span className="flex-1 text-xs font-semibold truncate"
                    style={{ color: aWin ? '#10b981' : '#8ba3c4' }}>{r.away_team}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Radar */}
        <div className="card p-6">
          <p className="text-sm font-bold text-txt-100 mb-4">Comparaison Offensif / Défensif</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#4a6380', fontSize: 11 }} />
              <Radar name={homeTeam} dataKey={homeTeam} stroke="#ff5c1a" fill="#ff5c1a" fillOpacity={0.18} strokeWidth={2} />
              <Radar name={awayTeam} dataKey={awayTeam} stroke="#4f8ef7" fill="#4f8ef7" fillOpacity={0.18} strokeWidth={2} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#8ba3c4' }} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Goal distribution */}
        <div className="card p-6">
          <p className="text-sm font-bold text-txt-100 mb-4">Répartition des buts marqués</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={goalsData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="goals" tick={{ fill: '#4a6380', fontSize: 11 }} label={{ value: 'Buts / match', position: 'insideBottom', offset: -2, fill: '#4a6380', fontSize: 10 }} />
              <YAxis tick={{ fill: '#4a6380', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#8ba3c4' }} />
              <Bar dataKey={homeTeam} fill="#ff5c1a" radius={[4, 4, 0, 0]} opacity={0.85} />
              <Bar dataKey={awayTeam} fill="#4f8ef7" radius={[4, 4, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  )
}
