import unittest
from app import create_app

class SkillAPITest(unittest.TestCase):

    def setUp(self):
        self.app = create_app().test_client()

    def test_valid_input(self):
        response = self.app.post("/api/v1/analyze", json={
            "skill_name": "Python",
            "rating": 7,
            "practice_hours": 5,
            "projects": 2,
            "last_active_days": 4
        })
        self.assertEqual(response.status_code, 200)

    def test_invalid_input(self):
        response = self.app.post("/api/v1/analyze", json={
            "skill_name": "",
            "rating": 15
        })
        self.assertEqual(response.status_code, 400)

if __name__ == "__main__":
    unittest.main()