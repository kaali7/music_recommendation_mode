from routes.mood_playlist import mood_playlist_bp

def create_routes(app):
    # Register blueprint with URL prefix
    app.register_blueprint(mood_playlist_bp, url_prefix='/api')


