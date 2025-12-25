/**
 * API Routes Aggregator
 */

const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const incidentsRoutes = require('./incidents.routes');
const changesRoutes = require('./changes.routes');
const problemsRoutes = require('./problems.routes');
const assetsRoutes = require('./assets.routes');
const networkRoutes = require('./network.routes');
const usersRoutes = require('./users.routes');
const groupsRoutes = require('./groups.routes');
const analyticsRoutes = require('./analytics.routes');
const integrationsRoutes = require('./integrations.routes');

// Mount routes
router.use('/auth', authRoutes);
router.use('/incidents', incidentsRoutes);
router.use('/changes', changesRoutes);
router.use('/problems', problemsRoutes);
router.use('/assets', assetsRoutes);
router.use('/network', networkRoutes);
router.use('/users', usersRoutes);
router.use('/groups', groupsRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/integrations', integrationsRoutes);

module.exports = router;
