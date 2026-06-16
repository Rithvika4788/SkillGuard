class Skill:
    def __init__(
        self,
        skill_name,
        rating,
        practice_hours,
        projects,
        last_active_days,
        user_email=None,
        user_name=None,
    ):
        self.skill_name = skill_name
        self.rating = rating
        self.practice_hours = practice_hours
        self.projects = projects
        self.last_active_days = last_active_days
        self.user_email = user_email      # ✅ NEW
        self.user_name = user_name        # ✅ NEW