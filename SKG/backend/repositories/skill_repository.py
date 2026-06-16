from config.db_config import skills_collection
from datetime import datetime


def save_skills(session_id, skills):
    records = []

    for skill in skills:
        records.append({
            "session_id": session_id,

            # ✅ FIXED
            "skill_name": skill.get("skill_name") or skill.get("skill"),

            "score": skill.get("score"),
            "risk": skill.get("risk"),
            "level": skill.get("level"),
            "recommendation": skill.get("recommendation"),

            # ✅ NEW (CRITICAL)
            "user_email": skill.get("user_email"),
            "user_name": skill.get("user_name"),

            "timestamp": datetime.utcnow()
        })

    if records:
        skills_collection.insert_many(records)


def get_skills(session_id):
    return list(skills_collection.find(
        {"session_id": session_id},
        {"_id": 0}
    ))


def get_all_sessions():
    return skills_collection.distinct("session_id")