"""
Authentication Routes - Login, Register, Logout
"""

from flask import Blueprint, render_template, redirect, url_for, flash, request, session, current_app
import requests
import os

auth_bp = Blueprint('auth', __name__)


def get_api_base_url():
    """Get API base URL from environment or config"""
    return os.getenv('API_BASE_URL', current_app.config.get('API_BASE_URL', 'http://localhost:3000/api/v1'))


@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    """User login page"""
    # If already logged in, redirect to dashboard
    if session.get('token'):
        return redirect(url_for('dashboard.index'))

    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')

        try:
            # Call backend API for authentication
            api_url = get_api_base_url()
            response = requests.post(
                f'{api_url}/auth/login',
                json={'email': email, 'password': password},
                timeout=10
            )

            data = response.json()

            if data.get('success'):
                # Store token and user info in session
                session['token'] = data['data']['token']
                session['user'] = data['data']['user']
                flash('Login successful!', 'success')
                return redirect(url_for('dashboard.index'))
            else:
                flash(data.get('message', 'Invalid credentials'), 'error')
        except requests.exceptions.ConnectionError:
            flash('Cannot connect to backend server. Please try again.', 'error')
        except requests.exceptions.Timeout:
            flash('Server timeout. Please try again.', 'error')
        except Exception as e:
            flash(f'Login error: {str(e)}', 'error')

    return render_template('auth/login.html')


@auth_bp.route('/register', methods=['GET', 'POST'])
def register():
    """User registration page"""
    if request.method == 'POST':
        first_name = request.form.get('first_name')
        last_name = request.form.get('last_name')
        email = request.form.get('email')
        organization = request.form.get('organization', '')
        password = request.form.get('password')
        confirm_password = request.form.get('confirm_password')

        # Validation
        if not all([first_name, last_name, email, password]):
            flash('Please fill in all required fields.', 'error')
            return render_template('auth/register.html')

        if password != confirm_password:
            flash('Passwords do not match.', 'error')
            return render_template('auth/register.html')

        if len(password) < 8:
            flash('Password must be at least 8 characters.', 'error')
            return render_template('auth/register.html')

        try:
            # Call backend API for registration
            api_url = get_api_base_url()
            response = requests.post(
                f'{api_url}/auth/register',
                json={
                    'first_name': first_name,
                    'last_name': last_name,
                    'email': email,
                    'organization': organization,
                    'password': password
                },
                timeout=10
            )

            data = response.json()

            if data.get('success'):
                flash('Registration successful! Please login.', 'success')
                return redirect(url_for('auth.login'))
            else:
                flash(data.get('message', 'Registration failed. Please try again.'), 'error')
        except requests.exceptions.ConnectionError:
            flash('Cannot connect to backend server. Please try again.', 'error')
        except requests.exceptions.Timeout:
            flash('Server timeout. Please try again.', 'error')
        except Exception as e:
            flash(f'Registration error: {str(e)}', 'error')

    return render_template('auth/register.html')


@auth_bp.route('/logout')
def logout():
    """User logout"""
    token = session.get('token')

    if token:
        try:
            # Optionally call backend logout API
            api_url = get_api_base_url()
            requests.post(
                f'{api_url}/auth/logout',
                headers={'Authorization': f'Bearer {token}'},
                timeout=5
            )
        except:
            pass  # Ignore errors on logout API call

    session.clear()
    flash('You have been logged out.', 'info')
    return redirect(url_for('auth.login'))


@auth_bp.route('/forgot-password', methods=['GET', 'POST'])
def forgot_password():
    """Forgot password page"""
    if request.method == 'POST':
        email = request.form.get('email')

        try:
            api_url = get_api_base_url()
            response = requests.post(
                f'{api_url}/auth/forgot-password',
                json={'email': email},
                timeout=10
            )

            data = response.json()

            if data.get('success'):
                flash('Password reset link sent to your email.', 'success')
            else:
                flash(data.get('message', 'Unable to send reset link.'), 'error')
        except:
            flash('Unable to process request. Please try again.', 'error')

    return render_template('auth/forgot_password.html')
