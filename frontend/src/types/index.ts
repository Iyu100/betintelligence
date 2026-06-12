export interface BetRecommendation {
  name: string
  market: string
  ai_probability: number
  bookmaker_odds: number
  bookmaker_probability: number
  edge: number
  expected_value: number
  kelly: number
  level: string
  explanation: string
}

export interface MatchInfo {
  home_team: string
  away_team: string
  competition: string
  date: string
  stadium: string
}

export interface Probabilities {
  home_win: number
  draw: number
  away_win: number
  home_xg: number
  away_xg: number
  confidence: number
}

export interface ScorePrediction {
  score: string
  home_goals: number
  away_goals: number
  probability: number
}

export interface H2HRecord {
  date: string
  home_team: string
  away_team: string
  home_score: number
  away_score: number
}

export interface GoalsDist {
  scored: number[]
  conceded: number[]
}

export interface RadarData {
  attack: number
  defense: number
  possession: number
  passing: number
  pressing: number
  physicality: number
}

export interface Stats {
  home_form: string[]
  away_form: string[]
  h2h: H2HRecord[]
  home_goals_dist: GoalsDist
  away_goals_dist: GoalsDist
  home_radar: RadarData
  away_radar: RadarData
  home_avg_goals_scored: number
  away_avg_goals_scored: number
}

export interface BettingRecos {
  safe: BetRecommendation[]
  balanced: BetRecommendation[]
  aggressive: BetRecommendation[]
}

export interface PredictionData {
  match: MatchInfo
  probabilities: Probabilities
  top_scores: ScorePrediction[]
  betting: BettingRecos
  stats: Stats
}
