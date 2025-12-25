/**
 * Changes Controller
 */

const changesService = require('../services/changes.service');
const { sendResponse, sendError, sendPaginated } = require('../utils/response');

exports.getAll = async (req, res) => {
    try {
        const { page = 1, limit = 20, status, type, search } = req.query;
        const result = await changesService.getAll({ page, limit, status, type, search });
        sendPaginated(res, result.data, result.pagination);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getCalendar = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        const events = await changesService.getCalendarEvents(startDate, endDate);
        sendResponse(res, events);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getById = async (req, res) => {
    try {
        const change = await changesService.getById(req.params.id);
        if (!change) {
            return sendError(res, 'Change not found', 404);
        }
        sendResponse(res, change);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.create = async (req, res) => {
    try {
        const change = await changesService.create(req.body, req.user.id);
        sendResponse(res, change, 201);
    } catch (error) {
        sendError(res, error.message, 400);
    }
};

exports.update = async (req, res) => {
    try {
        const change = await changesService.update(req.params.id, req.body, req.user.id);
        sendResponse(res, change);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.delete = async (req, res) => {
    try {
        await changesService.delete(req.params.id);
        sendResponse(res, { message: 'Change deleted successfully' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.submit = async (req, res) => {
    try {
        const change = await changesService.submit(req.params.id, req.user.id);
        sendResponse(res, change);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.approve = async (req, res) => {
    try {
        const change = await changesService.approve(req.params.id, req.user.id);
        sendResponse(res, change);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.reject = async (req, res) => {
    try {
        const { reason } = req.body;
        const change = await changesService.reject(req.params.id, reason, req.user.id);
        sendResponse(res, change);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.implement = async (req, res) => {
    try {
        const change = await changesService.implement(req.params.id, req.user.id);
        sendResponse(res, change);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.close = async (req, res) => {
    try {
        const { outcome } = req.body;
        const change = await changesService.close(req.params.id, outcome, req.user.id);
        sendResponse(res, change);
    } catch (error) {
        sendError(res, error.message);
    }
};
