"""
Problem Management Routes
"""

from flask import Blueprint, render_template, session

problems_bp = Blueprint('problems', __name__, url_prefix='/problems')


@problems_bp.route('/')
def list():
    """List all problems"""
    return render_template('problems/list.html', problems=[], user=session.get('user', {}))


@problems_bp.route('/<id>')
def detail(id):
    """View problem details"""
    return render_template('problems/detail.html', problem={}, user=session.get('user', {}))
