from repositories.skill_repository import get_skills


def get_user_history(session_id):
    return get_skills(session_id)


def get_skill_summary(session_id):
    skills = get_skills(session_id)

    summary = {}

    for skill in skills:
        name = skill["skill_name"]

        if name not in summary:
            summary[name] = []

        summary[name].append(skill["score"])

    return summary


def get_weak_skills(session_id):
    skills = get_skills(session_id)

    weak = []

    for skill in skills:
        if skill["risk"] > 70:
            weak.append(skill)

    return weak