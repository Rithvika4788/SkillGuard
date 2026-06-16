from utils.constants import (
    MAX_PRACTICE_HOURS,
    MAX_PROJECTS,
    MAX_INACTIVE_DAYS
)

def calculate_score_and_risk(data):
    rating = data["rating"]
    practice_hours = data["practice_hours"]
    projects = data["projects"]
    last_active_days = data["last_active_days"]

    rating_norm = rating / 10
    practice_norm = min(practice_hours, MAX_PRACTICE_HOURS) / MAX_PRACTICE_HOURS
    projects_norm = min(projects, MAX_PROJECTS) / MAX_PROJECTS
    activity_score = 1 - min(last_active_days, MAX_INACTIVE_DAYS) / MAX_INACTIVE_DAYS

    score = round((rating_norm * 0.3 +
                   practice_norm * 0.25 +
                   projects_norm * 0.25 +
                   activity_score * 0.2) * 100)

    risk = 100 - score

    return score, risk