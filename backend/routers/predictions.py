from fastapi import APIRouter, HTTPException
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from models.schemas import MatchRequest, PredictionResponse
from services.predictor import predict_match

router = APIRouter()


@router.post("/predict", response_model=PredictionResponse)
async def predict(request: MatchRequest):
    home = request.home_team.strip()
    away = request.away_team.strip()

    if not home or not away:
        raise HTTPException(status_code=400, detail="Les deux équipes sont requises.")
    if home.lower() == away.lower():
        raise HTTPException(status_code=400, detail="Les deux équipes doivent être différentes.")

    return predict_match(home, away)
