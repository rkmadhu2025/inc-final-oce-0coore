/**
 * LinkedEye-FinSpot Backend API
 * Enterprise Incident Management Platform
 */

require('dotenv').config();
const app = require('./app');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
    logger.info(`
    ╔═══════════════════════════════════════════════════════════╗
    ║                                                           ║
    ║   LinkedEye-FinSpot Backend API                          ║
    ║   Enterprise Incident Management Platform                 ║
    ║                                                           ║
    ║   Server running on port ${PORT}                            ║
    ║   Environment: ${process.env.NODE_ENV || 'development'}                            ║
    ║   API Version: ${process.env.API_VERSION || 'v1'}                                    ║
    ║                                                           ║
    ╚═══════════════════════════════════════════════════════════╝
    `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    logger.error('Unhandled Rejection:', err);
    process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    logger.error('Uncaught Exception:', err);
    process.exit(1);
});
