"""
LinkedEye-FinSpot Frontend Application
Enterprise Incident Management Platform
"""

from flask import Flask, session
from flask_login import LoginManager, UserMixin
from flask_session import Session
from .config import Config

login_manager = LoginManager()
sess = Session()


class User(UserMixin):
    """Simple user class for Flask-Login"""
    def __init__(self, user_data):
        self.id = user_data.get('id')
        self.email = user_data.get('email')
        self.first_name = user_data.get('first_name')
        self.last_name = user_data.get('last_name')
        self.role = user_data.get('role')


@login_manager.user_loader
def load_user(user_id):
    """Load user from session"""
    user_data = session.get('user')
    if user_data and user_data.get('id') == user_id:
        return User(user_data)
    return None


def create_app(config_class=Config):
    """Application factory pattern"""
    app = Flask(__name__,
                template_folder='../templates',
                static_folder='../static')

    app.config.from_object(config_class)

    # Initialize extensions
    login_manager.init_app(app)
    login_manager.login_view = 'auth.login'
    login_manager.login_message_category = 'info'

    sess.init_app(app)

    # Register blueprints
    from .routes.auth import auth_bp
    from .routes.dashboard import dashboard_bp
    from .routes.incidents import incidents_bp
    from .routes.changes import changes_bp
    from .routes.problems import problems_bp
    from .routes.assets import assets_bp
    from .routes.network import network_bp
    from .routes.analytics import analytics_bp
    from .routes.admin import admin_bp
    from .routes.integrations import integrations_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(incidents_bp)
    app.register_blueprint(changes_bp)
    app.register_blueprint(problems_bp)
    app.register_blueprint(assets_bp)
    app.register_blueprint(network_bp)
    app.register_blueprint(analytics_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(integrations_bp)

    # Error handlers
    from .routes import not_found, server_error, forbidden
    app.register_error_handler(404, not_found)
    app.register_error_handler(500, server_error)
    app.register_error_handler(403, forbidden)

    return app
