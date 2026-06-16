from flask import Flask
from flask_cors import CORS
from routes.skill_routes import skill_bp
from config.settings import DEBUG, PORT

def create_app():
    app = Flask(__name__)
    CORS(app)

    app.register_blueprint(skill_bp, url_prefix="/api/v1")

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=DEBUG, port=PORT)