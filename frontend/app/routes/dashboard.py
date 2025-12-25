"""
Dashboard Routes - Main Operations Dashboard
"""

from flask import Blueprint, render_template, session

dashboard_bp = Blueprint('dashboard', __name__)


@dashboard_bp.route('/')
def index_redirect():
    """Redirect root to login"""
    return render_template('auth/login.html')


@dashboard_bp.route('/dashboard')
def index():
    """Main operations dashboard"""
    return render_template('dashboard/index.html', user=session.get('user', {}))
