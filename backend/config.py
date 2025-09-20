from dotenv import load_dotenv
from models.extension import db
import os

load_dotenv()

def DataBase_Config(app):
    
    # ⚠️ Dummy default DB (Flask-SQLAlchemy 3.x requires SQLALCHEMY_DATABASE_URI).
    # Not used for real data. Always set __bind_key__ = "journal" or "chat",
    # otherwise tables go here (in-memory, cleared on shutdown).
    app.config['SQLALCHEMY_DATABASE_URI'] = "sqlite:///:memory:" # dummy default

    app.config['SQLALCHEMY_BINDS'] = {
        'history': os.getenv('HISTORY_URL'),
        'favorite': os.getenv('FAVORITE_URL')
    }

    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # Inititalize both database
    db.init_app(app)

    
    return app
