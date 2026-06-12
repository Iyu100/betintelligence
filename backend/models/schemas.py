from pydantic import BaseModel
from typing import List


class MatchRequest(BaseModel):
    home_team: str
    away_team: str


class BetRecommendation(BaseModel):
    name: str
    market: str
    ai_probability: float
    bookmaker_odds: float
    bookmaker_probability: float
    edge: float
    expected_value: float
    kelly: float
    level: str
    explanation: str


class MatchInfo(BaseModel):
    home_team: str
    away_team: str
    competition: str
    date: str
    stadium: str


class Probabilities(BaseModel):
    home_win: float
    draw: float
    away_win: float
    home_xg: float
    away_xg: float
    confidence: int


class ScorePrediction(BaseModel):
    score: str
    home_goals: int
    away_goals: int
    probability: float


class H2HRecord(BaseModel):
    date: str
    home_team: str
    away_team: str
    home_score: int
    away_score: int


class GoalsDist(BaseModel):
    scored: List[int]
    conceded: List[int]


class RadarData(BaseModel):
    attack: float
    defense: float
    possession: float
    passing: float
    pressing: float
    physicality: float


class BettingRecos(BaseModel):
    safe: List[BetRecommendation]
    balanced: List[BetRecommendation]
    aggressive: List[BetRecommendation]


class Stats(BaseModel):
    home_form: List[str]
    away_form: List[str]
    h2h: List[H2HRecord]
    home_goals_dist: GoalsDist
    away_goals_dist: GoalsDist
    home_radar: RadarData
    away_radar: RadarData
    home_avg_goals_scored: float
    away_avg_goals_scored: float


class PredictionResponse(BaseModel):
    match: MatchInfo
    probabilities: Probabilities
    top_scores: List[ScorePrediction]
    betting: BettingRecos
    stats: Stats
