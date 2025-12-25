/**
 * Network Management Routes
 */

const express = require('express');
const router = express.Router();
const networkController = require('../controllers/network.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

// Topology
router.get('/topology', networkController.getTopology);

// Devices
router.get('/devices', networkController.getAllDevices);
router.get('/devices/:id', networkController.getDeviceById);
router.post('/devices', networkController.createDevice);
router.put('/devices/:id', networkController.updateDevice);
router.delete('/devices/:id', networkController.deleteDevice);

// Device metrics
router.get('/devices/:id/metrics', networkController.getDeviceMetrics);

module.exports = router;
