"""
Integration Routes
"""

from flask import Blueprint, render_template, session

integrations_bp = Blueprint('integrations', __name__, url_prefix='/integrations')


@integrations_bp.route('/')
def list():
    """List all integrations"""
    return render_template('integrations/list.html', integrations=[], user=session.get('user', {}))


@integrations_bp.route('/<id>')
def detail(id):
    """View integration details"""
    return render_template('integrations/detail.html', integration={}, user=session.get('user', {}))
