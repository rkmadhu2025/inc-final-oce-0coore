"""
Helper Functions
"""

from datetime import datetime


def format_datetime(dt, format='%Y-%m-%d %H:%M'):
    """Format datetime object"""
    if isinstance(dt, str):
        dt = datetime.fromisoformat(dt.replace('Z', '+00:00'))
    return dt.strftime(format) if dt else ''


def format_date(dt, format='%Y-%m-%d'):
    """Format date"""
    if isinstance(dt, str):
        dt = datetime.fromisoformat(dt.replace('Z', '+00:00'))
    return dt.strftime(format) if dt else ''


def time_ago(dt):
    """Get human-readable time ago string"""
    if isinstance(dt, str):
        dt = datetime.fromisoformat(dt.replace('Z', '+00:00'))

    now = datetime.now(dt.tzinfo) if dt.tzinfo else datetime.now()
    diff = now - dt

    seconds = diff.total_seconds()

    if seconds < 60:
        return 'just now'
    elif seconds < 3600:
        minutes = int(seconds / 60)
        return f'{minutes}m ago'
    elif seconds < 86400:
        hours = int(seconds / 3600)
        return f'{hours}h ago'
    elif seconds < 604800:
        days = int(seconds / 86400)
        return f'{days}d ago'
    else:
        return format_date(dt)


def get_priority_class(priority):
    """Get CSS class for priority"""
    classes = {
        'P1': 'danger',
        'P2': 'warning',
        'P3': 'info',
        'P4': 'secondary',
        'critical': 'danger',
        'high': 'warning',
        'medium': 'info',
        'low': 'secondary'
    }
    return classes.get(priority, 'secondary')


def get_status_class(status):
    """Get CSS class for status"""
    classes = {
        'new': 'info',
        'open': 'primary',
        'in_progress': 'warning',
        'resolved': 'success',
        'closed': 'secondary',
        'pending': 'warning',
        'approved': 'success',
        'rejected': 'danger'
    }
    return classes.get(status.lower().replace(' ', '_'), 'secondary')
