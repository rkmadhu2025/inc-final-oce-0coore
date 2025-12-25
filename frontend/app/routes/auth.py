"""
Authentication Routes - Login, Register, Logout
"""

from flask import Blueprint, render_template, redirect, url_for, flash, request, session
import requests

auth_bp = Blueprint('auth', __name__)

API_BASE_URL = 'http://localhost:3000/api/v1'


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
            response = requests.post(
                f'{API_BASE_URL}/auth/login',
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
        except Exception as e:
            flash(f'Login error: {str(e)}', 'error')

    return render_template('auth/login.html')


@auth_bp.route('/register', methods=['GET', 'POST'])
def register():
    """User registration page"""
    if request.method == 'POST':
        # TODO: Implement API call to backend
        flash('Registration functionality - connect to backend API', 'info')
    return render_template('auth/register.html')


@auth_bp.route('/logout')
def logout():
    """User logout"""
    session.clear()
    flash('You have been logged out.', 'info')
    return redirect(url_for('auth.login'))
