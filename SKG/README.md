# SkillGuard AI
## Overview
SkillGuard AI is a web application that evaluates a user’s technical skills using quizzes instead of self-rating.The goal is to get a more objective understanding of skill level and give basic recommendations based on performance.
## Features
### User
-Simple login using name and email
-Stores user data and previous attempts
### Skill Evaluation
-User enters a skill
-System generates quiz questions using API
-If API fails,fallback questions are used
### Scoring
-Score calculated from correct answers
-Converted into percentage
-Used to determine risk level (low/medium/high)
### Dashboard
-Shows overall score
-Displays weak areas
-Tracks past results
### Chat
-Basic AI chat for skill-related queries
## Tech Stack
Frontend:React,Tailwind CSS
Backend:Flask (Python)
Database:MongoDB
API:Google Gemini
## Project Structure
backend/
 controllers/
 routes/
 services/
 config/
 app.py
frontend/
 src/
  components/
  pages/
 index.html
## Setup
Clone:
git clone https://github.com/Pujitha0710/SKG.git
cd YOUR_REPO
Backend:
cd backend
pip install -r requirements.txt
Create .env:
MONGO_URI=your_mongo_uri
DB_NAME=your_db
GEMINI_API_KEY=your_api_key
Run:
python app.py
Frontend:
cd frontend
npm install
npm run dev
## How it works
1.User logs in
2.Enters a skill
3.Quiz is generated
4.User answers questions
5.Score is calculated
6.Result is stored
7.Dashboard shows performance
## Notes
-API key required for AI features
-Fallback used if API fails
-Model/data not included in repo
## Limitations
-Depends on API quality
-No advanced analytics
-Chat is basic
## Author
Student project
