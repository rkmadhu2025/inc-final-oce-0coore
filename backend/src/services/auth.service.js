/**
 * Authentication Service
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

// Simulated user store (replace with database)
const users = new Map();

// Create demo user
users.set('admin@linkedeye.com', {
    id: uuidv4(),
    email: 'admin@linkedeye.com',
    password: bcrypt.hashSync('demo123', 10),
    first_name: 'Admin',
    last_name: 'User',
    role: 'admin',
    is_active: true,
    created_at: new Date()
});

const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
};

const generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
    );
};

exports.login = async (email, password) => {
    const user = users.get(email);

    if (!user) {
        throw new Error('Invalid credentials');
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
        throw new Error('Invalid credentials');
    }

    if (!user.is_active) {
        throw new Error('Account is deactivated');
    }

    const token = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    return {
        success: true,
        token,
        refreshToken,
        user: {
            id: user.id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name,
            role: user.role
        }
    };
};

exports.register = async (data) => {
    const { email, password, first_name, last_name, organization } = data;

    if (users.has(email)) {
        throw new Error('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
        id: uuidv4(),
        email,
        password: hashedPassword,
        first_name,
        last_name,
        organization,
        role: 'user',
        is_active: true,
        created_at: new Date()
    };

    users.set(email, user);

    return {
        success: true,
        message: 'Registration successful',
        user: {
            id: user.id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name
        }
    };
};

exports.getUserById = async (id) => {
    for (const user of users.values()) {
        if (user.id === id) {
            return {
                id: user.id,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name,
                role: user.role
            };
        }
    }
    throw new Error('User not found');
};

exports.logout = async (userId) => {
    // Invalidate token (implement token blacklist in production)
    return true;
};

exports.forgotPassword = async (email) => {
    const user = users.get(email);
    if (!user) {
        // Don't reveal if email exists
        return true;
    }
    // TODO: Send password reset email
    return true;
};

exports.resetPassword = async (token, newPassword) => {
    // TODO: Verify token and reset password
    throw new Error('Not implemented');
};

exports.changePassword = async (userId, currentPassword, newPassword) => {
    // TODO: Implement password change
    throw new Error('Not implemented');
};

exports.refreshToken = async (refreshToken) => {
    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET || 'secret');
        const user = await this.getUserById(decoded.id);
        const token = generateToken(user);

        return {
            success: true,
            token
        };
    } catch (error) {
        throw new Error('Invalid refresh token');
    }
};
