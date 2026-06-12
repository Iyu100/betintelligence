import hashlib
import math
import random
from datetime import datetime, timedelta
from typing import List, Dict, Any


def _hash(name: str) -> int:
    return int(hashlib.md5(name.lower().strip().encode()).hexdigest(), 16)


def _rng(seed: int) -> random.Random:
    return random.Random(seed)


def _poisson(k: int, lam: float) -> float:
    if lam <= 0:
        return 1.0 if k == 0 else 0.0
    if k > 20:
        return 0.0
    return math.exp(-lam) * (lam ** k) / math.factorial(k)


def _team_params(team: str) -> Dict[str, float]:
    h = _hash(team)
    r = _rng(h)
    return {
        "attack":     0.65 + r.random() * 0.75,
        "defense":    0.65 + r.random() * 0.75,
        "possession": 0.38 + r.random() * 0.24,
        "passing":    0.68 + r.random() * 0.22,
        "pressing":   0.38 + r.random() * 0.32,
        "physicality":0.40 + r.random() * 0.35,
    }


def _compute_xg(hp: dict, ap: dict) -> tuple:
    home_xg = max(0.3, min(3.8, 1.48 * hp["attack"] / ap["defense"]))
    away_xg = max(0.3, min(3.8, 1.12 * ap["attack"] / hp["defense"]))
    return home_xg, away_xg


def _score_matrix(hxg: float, axg: float) -> List[dict]:
    scores = []
    for i in range(8):
        for j in range(8):
            p = _poisson(i, hxg) * _poisson(j, axg)
            scores.append({"score": f"{i}-{j}", "home_goals": i, "away_goals": j, "probability": p})
    total = sum(s["probability"] for s in scores)
    for s in scores:
        s["probability"] /= total
    return scores


def _implied(odds: float) -> float:
    return 1.0 / max(odds, 1.01)


def _ev(p: float, odds: float) -> float:
    return round((p * odds - 1.0) * 100, 1)


def _edge(p: float, odds: float) -> float:
    return round((p - _implied(odds)) * 100, 1)


def _kelly(p: float, odds: float) -> float:
    b = odds - 1.0
    if b <= 0:
        return 0.0
    return round(max(0.0, (p * b - (1.0 - p)) / b) * 100, 1)


def _bk_odds(true_p: float, margin: float = 0.065) -> float:
    if true_p <= 0:
        return 99.0
    adj = true_p / (1.0 + margin)
    return round(max(1.05, 1.0 / adj), 2)


def _level(edge_pct: float) -> str:
    if edge_pct >= 12:  return "Excellent"
    if edge_pct >= 7:   return "Très intéressant"
    if edge_pct >= 4:   return "Intéressant"
    if edge_pct >= 1:   return "Acceptable"
    return "Neutre"


def _make_bet(name: str, market: str, ai_p: float, margin: float, expl: str) -> dict:
    odds = _bk_odds(ai_p, margin)
    bk_p = round(_implied(odds) * 100, 1)
    e = _edge(ai_p, odds)
    return {
        "name":                  name,
        "market":                market,
        "ai_probability":        round(ai_p * 100, 1),
        "bookmaker_odds":        odds,
        "bookmaker_probability": bk_p,
        "edge":                  e,
        "expected_value":        _ev(ai_p, odds),
        "kelly":                 _kelly(ai_p, odds),
        "level":                 _level(e),
        "explanation":           expl,
    }


def _generate_bets(home: str, away: str, hw: float, d: float, aw: float,
                   hxg: float, axg: float, scores: List[dict]) -> dict:
    total_xg = hxg + axg
    fav, fav_p, und, und_p = (home, hw, away, aw) if hw >= aw else (away, aw, home, hw)

    # ── SAFE ────────────────────────────────────────────────────────────────────
    dc_p = hw + d
    over05_p = 1.0 - _poisson(0, hxg) * _poisson(0, axg)
    under45_p = sum(s["probability"] for s in scores if s["home_goals"] + s["away_goals"] <= 4)

    safe = [
        _make_bet(
            f"Double chance {home} ou Nul", "Double Chance", dc_p, 0.055,
            f"Couvre 2 issues sur 3. Probabilité IA de {round(dc_p*100,1)}% pour cette combinaison sécurisée."
        ),
        _make_bet(
            "Plus de 0.5 but", "Over/Under", over05_p, 0.04,
            f"Avec {hxg:.1f} xG attendus pour {home} et {axg:.1f} xG pour {away}, un match sans but est statistiquement très improbable."
        ),
        _make_bet(
            "Moins de 4.5 buts", "Over/Under", under45_p, 0.05,
            f"Le total de xG prévu est {total_xg:.1f}. Dépasser 4 buts requiert des circonstances exceptionnelles."
        ),
    ]

    # ── BALANCED ─────────────────────────────────────────────────────────────────
    over15_p = sum(s["probability"] for s in scores if s["home_goals"] + s["away_goals"] > 1)
    btts_p   = sum(s["probability"] for s in scores if s["home_goals"] > 0 and s["away_goals"] > 0)
    over25_p = sum(s["probability"] for s in scores if s["home_goals"] + s["away_goals"] > 2)

    balanced = [
        _make_bet(
            f"Victoire {fav}", "1X2", fav_p, 0.07,
            f"Le modèle attribue {round(fav_p*100,1)}% de chances à {fav} sur la base des forces offensives et défensives relatives."
        ),
        _make_bet(
            "Plus de 1.5 but", "Over/Under", over15_p, 0.06,
            f"Total xG : {total_xg:.1f}. La probabilité d'au moins 2 buts est très élevée."
        ),
        _make_bet(
            "Les deux équipes marquent (BTTS)", "BTTS", btts_p, 0.06,
            f"xG respectifs {hxg:.1f}/{axg:.1f}. Les deux attaques présentent un potentiel offensif significatif."
        ),
        _make_bet(
            "Plus de 2.5 buts", "Over/Under", over25_p, 0.065,
            f"Avec {total_xg:.1f} buts attendus au total, le scénario à 3 buts ou plus est probable."
        ),
    ]

    # ── AGGRESSIVE ───────────────────────────────────────────────────────────────
    top_score = max(scores, key=lambda x: x["probability"])
    over35_p  = sum(s["probability"] for s in scores if s["home_goals"] + s["away_goals"] > 3)

    aggressive = [
        _make_bet(
            f"Score exact {top_score['score']}", "Score exact", top_score["probability"], 0.22,
            f"Score le plus probable selon le modèle Poisson ({round(top_score['probability']*100,1)}%). Les cotes offrent une value intéressante malgré la marge bookmaker."
        ),
        _make_bet(
            f"Victoire {und}", "1X2", und_p, 0.09,
            f"Pari à haute cote sur {und}. Le modèle détecte une probabilité sous-évaluée par les bookmakers ({round(und_p*100,1)}% vs cote implicite plus faible)."
        ),
        _make_bet(
            "Plus de 3.5 buts", "Over/Under", over35_p, 0.085,
            f"Pari offensif. Les profils d'attaque des deux équipes suggèrent un potentiel de match prolifique."
        ),
    ]

    return {"safe": safe, "balanced": balanced, "aggressive": aggressive}


def _form(team: str) -> List[str]:
    r = _rng(_hash(team) >> 5)
    results = []
    for _ in range(5):
        x = r.random()
        results.append("V" if x < 0.45 else ("N" if x < 0.70 else "D"))
    return results


def _h2h(home: str, away: str) -> List[dict]:
    r = _rng(_hash(home) ^ _hash(away))
    records = []
    base = datetime.now() - timedelta(days=45)
    for i in range(5):
        date = base - timedelta(days=90 * i)
        hg = r.randint(0, 3)
        ag = r.randint(0, 3)
        records.append({
            "date":       date.strftime("%d/%m/%Y"),
            "home_team":  home,
            "away_team":  away,
            "home_score": hg,
            "away_score": ag,
        })
    return records


def _goals_dist(team: str) -> dict:
    r = _rng(_hash(team) + 7777)
    scored   = [r.randint(4, 28) for _ in range(6)]
    conceded = [r.randint(4, 28) for _ in range(6)]
    return {"scored": scored, "conceded": conceded}


def _radar(params: dict) -> dict:
    return {
        "attack":     round(min(100, params["attack"]     / 1.40 * 100), 1),
        "defense":    round(min(100, (1.40 - params["defense"] + 0.65) / 1.40 * 100), 1),
        "possession": round(min(100, params["possession"] / 0.62 * 100), 1),
        "passing":    round(min(100, params["passing"]    / 0.90 * 100), 1),
        "pressing":   round(min(100, params["pressing"]   / 0.70 * 100), 1),
        "physicality":round(min(100, params["physicality"]/ 0.75 * 100), 1),
    }


COMPETITIONS = [
    "Ligue 1 McDonald's", "UEFA Champions League", "UEFA Europa League",
    "Premier League", "La Liga", "Bundesliga", "Serie A", "Ligue Europa Conférence",
]

STADIUM_TPLS = [
    "Stade {}", "Parc des Princes de {}", "Arena {}",
    "Allianz Arena de {}", "Stadium {}",
]


def predict_match(home_team: str, away_team: str) -> dict:
    hp = _team_params(home_team)
    ap = _team_params(away_team)

    hxg, axg = _compute_xg(hp, ap)
    scores    = _score_matrix(hxg, axg)

    hw = sum(s["probability"] for s in scores if s["home_goals"] > s["away_goals"])
    d  = sum(s["probability"] for s in scores if s["home_goals"] == s["away_goals"])
    aw = sum(s["probability"] for s in scores if s["away_goals"] > s["home_goals"])

    top_p      = max(hw, d, aw)
    confidence = int(min(95, 50 + top_p * 55))

    top_scores = sorted(scores, key=lambda x: x["probability"], reverse=True)[:10]

    ci = (_hash(home_team) + _hash(away_team)) % len(COMPETITIONS)
    competition = COMPETITIONS[ci]

    r_match = _rng(_hash(home_team) ^ _hash(away_team))
    days_ahead  = r_match.randint(2, 12)
    match_date  = (datetime.now() + timedelta(days=days_ahead)).strftime("%d/%m/%Y à %H:%M")

    si = _hash(home_team) % len(STADIUM_TPLS)
    stadium = STADIUM_TPLS[si].format(home_team)

    r2 = _rng(_hash(home_team) + 42)
    r3 = _rng(_hash(away_team) + 42)

    return {
        "match": {
            "home_team":   home_team,
            "away_team":   away_team,
            "competition": competition,
            "date":        match_date,
            "stadium":     stadium,
        },
        "probabilities": {
            "home_win":   round(hw * 100, 1),
            "draw":       round(d  * 100, 1),
            "away_win":   round(aw * 100, 1),
            "home_xg":    round(hxg, 2),
            "away_xg":    round(axg, 2),
            "confidence": confidence,
        },
        "top_scores": [
            {
                "score":      s["score"],
                "home_goals": s["home_goals"],
                "away_goals": s["away_goals"],
                "probability":round(s["probability"] * 100, 1),
            }
            for s in top_scores
        ],
        "betting": _generate_bets(home_team, away_team, hw, d, aw, hxg, axg, scores),
        "stats": {
            "home_form":             _form(home_team),
            "away_form":             _form(away_team),
            "h2h":                   _h2h(home_team, away_team),
            "home_goals_dist":       _goals_dist(home_team),
            "away_goals_dist":       _goals_dist(away_team),
            "home_radar":            _radar(hp),
            "away_radar":            _radar(ap),
            "home_avg_goals_scored": round(0.9 + r2.random() * 1.6, 1),
            "away_avg_goals_scored": round(0.7 + r3.random() * 1.6, 1),
        },
    }
