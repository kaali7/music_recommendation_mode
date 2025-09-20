# import 
from flask import Blueprint,jsonify, request
from ml_model.mood_engine import MoodEngine
import json


mood_playlist_bp = Blueprint('mood_playlist', __name__)

# Initialize mood engine
mood_engine = MoodEngine()

@mood_playlist_bp.route('/search', methods=['GET'])
def search_songs():
    query = request.args.get('q', '')
    # Implement search logic using Spotify dataset
    results = mood_engine.search_songs(query)
    return jsonify(results)


@mood_playlist_bp.route('/playlist/mood-transition', methods=['POST'])
def create_mood_transition_playlist():
    data = request.json
    start_mood = data.get('start_mood')
    end_mood = data.get('end_mood')
    
    if not start_mood or not end_mood:
        return jsonify({'error': 'Start and end moods are required'}), 400
    
    try:
        playlist = mood_engine.mood_change_playlist(start_mood, end_mood)
        print('ok done')
        print(playlist)
        return jsonify(json.loads(playlist))  # Parse the JSON string back to dict
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': 'Internal server error'}), 500



@mood_playlist_bp.route('/genres', methods=['GET'])
def get_all_genres():
    try:
        # Get unique genres from the dataset
        genres = mood_engine.track['playlist_genre'].unique().tolist()
        return jsonify({'genres': genres})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@mood_playlist_bp.route('/playlist/genre/<genre>', methods=['GET'])
def get_genre_playlist(genre):
    try:
        # Get top 30 songs for the genre
        playlist = mood_engine.top_30_genre(genre)
        return jsonify(json.loads(playlist))
    except Exception as e:
        return jsonify({'error': str(e)}), 400