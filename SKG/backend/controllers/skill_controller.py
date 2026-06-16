from flask import jsonify
from utils.validators import validate_skill_input
from services.analyzer_service import analyze_skills, calculate_readiness
from services.analytics_service import get_user_history, get_skill_summary, get_weak_skills
from ai.chatbot_service import generate_chat_response
from repositories.skill_repository import save_skills
from services.quiz_service import generate_quiz
import uuid


def handle_analyze_request(request):
    try:
        data = request.get_json(silent=True)

        if not data:
            return jsonify({
                "success": False,
                "error": "Invalid input",
                "details": "Request body must be valid JSON"
            }), 400

        if not isinstance(data, list):
            data = [data]

        for skill in data:
            is_valid, error = validate_skill_input(skill)
            if not is_valid:
                return jsonify({
                    "success": False,
                    "error": "ValidationError",
                    "details": error
                }), 400

        # 🔥 ANALYZE
        results = analyze_skills(data)
        readiness = calculate_readiness(results)

        session_id = str(uuid.uuid4())

        # 🔥 CRITICAL FIX: ATTACH USER INFO
        enriched_results = []
        for i, result in enumerate(results):
            original = data[i]

            enriched = {
                **result,
                "user_email": original.get("user_email"),  # ✅ ADD
                "user_name": original.get("user_name")     # ✅ ADD
            }

            enriched_results.append(enriched)

        # 🔥 SAVE WITH USER INFO
        save_skills(session_id, enriched_results)

        return jsonify({
            "success": True,
            "session_id": session_id,
            "readiness": readiness,
            "data": enriched_results   # ✅ RETURN FIXED DATA
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "error": "ServerError",
            "details": str(e)
        }), 500


def handle_generate_quiz(request):
    try:
        data = request.get_json()
        skill_name = data.get("skill_name")

        if not skill_name:
            return {
                "success": False,
                "error": "Skill name required"
            }, 400

        result = generate_quiz(skill_name)
        return result, 200

    except Exception as e:
        print("QUIZ CONTROLLER ERROR:", e)
        return {
            "success": False,
            "error": "Internal server error"
        }, 500


def handle_chat_request(request):
    try:
        data = request.get_json(silent=True)

        if not data or "user_message" not in data:
            return jsonify({
                "success": False,
                "error": "Invalid input",
                "details": "user_message is required"
            }), 400

        session_id = data.get("session_id")

        context = None
        if session_id:
            context = get_user_history(session_id)

        response = generate_chat_response(data["user_message"], context)

        return jsonify({
            "success": True,
            "response": response
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "error": "ServerError",
            "details": str(e)
        }), 500


# -------------------------------
# 🔥 NEW ENDPOINTS
# -------------------------------

def handle_history_request(session_id):
    history = get_user_history(session_id)

    return jsonify({
        "success": True,
        "history": history
    })


def handle_summary_request(session_id):
    summary = get_skill_summary(session_id)

    return jsonify({
        "success": True,
        "summary": summary
    })


def handle_weak_skills_request(session_id):
    weak = get_weak_skills(session_id)

    return jsonify({
        "success": True,
        "weak_skills": weak
    })