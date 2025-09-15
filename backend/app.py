from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)

# Replace your current CORS setup with this:
CORS(app, resources={
    r"/*": {
        "origins": ["http://localhost:3000"],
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
    app.run(host='127.0.0.1', port=5000, debug=True)
