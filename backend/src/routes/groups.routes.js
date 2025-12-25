/**
 * Group Management Routes
 */

const express = require('express');
const router = express.Router();
const groupsController = require('../controllers/groups.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

router.get('/', groupsController.getAll);
router.get('/:id', groupsController.getById);
router.post('/', groupsController.create);
router.put('/:id', groupsController.update);
router.delete('/:id', groupsController.delete);

// Group members
router.get('/:id/members', groupsController.getMembers);
router.post('/:id/members', groupsController.addMember);
router.delete('/:id/members/:userId', groupsController.removeMember);

module.exports = router;
