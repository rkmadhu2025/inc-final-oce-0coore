/**
 * Role-Based Access Control Middleware
 */

const { sendError } = require('../utils/response');

module.exports = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return sendError(res, 'Unauthorized', 401);
        }

        const userRole = req.user.role;

        if (!allowedRoles.includes(userRole)) {
            return sendError(res, 'Insufficient permissions', 403);
        }

        next();
    };
};
