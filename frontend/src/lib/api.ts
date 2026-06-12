import axios from 'axios'
import { PredictionData } from '@/types'

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'

export async function analyzeMatch(homeTeam: string, awayTeam: string): Promise<PredictionData> {
  const { data } = await axios.post<PredictionData>(`${BASE}/api/v1/predict`, {
    home_team: homeTeam,
    away_team: awayTeam,
  })
  return data
}
