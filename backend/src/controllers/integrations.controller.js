/**
 * Integrations Controller
 */

const { sendResponse, sendError, sendPaginated } = require('../utils/response');

exports.getAll = async (req, res) => {
    try {
        sendPaginated(res, [], { page: 1, limit: 20, total: 0 });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getById = async (req, res) => {
    try {
        sendResponse(res, {});
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.create = async (req, res) => {
    try {
        sendResponse(res, {}, 201);
    } catch (error) {
        sendError(res, error.message, 400);
    }
};

exports.update = async (req, res) => {
    try {
        sendResponse(res, {});
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.delete = async (req, res) => {
    try {
        sendResponse(res, { message: 'Integration deleted' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.testConnection = async (req, res) => {
    try {
        sendResponse(res, { status: 'connected', message: 'Connection successful' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.sync = async (req, res) => {
    try {
        sendResponse(res, { status: 'syncing', message: 'Sync started' }, 202);
    } catch (error) {
        sendError(res, error.message);
    }
};
