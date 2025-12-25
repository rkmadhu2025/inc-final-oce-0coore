"""
Admin Routes - Users, Groups, Settings
"""

from flask import Blueprint, render_template, session

admin_bp = Blueprint('admin', __name__, url_prefix='/admin')


@admin_bp.route('/users')
def users():
    """User management"""
    return render_template('admin/users.html', users=[], user=session.get('user', {}))


@admin_bp.route('/groups')
def groups():
    """Group management"""
    return render_template('admin/groups.html', groups=[], user=session.get('user', {}))


@admin_bp.route('/settings')
def settings():
    """System settings"""
    return render_template('admin/settings.html', user=session.get('user', {}))
