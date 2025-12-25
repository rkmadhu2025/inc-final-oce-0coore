/**
 * Analytics Routes
 */

const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

// Dashboard
router.get('/dashboard', analyticsController.getDashboard);

// Incident analytics
router.get('/incidents', analyticsController.getIncidentAnalytics);
router.get('/mttr', analyticsController.getMTTR);
router.get('/sla', analyticsController.getSLAMetrics);
router.get('/trends', analyticsController.getTrends);

// Charts data
router.get('/charts/:chartType', analyticsController.getChartData);

// Reports
router.get('/reports', analyticsController.getReports);
router.post('/reports/generate', analyticsController.generateReport);
router.get('/reports/:id/download', analyticsController.downloadReport);

module.exports = router;
