/**
 * Users Controller
 */

const { sendResponse, sendError, sendPaginated } = require('../utils/response');

exports.getAll = async (req, res) => {
    try {
        // TODO: Implement service
        sendPaginated(res, [], { page: 1, limit: 20, total: 0 });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getById = async (req, res) => {
    try {
        // TODO: Implement service
        sendResponse(res, {});
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.create = async (req, res) => {
    try {
        // TODO: Implement service
        sendResponse(res, {}, 201);
    } catch (error) {
        sendError(res, error.message, 400);
    }
};

exports.update = async (req, res) => {
    try {
        // TODO: Implement service
        sendResponse(res, {});
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.delete = async (req, res) => {
    try {
        // TODO: Implement service
        sendResponse(res, { message: 'User deleted' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.activate = async (req, res) => {
    try {
        // TODO: Implement service
        sendResponse(res, { message: 'User activated' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.deactivate = async (req, res) => {
    try {
        // TODO: Implement service
        sendResponse(res, { message: 'User deactivated' });
    } catch (error) {
        sendError(res, error.message);
    }
};
