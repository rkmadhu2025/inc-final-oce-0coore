/**
 * Groups Controller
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
        sendResponse(res, { message: 'Group deleted' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getMembers = async (req, res) => {
    try {
        sendResponse(res, []);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.addMember = async (req, res) => {
    try {
        sendResponse(res, { message: 'Member added' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.removeMember = async (req, res) => {
    try {
        sendResponse(res, { message: 'Member removed' });
    } catch (error) {
        sendError(res, error.message);
    }
};
