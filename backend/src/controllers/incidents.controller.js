/**
 * Incidents Controller
 */

const incidentsService = require('../services/incidents.service');
const { sendResponse, sendError, sendPaginated } = require('../utils/response');

exports.getAll = async (req, res) => {
    try {
        const { page = 1, limit = 20, status, priority, search, sort } = req.query;
        const result = await incidentsService.getAll({ page, limit, status, priority, search, sort });
        sendPaginated(res, result.data, result.pagination);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getById = async (req, res) => {
    try {
        const incident = await incidentsService.getById(req.params.id);
        if (!incident) {
            return sendError(res, 'Incident not found', 404);
        }
        sendResponse(res, incident);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.create = async (req, res) => {
    try {
        const incident = await incidentsService.create(req.body, req.user.id);
        sendResponse(res, incident, 201);
    } catch (error) {
        sendError(res, error.message, 400);
    }
};

exports.update = async (req, res) => {
    try {
        const incident = await incidentsService.update(req.params.id, req.body, req.user.id);
        sendResponse(res, incident);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.delete = async (req, res) => {
    try {
        await incidentsService.delete(req.params.id);
        sendResponse(res, { message: 'Incident deleted successfully' });
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.assign = async (req, res) => {
    try {
        const { assignedTo, assignedGroup } = req.body;
        const incident = await incidentsService.assign(req.params.id, assignedTo, assignedGroup, req.user.id);
        sendResponse(res, incident);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.resolve = async (req, res) => {
    try {
        const { resolution, rootCause } = req.body;
        const incident = await incidentsService.resolve(req.params.id, resolution, rootCause, req.user.id);
        sendResponse(res, incident);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.close = async (req, res) => {
    try {
        const incident = await incidentsService.close(req.params.id, req.user.id);
        sendResponse(res, incident);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.reopen = async (req, res) => {
    try {
        const { reason } = req.body;
        const incident = await incidentsService.reopen(req.params.id, reason, req.user.id);
        sendResponse(res, incident);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getComments = async (req, res) => {
    try {
        const comments = await incidentsService.getComments(req.params.id);
        sendResponse(res, comments);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.addComment = async (req, res) => {
    try {
        const { content, type, isPublic } = req.body;
        const comment = await incidentsService.addComment(req.params.id, content, type, isPublic, req.user.id);
        sendResponse(res, comment, 201);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.getRelated = async (req, res) => {
    try {
        const related = await incidentsService.getRelated(req.params.id);
        sendResponse(res, related);
    } catch (error) {
        sendError(res, error.message);
    }
};

exports.linkIncident = async (req, res) => {
    try {
        const { relatedIncidentId, relationType } = req.body;
        await incidentsService.linkIncident(req.params.id, relatedIncidentId, relationType);
        sendResponse(res, { message: 'Incidents linked successfully' });
    } catch (error) {
        sendError(res, error.message);
    }
};
