/**
 * User Management Routes
 */

const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');
const authMiddleware = require('../middleware/auth.middleware');
const rbacMiddleware = require('../middleware/rbac.middleware');

router.use(authMiddleware);

router.get('/', usersController.getAll);
router.get('/:id', usersController.getById);
router.post('/', rbacMiddleware(['admin']), usersController.create);
router.put('/:id', usersController.update);
router.delete('/:id', rbacMiddleware(['admin']), usersController.delete);

// User status
router.put('/:id/activate', rbacMiddleware(['admin']), usersController.activate);
router.put('/:id/deactivate', rbacMiddleware(['admin']), usersController.deactivate);

module.exports = router;
