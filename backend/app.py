from flask import Flask
from flask_cors import CORS
from config import DataBase_Config
from models.extension import db
import os

# Create instance folder FIRST
if not os.path.exists('instance'):
    os.makedirs('instance')

app = Flask(__name__)

#database configure
DataBase_Config(app)

# Replace your current CORS setup with this:
CORS(app, resources={
    r"/*": {
        "origins": [
            "http://localhost:3000",
            "http://localhost:3001",
            "http://localhost:3002",
            "http://127.0.0.1:3000",
            "http://127.0.0.1:3001",
            "http://127.0.0.1:3002"
        ],
        "methods": ["GET", "POST", "OPTIONS", "PUT", "DELETE"],
        "allow_headers": ["Content-Type", "Authorization"],
        "supports_credentials": True,
        "expose_headers": ["Content-Type"]
    }
})

# Register all routes
from routes import create_routes
create_routes(app)


if __name__ == '__main__':
    
    # Create tables for both databases
    from models.extension import db
    with app.app_context():
        with app.app_context():
            db.create_all()

    app.run(host='127.0.0.1', port=5000, debug=True)
