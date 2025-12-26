"""
Dashboard Routes - Main Operations Dashboard
"""

from flask import Blueprint, render_template, session, redirect, url_for
import requests
import os
from ..utils.decorators import login_required_api

dashboard_bp = Blueprint('dashboard', __name__)


def get_api_base_url():
    """Get API base URL from environment"""
    return os.getenv('API_BASE_URL', 'http://localhost:3000/api/v1')


def get_auth_headers():
    """Get authorization headers"""
    token = session.get('token')
    return {'Authorization': f'Bearer {token}'} if token else {}


@dashboard_bp.route('/')
def index_redirect():
    """Redirect root to dashboard or login"""
    if session.get('token'):
        return redirect(url_for('dashboard.index'))
    return redirect(url_for('auth.login'))


@dashboard_bp.route('/dashboard')
@login_required_api
def index():
    """Main operations dashboard"""
    api_url = get_api_base_url()
    headers = get_auth_headers()

    # Default data
    dashboard_data = {
        'critical_incidents': 0,
        'open_incidents': 0,
        'avg_mttr': '0m',
        'sla_compliance': '0%',
        'recent_incidents': [],
        'incident_trend': {
            'labels': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            'values': [0, 0, 0, 0, 0, 0, 0]
        },
        'recent_activity': []
    }

    try:
        # Fetch dashboard analytics
        response = requests.get(
            f'{api_url}/analytics/dashboard',
            headers=headers,
            timeout=10
        )

        if response.status_code == 200:
            data = response.json()
            if data.get('success'):
                analytics = data.get('data', {})
                dashboard_data['critical_incidents'] = analytics.get('critical_incidents', 0)
                dashboard_data['open_incidents'] = analytics.get('open_incidents', 0)
                dashboard_data['avg_mttr'] = analytics.get('avg_mttr', '0m')
                dashboard_data['sla_compliance'] = analytics.get('sla_compliance', '0%')
    except Exception as e:
        print(f"Dashboard analytics error: {e}")

    try:
        # Fetch recent incidents
        response = requests.get(
            f'{api_url}/incidents?limit=5&sort=created_at:desc',
            headers=headers,
            timeout=10
        )

        if response.status_code == 200:
            data = response.json()
            if data.get('success'):
                dashboard_data['recent_incidents'] = data.get('data', {}).get('incidents', [])
    except Exception as e:
        print(f"Recent incidents error: {e}")

    try:
        # Fetch incident trend data
        response = requests.get(
            f'{api_url}/analytics/incident-trend?days=7',
            headers=headers,
            timeout=10
        )

        if response.status_code == 200:
            data = response.json()
            if data.get('success'):
                trend = data.get('data', {})
                dashboard_data['incident_trend'] = {
                    'labels': trend.get('labels', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']),
                    'values': trend.get('values', [0, 0, 0, 0, 0, 0, 0])
                }
    except Exception as e:
        print(f"Incident trend error: {e}")

    return render_template(
        'dashboard/index.html',
        user=session.get('user', {}),
        dashboard=dashboard_data
    )
