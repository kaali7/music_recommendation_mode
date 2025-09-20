from models.extension import db
from flask import request, jsonify
from sqlalchemy import JSON

class FavoriteEntry(db.Model):
    __bind_key__ = 'favorite'
    __tablename__ = 'favorite_tracks'
    
    track_id = db.Column(db.String(22), primary_key=True)
    track_name = db.Column(db.String(200), nullable=False)
    track_artist = db.Column(db.String(200), nullable=False)
    playlist_genre = db.Column(db.String(50), nullable=True)
    playlist_subgenre = db.Column(db.String(50), nullable=True)
    track_popularity = db.Column(db.Integer, nullable=True)
    track_href = db.Column(db.String(500), nullable=True)
    duration_ms = db.Column(db.Integer, nullable=True)

    def to_dict(self):
        return {
            "track_id": self.track_id,
            "track_name": self.track_name,
            "track_artist": self.track_artist,
            "playlist_genre": self.playlist_genre,
            "playlist_subgenre": self.playlist_subgenre,
            "track_popularity": self.track_popularity,
            "track_href": self.track_href,
            "duration_ms": self.duration_ms,
        }
    
    @classmethod
    def get_all_favorite(cls):
        return cls.query.all()

    @classmethod
    def get_one_favorite(cls, track_id):
        return cls.query.get(track_id)
    
    @classmethod
    def add_favorite(cls, track_info):
        # Check if track already exists
        existing_track = cls.query.get(track_info['track_id'])
        if existing_track:
            return None  # Track already exists
        
        new_track = cls(
            track_id=track_info['track_id'],
            track_name=track_info['track_name'],
            track_artist=track_info['track_artist'],
            playlist_genre=track_info.get('playlist_genre'),
            playlist_subgenre=track_info.get('playlist_subgenre'),
            track_popularity=track_info.get('track_popularity'),
            track_href=track_info.get('track_href'),
            duration_ms=track_info.get('duration_ms')
        )
        
        db.session.add(new_track)
        db.session.commit()
        return new_track

    @classmethod
    def del_favorite(cls, track_id):
        track = cls.query.get(track_id)
        if track:
            db.session.delete(track)
            db.session.commit()
            return True
        return False