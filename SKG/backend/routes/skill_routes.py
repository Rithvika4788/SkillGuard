from flask import Blueprint, request
from controllers.skill_controller import (
    handle_analyze_request,
    handle_chat_request,
    handle_history_request,
    handle_summary_request,
    handle_weak_skills_request,
    handle_generate_quiz
)
from config.db_config import skills_collection as collection

# ✅ Blueprint
skill_bp = Blueprint("skill_bp", __name__)

# -------------------------------
# 🔹 CORE ROUTES
# -------------------------------

@skill_bp.route("/analyze", methods=["POST"])
def analyze():
    return handle_analyze_request(request)


@skill_bp.route("/chat", methods=["POST"])
def chat():
    return handle_chat_request(request)


# -------------------------------
# 🔹 SESSION-BASED ROUTES
# -------------------------------

@skill_bp.route("/history/<session_id>", methods=["GET"])
def history(session_id):
    return handle_history_request(session_id)


@skill_bp.route("/summary/<session_id>", methods=["GET"])
def summary(session_id):
    return handle_summary_request(session_id)


@skill_bp.route("/weak/<session_id>", methods=["GET"])
def weak(session_id):
    return handle_weak_skills_request(session_id)


# -------------------------------
# 🔹 QUIZ ROUTE
# -------------------------------

@skill_bp.route("/generate-quiz", methods=["POST"])
def generate_quiz_route():
    return handle_generate_quiz(request)


# -------------------------------
# 🔹 USER-BASED ROUTE (NEW)
# -------------------------------

@skill_bp.route("/user-skills", methods=["GET"])
def get_user_skills():
    try:
        email = request.args.get("email")

        if not email:
            return {"success": False, "error": "Email required"}, 400

        skills = list(collection.find({"user_email": email}))

        # Convert ObjectId → string
        for s in skills:
            s["_id"] = str(s["_id"])

        return {
            "success": True,
            "data": skills
        }

    except Exception as e:
        print("FETCH USER SKILLS ERROR:", e)
        return {
            "success": False,
            "error": "Internal server error"
        }, 500