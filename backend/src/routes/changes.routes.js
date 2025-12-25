/**
 * Change Management Routes
 */

const express = require('express');
const router = express.Router();
const changesController = require('../controllers/changes.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

// CRUD
router.get('/', changesController.getAll);
router.get('/calendar', changesController.getCalendar);
router.get('/:id', changesController.getById);
router.post('/', changesController.create);
router.put('/:id', changesController.update);
router.delete('/:id', changesController.delete);

// Workflow
router.put('/:id/submit', changesController.submit);
router.put('/:id/approve', changesController.approve);
router.put('/:id/reject', changesController.reject);
router.put('/:id/implement', changesController.implement);
router.put('/:id/close', changesController.close);

module.exports = router;
