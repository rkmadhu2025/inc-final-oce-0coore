/**
 * Integration Routes
 */

const express = require('express');
const router = express.Router();
const integrationsController = require('../controllers/integrations.controller');
const authMiddleware = require('../middleware/auth.middleware');
const rbacMiddleware = require('../middleware/rbac.middleware');

router.use(authMiddleware);

router.get('/', integrationsController.getAll);
router.get('/:id', integrationsController.getById);
router.post('/', rbacMiddleware(['admin']), integrationsController.create);
router.put('/:id', rbacMiddleware(['admin']), integrationsController.update);
router.delete('/:id', rbacMiddleware(['admin']), integrationsController.delete);

// Integration actions
router.post('/:id/test', integrationsController.testConnection);
router.post('/:id/sync', integrationsController.sync);

module.exports = router;
