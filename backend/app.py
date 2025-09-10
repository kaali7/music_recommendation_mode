from flask import Flask
from routes.demo import chat_bp
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

# Config
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Register Blueprints (API routes)
app.register_blueprint(chat_bp, url_prefix='/api/chat')

@app.route('/')
def index():
    return {"message": "Flask AI app is running!"}

if __name__ == '__main__':
    app.run(debug=True)
