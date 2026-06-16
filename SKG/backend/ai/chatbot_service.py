from google import genai
import os
from dotenv import load_dotenv
import time

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def generate_chat_response(user_message, context=None):
    try:
        prompt = f"""
You are an AI learning assistant.

User question:
{user_message}
"""

        if context:
            prompt += f"\nUser data:\n{context}\nGive personalized advice."

        # 🔥 BEST FREE STABLE MODEL
        model_name = "gemini-flash-latest"

        # 🔁 Retry logic (handles 503 / 429)
        for attempt in range(2):
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt
                )

                if response and hasattr(response, "text") and response.text:
                    return response.text

            except Exception as e:
                print(f"Attempt {attempt+1} failed:", e)
                time.sleep(1)

        # 🚨 fallback if AI fails
        return fallback_response(user_message, context)

    except Exception as e:
        print("GEMINI ERROR:", e)
        return fallback_response(user_message, context)


# ✅ SMART FALLBACK (VERY IMPORTANT)
def fallback_response(user_message, context=None):
    msg = user_message.lower()

    if "python" in msg:
        return "To improve Python, focus on building projects, practicing regularly, and strengthening core concepts."

    if "improve" in msg:
        return "Identify weak areas, increase practice time, and work on real-world projects."

    if "skill" in msg:
        return "Track your skills, focus on high-risk areas, and maintain consistency in learning."

    return "Keep practicing consistently and focus on your weaker areas to improve."