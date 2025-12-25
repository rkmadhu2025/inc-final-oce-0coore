"""
Analytics & Reports Routes
"""

from flask import Blueprint, render_template, session

analytics_bp = Blueprint('analytics', __name__, url_prefix='/analytics')


@analytics_bp.route('/')
def dashboard():
    """Analytics dashboard"""
    return render_template('analytics/dashboard.html', user=session.get('user', {}))


@analytics_bp.route('/reports')
def reports():
    """Reports listing"""
    return render_template('analytics/reports.html', reports=[], user=session.get('user', {}))
