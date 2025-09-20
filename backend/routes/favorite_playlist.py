from flask import Blueprint, jsonify, request
from models.favorite import FavoriteEntry
import json

favorite_playlist_bp = Blueprint('favorite_playlist', __name__)

@favorite_playlist_bp.route('/get_all_tracks', methods=['GET'])
def get_all_favorite():
    try:
        tracks = FavoriteEntry.get_all_favorite()
        return jsonify({
            'success': True,
            'tracks': [track.to_dict() for track in tracks]
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@favorite_playlist_bp.route('/get_one_track/<track_id>', methods=['GET'])
def get_one_favorite(track_id):
    try:
        track = FavoriteEntry.get_one_favorite(track_id)
        if track:
            return jsonify({
                'success': True,
                'track': track.to_dict()
            })
        else:
            return jsonify({
                'success': False,
                'error': 'Track not found'
            }), 404
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@favorite_playlist_bp.route('/add_track', methods=['POST'])        
def add_favorite():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['track_id', 'track_name', 'track_artist']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        track_info = {
            'track_id': data['track_id'],
            'track_name': data['track_name'],
            'track_artist': data['track_artist'],
            'playlist_genre': data.get('playlist_genre'),
            'playlist_subgenre': data.get('playlist_subgenre'),
            'track_popularity': data.get('track_popularity'),
            'track_href': data.get('track_href'),
            'duration_ms': data.get('duration_ms')
        }
        
        track = FavoriteEntry.add_favorite(track_info)
        
        if track:
            return jsonify({
                'success': True,
                'message': 'Track added to favorites',
                'track': track.to_dict()
            })
        else:
            return jsonify({
                'success': False,
                'error': 'Track already in favorites'
            }), 409
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@favorite_playlist_bp.route('/delete_track/<track_id>', methods=['DELETE'])
def del_favorite(track_id):
    try:
        success = FavoriteEntry.del_favorite(track_id)
        if success:
            return jsonify({
                'success': True,
                'message': 'Track removed from favorites'
            })
        else:
            return jsonify({
                'success': False,
                'error': 'Track not found in favorites'
            }), 404
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500