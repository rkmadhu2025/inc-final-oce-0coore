"""
Incident Management Routes
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash, session

incidents_bp = Blueprint('incidents', __name__, url_prefix='/incidents')


@incidents_bp.route('/')
def list():
    """List all incidents"""
    return render_template('incidents/list.html', incidents=[], user=session.get('user', {}))


@incidents_bp.route('/new', methods=['GET', 'POST'])
def create():
    """Create new incident"""
    if request.method == 'POST':
        flash('Incident created!', 'success')
        return redirect(url_for('incidents.list'))
    return render_template('incidents/create.html', user=session.get('user', {}))


@incidents_bp.route('/<id>')
def detail(id):
    """View incident details"""
    return render_template('incidents/detail.html', incident={}, user=session.get('user', {}))
