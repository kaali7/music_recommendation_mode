from flask import Blueprint, jsonify, request
from models.history import HistoryEntry
import json

history_playlist_bp = Blueprint('history_playlist', __name__)

@history_playlist_bp.route('/get_all_tracks', methods=['GET'])
def get_all_history():
    try:
        tracks = HistoryEntry.get_all_history()
        return jsonify({
            'success': True,
            'tracks': [track.to_dict() for track in tracks],
            'count': len(tracks)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@history_playlist_bp.route('/get_one_track/<int:history_id>', methods=['GET'])
def get_one_history(history_id):
    try:
        track = HistoryEntry.get_one_history(history_id)
        if track:
            return jsonify({
                'success': True,
                'track': track.to_dict()
            })
        else:
            return jsonify({
                'success': False,
                'error': 'History entry not found'
            }), 404
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@history_playlist_bp.route('/add_track', methods=['POST'])        
def add_history():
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
        
        track = HistoryEntry.add_history(track_info)
        
        return jsonify({
            'success': True,
            'message': 'Track added to history',
            'track': track.to_dict()
        })
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@history_playlist_bp.route('/delete_track/<int:history_id>', methods=['DELETE'])
def del_history(history_id):
    try:
        success = HistoryEntry.del_history(history_id)
        if success:
            return jsonify({
                'success': True,
                'message': 'Track removed from history'
            })
        else:
            return jsonify({
                'success': False,
                'error': 'History entry not found'
            }), 404
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@history_playlist_bp.route('/clear_history', methods=['DELETE'])
def clear_history():
    try:
        count = HistoryEntry.clear_history()
        return jsonify({
            'success': True,
            'message': f'Cleared {count} history entries'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500