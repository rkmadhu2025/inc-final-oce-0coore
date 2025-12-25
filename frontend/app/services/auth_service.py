"""
Authentication Service
"""

from .api_client import APIClient


class AuthService:
    """Authentication service for user management"""

    def __init__(self):
        self.api = APIClient()

    def login(self, email, password):
        """Login user"""
        try:
            response = self.api.post('/auth/login', {
                'email': email,
                'password': password
            })
            return response
        except Exception as e:
            return {'success': False, 'message': str(e)}

    def register(self, data):
        """Register new user"""
        try:
            response = self.api.post('/auth/register', data)
            return response
        except Exception as e:
            return {'success': False, 'message': str(e)}

    def logout(self):
        """Logout user"""
        try:
            response = self.api.post('/auth/logout')
            return response
        except Exception as e:
            return {'success': False, 'message': str(e)}

    def forgot_password(self, email):
        """Request password reset"""
        try:
            response = self.api.post('/auth/forgot-password', {'email': email})
            return response
        except Exception as e:
            return {'success': False, 'message': str(e)}

    def reset_password(self, token, password):
        """Reset password with token"""
        try:
            response = self.api.post('/auth/reset-password', {
                'token': token,
                'password': password
            })
            return response
        except Exception as e:
            return {'success': False, 'message': str(e)}

    def get_current_user(self):
        """Get current logged in user"""
        try:
            response = self.api.get('/auth/me')
            return response
        except Exception as e:
            return {'success': False, 'message': str(e)}
