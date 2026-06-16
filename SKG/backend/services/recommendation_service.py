def get_recommendation(risk, skill_name):
    if risk > 70:
        level = "High Risk"
        recommendation = f"Focus on fundamentals of {skill_name} and practice daily"
    elif 40 <= risk <= 70:
        level = "Medium Risk"
        recommendation = f"Build projects in {skill_name} and improve consistency"
    else:
        level = "Low Risk"
        recommendation = f"Move to advanced topics in {skill_name}"

    return level, recommendation