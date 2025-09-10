from flask import Blueprint, request, jsonify
from services.ai_service import get_ai_response

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get('message')
    ai_reply = get_ai_response(user_message)
    return jsonify({"reply": ai_reply})
