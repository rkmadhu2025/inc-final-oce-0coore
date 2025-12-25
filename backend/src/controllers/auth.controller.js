/**
 * Authentication Controller
 */

const authService = require('../services/auth.service');
const { sendResponse, sendError } = require('../utils/response');

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        sendResponse(res, result);
    } catch (error) {
        sendError(res, error.message, 401);
    }
};

exports.register = async (req, res) => {
    try {
        const result = await authService.register(req.body);
        sendResponse(res, result, 201);
    } catch (error) {
        sendError(res, error.message, 400);
    }
};

exports.getCurrentUser = async (req, res) => {
    try {
        const user = await authService.getUserById(req.user.id);
        sendResponse(res, user);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.logout = async (req, res) => {
    try {
        await authService.logout(req.user.id);
        sendResponse(res, { message: 'Logged out successfully' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        await authService.forgotPassword(email);
        sendResponse(res, { message: 'Password reset email sent' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;
        await authService.resetPassword(token, password);
        sendResponse(res, { message: 'Password reset successful' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        await authService.changePassword(req.user.id, currentPassword, newPassword);
        sendResponse(res, { message: 'Password changed successfully' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        const result = await authService.refreshToken(refreshToken);
        sendResponse(res, result);
    } catch (error) {
        sendError(res, error.message, 401);
    }
};
