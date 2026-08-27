from routes.mood_playlist import mood_playlist_bp
from routes.favorite_playlist import favorite_playlist_bp
from routes.history_playlist import history_playlist_bp

def create_routes(app):
    # Register blueprint with URL prefix
    app.register_blueprint(mood_playlist_bp, url_prefix='/api')
    app.register_blueprint(favorite_playlist_bp, url_prefix='/api/favorite')
    app.register_blueprint(history_playlist_bp, url_prefix='/api/history')


