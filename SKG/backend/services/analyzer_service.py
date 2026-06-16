from services.scoring_service import calculate_score_and_risk
from services.recommendation_service import get_recommendation


def analyze_skill(data):
    score, risk = calculate_score_and_risk(data)
    level, recommendation = get_recommendation(risk, data["skill_name"])

    return {
        "skill": data["skill_name"],
        "score": score,
        "risk": risk,
        "level": level,
        "recommendation": recommendation
    }


def analyze_skills(skills):
    results = []

    for skill in skills:
        result = analyze_skill(skill)
        results.append(result)

    return results


def calculate_readiness(results):
    """
    Average score across all skills
    """
    if not results:
        return 0

    total = sum(skill["score"] for skill in results)
    return round(total / len(results))