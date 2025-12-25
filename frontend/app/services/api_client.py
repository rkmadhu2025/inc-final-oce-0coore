"""
API Client for Backend Communication
"""

import requests
from flask import session, current_app


class APIClient:
    """HTTP Client for Node.js Backend API"""

    def __init__(self):
        self.base_url = None
        self.timeout = 30

    def _get_base_url(self):
        """Get base URL from config"""
        if not self.base_url:
            self.base_url = current_app.config.get('API_BASE_URL', 'http://localhost:3000/api/v1')
        return self.base_url

    def _get_headers(self):
        """Get headers with auth token"""
        headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
        token = session.get('token')
        if token:
            headers['Authorization'] = f'Bearer {token}'
        return headers

    def get(self, endpoint, params=None, **kwargs):
        """GET request"""
        url = f"{self._get_base_url()}{endpoint}"
        response = requests.get(
            url,
            params=params,
            headers=self._get_headers(),
            timeout=self.timeout,
            **kwargs
        )
        return response.json()

    def post(self, endpoint, data=None, **kwargs):
        """POST request"""
        url = f"{self._get_base_url()}{endpoint}"
        response = requests.post(
            url,
            json=data,
            headers=self._get_headers(),
            timeout=self.timeout,
            **kwargs
        )
        return response.json()

    def put(self, endpoint, data=None, **kwargs):
        """PUT request"""
        url = f"{self._get_base_url()}{endpoint}"
        response = requests.put(
            url,
            json=data,
            headers=self._get_headers(),
            timeout=self.timeout,
            **kwargs
        )
        return response.json()

    def delete(self, endpoint, **kwargs):
        """DELETE request"""
        url = f"{self._get_base_url()}{endpoint}"
        response = requests.delete(
            url,
            headers=self._get_headers(),
            timeout=self.timeout,
            **kwargs
        )
        return response.json()
