'use client'

import { useState } from 'react'
import MatchForm from '@/components/MatchForm'
import Dashboard from '@/components/Dashboard'
import { PredictionData } from '@/types'
import { analyzeMatch } from '@/lib/api'

export default function Home() {
  const [data, setData]       = useState<PredictionData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const handleAnalyze = async (home: string, away: string) => {
    setLoading(true)
    setError(null)
    try {
      const result = await analyzeMatch(home, away)
      setData(result)
    } catch (e: any) {
      const msg = e?.response?.data?.detail ?? e?.message ?? 'Erreur inconnue'
      setError(`Erreur lors de l'analyse : ${msg}. Vérifiez que le serveur backend est actif sur le port 8000.`)
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    setData(null)
    setError(null)
  }

  if (data) return <Dashboard data={data} onBack={handleBack} />

  return <MatchForm onAnalyze={handleAnalyze} loading={loading} error={error} />
}
