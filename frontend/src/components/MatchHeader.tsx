'use client'

import { MapPin, Calendar, Trophy } from 'lucide-react'
import { MatchInfo, Probabilities } from '@/types'

interface Props {
  match: MatchInfo
  probs: Probabilities
}

function TeamLogo({ name, size = 80 }: { name: string; size?: number }) {
  const initials = name.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2)
  const hue = (name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) * 37) % 360

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="rounded-2xl flex items-center justify-center font-black text-white shadow-lg"
        style={{
          width: size, height: size,
          background: `linear-gradient(135deg, hsl(${hue},60%,35%), hsl(${(hue+40)%360},70%,25%))`,
          border: '2px solid rgba(255,255,255,0.12)',
          fontSize: size * 0.3,
          boxShadow: `0 8px 32px hsl(${hue},60%,20%,0.5)`,
        }}>
        {initials}
      </div>
    </div>
  )
}

export default function MatchHeader({ match, probs }: Props) {
  return (
    <div className="card animate-fade-up p-8">
      {/* Competition badge */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full"
          style={{ background: 'rgba(255,92,26,0.1)', border: '1px solid rgba(255,92,26,0.25)' }}>
          <Trophy size={12} style={{ color: 'var(--orange)' }} />
          <span className="text-xs font-semibold" style={{ color: 'var(--orange)' }}>{match.competition}</span>
        </div>
      </div>

      {/* Teams */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Home */}
        <div className="flex flex-col items-center gap-3">
          <TeamLogo name={match.home_team} size={80} />
          <div className="text-center">
            <p className="font-black text-xl text-txt-100 leading-tight">{match.home_team}</p>
            <p className="text-xs text-txt-700 mt-0.5">Domicile</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-txt-400">xG :</span>
            <span className="text-sm font-bold" style={{ color: 'var(--orange)' }}>{probs.home_xg}</span>
          </div>
        </div>

        {/* Center */}
        <div className="flex flex-col items-center gap-3 px-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#4a6380' }}>
            VS
          </div>
          <div className="text-center space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-txt-700">
              <Calendar size={11} /> <span>{match.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-txt-700">
              <MapPin size={11} /> <span className="max-w-[140px] truncate">{match.stadium}</span>
            </div>
          </div>
          <div className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#10b981' }}>
            Confiance {probs.confidence}%
          </div>
        </div>

        {/* Away */}
        <div className="flex flex-col items-center gap-3">
          <TeamLogo name={match.away_team} size={80} />
          <div className="text-center">
            <p className="font-black text-xl text-txt-100 leading-tight">{match.away_team}</p>
            <p className="text-xs text-txt-700 mt-0.5">Extérieur</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-txt-400">xG :</span>
            <span className="text-sm font-bold" style={{ color: 'var(--blue-acc)' }}>{probs.away_xg}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
