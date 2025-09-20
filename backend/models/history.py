from models.extension import db
from flask import request, jsonify
from sqlalchemy import JSON
from datetime import datetime

class HistoryEntry(db.Model):
    __bind_key__ = 'history'
    __tablename__ = 'history_tracks'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    track_id = db.Column(db.String(22), nullable=False)
    track_name = db.Column(db.String(200), nullable=False)
    track_artist = db.Column(db.String(200), nullable=False)
    playlist_genre = db.Column(db.String(50), nullable=True)
    playlist_subgenre = db.Column(db.String(50), nullable=True)
    track_popularity = db.Column(db.Integer, nullable=True)
    track_href = db.Column(db.String(500), nullable=True)
    duration_ms = db.Column(db.Integer, nullable=True)
    played_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "track_id": self.track_id,
            "track_name": self.track_name,
            "track_artist": self.track_artist,
            "playlist_genre": self.playlist_genre,
            "playlist_subgenre": self.playlist_subgenre,
            "track_popularity": self.track_popularity,
            "track_href": self.track_href,
            "duration_ms": self.duration_ms,
            "played_at": self.played_at.isoformat() if self.played_at else None
        }
    
    @classmethod
    def get_all_history(cls):
        return cls.query.order_by(cls.played_at.desc()).all()

    @classmethod
    def get_one_history(cls, history_id):
        return cls.query.get(history_id)
    
    @classmethod
    def add_history(cls, track_info):
        # Add new history entry
        new_history = cls(
            track_id=track_info['track_id'],
            track_name=track_info['track_name'],
            track_artist=track_info['track_artist'],
            playlist_genre=track_info.get('playlist_genre'),
            playlist_subgenre=track_info.get('playlist_subgenre'),
            track_popularity=track_info.get('track_popularity'),
            track_href=track_info.get('track_href'),
            duration_ms=track_info.get('duration_ms')
        )
        
        db.session.add(new_history)
        db.session.commit()
        return new_history

    @classmethod
    def del_history(cls, history_id):
        history = cls.query.get(history_id)
        if history:
            db.session.delete(history)
            db.session.commit()
            return True
        return False

    @classmethod
    def clear_history(cls):
        try:
            num_rows_deleted = cls.query.delete()
            db.session.commit()
            return num_rows_deleted
        except Exception as e:
            db.session.rollback()
            raise e