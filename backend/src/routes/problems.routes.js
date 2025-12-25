/**
 * Problem Management Routes
 */

const express = require('express');
const router = express.Router();
const problemsController = require('../controllers/problems.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

router.get('/', problemsController.getAll);
router.get('/:id', problemsController.getById);
router.post('/', problemsController.create);
router.put('/:id', problemsController.update);
router.delete('/:id', problemsController.delete);

// Linked incidents
router.get('/:id/incidents', problemsController.getLinkedIncidents);
router.post('/:id/incidents', problemsController.linkIncident);

module.exports = router;
