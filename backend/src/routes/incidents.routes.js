/**
 * Incident Management Routes
 */

const express = require('express');
const router = express.Router();
const incidentsController = require('../controllers/incidents.controller');
const authMiddleware = require('../middleware/auth.middleware');
const { validateIncident } = require('../validators/incident.validator');

// Apply auth middleware to all routes
router.use(authMiddleware);

// CRUD operations
router.get('/', incidentsController.getAll);
router.get('/:id', incidentsController.getById);
router.post('/', validateIncident, incidentsController.create);
router.put('/:id', validateIncident, incidentsController.update);
router.delete('/:id', incidentsController.delete);

// Status operations
router.put('/:id/assign', incidentsController.assign);
router.put('/:id/resolve', incidentsController.resolve);
router.put('/:id/close', incidentsController.close);
router.put('/:id/reopen', incidentsController.reopen);

// Comments
router.get('/:id/comments', incidentsController.getComments);
router.post('/:id/comments', incidentsController.addComment);

// Related entities
router.get('/:id/related', incidentsController.getRelated);
router.post('/:id/link', incidentsController.linkIncident);

module.exports = router;
