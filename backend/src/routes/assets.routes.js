/**
 * Asset Management Routes (CMDB)
 */

const express = require('express');
const router = express.Router();
const assetsController = require('../controllers/assets.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

router.get('/', assetsController.getAll);
router.get('/:id', assetsController.getById);
router.post('/', assetsController.create);
router.put('/:id', assetsController.update);
router.delete('/:id', assetsController.delete);

// Related incidents
router.get('/:id/incidents', assetsController.getRelatedIncidents);

module.exports = router;
