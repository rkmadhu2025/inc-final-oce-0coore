"""
Change Management Routes
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash, session

changes_bp = Blueprint('changes', __name__, url_prefix='/changes')


@changes_bp.route('/')
def list():
    """List all changes"""
    return render_template('changes/list.html', changes=[], user=session.get('user', {}))


@changes_bp.route('/calendar')
def calendar():
    """Change calendar view"""
    return render_template('changes/calendar.html', events=[], user=session.get('user', {}))


@changes_bp.route('/new', methods=['GET', 'POST'])
def create():
    """Create new change request"""
    if request.method == 'POST':
        flash('Change request created!', 'success')
        return redirect(url_for('changes.list'))
    return render_template('changes/create.html', user=session.get('user', {}))


@changes_bp.route('/<id>')
def detail(id):
    """View change details"""
    return render_template('changes/detail.html', change={}, user=session.get('user', {}))
