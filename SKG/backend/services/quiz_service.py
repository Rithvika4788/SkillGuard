from ai.chatbot_service import generate_chat_response


def fallback_quiz(skill_name):
    skill = skill_name.lower()

    if "python" in skill:
        return {
            "success": True,
            "questions": [
                {
                    "question": "What is the output of len('Python')?",
                    "options": ["5", "6", "7", "Error"],
                    "answer": "6"
                },
                {
                    "question": "Which data type is immutable in Python?",
                    "options": ["List", "Dictionary", "Set", "Tuple"],
                    "answer": "Tuple"
                },
                {
                    "question": "What does PEP stand for?",
                    "options": [
                        "Python Enhancement Proposal",
                        "Python Easy Program",
                        "Program Execution Plan",
                        "None"
                    ],
                    "answer": "Python Enhancement Proposal"
                }
            ]
        }

    elif "java" in skill:
        return {
            "success": True,
            "questions": [
                {
                    "question": "Which keyword is used to inherit a class in Java?",
                    "options": ["this", "super", "extends", "implements"],
                    "answer": "extends"
                },
                {
                    "question": "Which method is the entry point of Java program?",
                    "options": ["start()", "run()", "main()", "init()"],
                    "answer": "main()"
                },
                {
                    "question": "Java is?",
                    "options": [
                        "Platform dependent",
                        "Platform independent",
                        "Interpreter only",
                        "None"
                    ],
                    "answer": "Platform independent"
                }
            ]
        }

    elif "sql" in skill:
        return {
            "success": True,
            "questions": [
                {
                    "question": "Which SQL command is used to retrieve data?",
                    "options": ["INSERT", "SELECT", "UPDATE", "DELETE"],
                    "answer": "SELECT"
                },
                {
                    "question": "Which clause is used to filter records?",
                    "options": ["WHERE", "ORDER BY", "GROUP BY", "HAVING"],
                    "answer": "WHERE"
                },
                {
                    "question": "Primary key is?",
                    "options": [
                        "Unique identifier",
                        "Duplicate field",
                        "Optional field",
                        "None"
                    ],
                    "answer": "Unique identifier"
                }
            ]
        }

    elif "react" in skill:
        return {
            "success": True,
            "questions": [
                {
                    "question": "What is React primarily used for?",
                    "options": [
                        "Backend development",
                        "Database management",
                        "Building UI",
                        "Networking"
                    ],
                    "answer": "Building UI"
                },
                {
                    "question": "What is a component in React?",
                    "options": [
                        "Database",
                        "Reusable UI block",
                        "API",
                        "Server"
                    ],
                    "answer": "Reusable UI block"
                },
                {
                    "question": "Which hook is used for state?",
                    "options": ["useState", "useEffect", "useRef", "useMemo"],
                    "answer": "useState"
                }
            ]
        }

    # 🔥 Default fallback (if unknown skill)
    return {
        "success": True,
        "questions": [
            {
                "question": f"What is the main purpose of {skill_name}?",
                "options": [
                    "Development",
                    "Problem solving",
                    "Automation",
                    "All of the above"
                ],
                "answer": "All of the above"
            },
            {
                "question": f"How do you improve in {skill_name}?",
                "options": [
                    "Practice",
                    "Projects",
                    "Learning concepts",
                    "All of the above"
                ],
                "answer": "All of the above"
            }
        ]
    }


def generate_quiz(skill_name):
    try:
        prompt = f"""
Generate 5 MCQ questions for {skill_name}.
Return STRICT JSON format:
{{
  "questions": [
    {{
      "question": "...",
      "options": ["...", "...", "...", "..."],
      "answer": "..."
    }}
  ]
}}
"""

        response = generate_chat_response(prompt)

        # 🔥 TRY PARSE
        import json
        parsed = json.loads(response)

        if "questions" not in parsed:
            raise Exception("Invalid format")

        return {
            "success": True,
            "questions": parsed["questions"]
        }

    except Exception as e:
        print("QUIZ FALLBACK USED:", e)
        return fallback_quiz(skill_name)