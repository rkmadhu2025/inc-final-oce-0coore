"""
Asset Management Routes (CMDB)
"""

from flask import Blueprint, render_template, session

assets_bp = Blueprint('assets', __name__, url_prefix='/assets')


@assets_bp.route('/')
def list():
    """List all assets"""
    return render_template('assets/list.html', assets=[], user=session.get('user', {}))


@assets_bp.route('/<id>')
def detail(id):
    """View asset details"""
    return render_template('assets/detail.html', asset={}, user=session.get('user', {}))
