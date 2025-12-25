"""
LinkedEye-FinSpot Route Blueprints
"""

from flask import render_template


def not_found(error):
    """404 Error Handler"""
    return render_template('errors/404.html'), 404


def server_error(error):
    """500 Error Handler"""
    return render_template('errors/500.html'), 500


def forbidden(error):
    """403 Error Handler"""
    return render_template('errors/403.html'), 403
