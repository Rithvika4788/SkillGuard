def validate_skill_input(data):

    # Check rating first (better UX)
    if (
        "rating" not in data
        or not isinstance(data["rating"], (int, float))
        or not (1 <= data["rating"] <= 10)
    ):
        return False, "rating must be between 1 and 10"

    # Check skill_name
    if (
        "skill_name" not in data
        or not isinstance(data["skill_name"], str)
        or not data["skill_name"].strip()
    ):
        return False, "skill_name must be a non-empty string"

    # practice_hours
    if (
        "practice_hours" not in data
        or not isinstance(data["practice_hours"], (int, float))
        or data["practice_hours"] < 0
    ):
        return False, "practice_hours must be a non-negative number"

    # projects
    if (
        "projects" not in data
        or not isinstance(data["projects"], (int, float))
        or data["projects"] < 0
    ):
        return False, "projects must be a non-negative number"

    # last_active_days
    if (
        "last_active_days" not in data
        or not isinstance(data["last_active_days"], (int, float))
        or data["last_active_days"] < 0
    ):
        return False, "last_active_days must be a non-negative number"

    return True, None