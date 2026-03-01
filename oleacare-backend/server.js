require('dotenv').config();
const app = require('./src/app');
const logger = require('./src/middleware/logger');

const PORT = process.env.PORT || 3000;

/**
 * Try to connect to a service — logs success/failure but never crashes the server
 */
async function tryConnect(name, connectFn) {
    try {
        await connectFn();
    } catch (err) {
        logger.warn(`⚠️  ${name} unavailable — server continues without it: ${err.message}`);
    }
}

const startServer = async () => {
    logger.info('🚀 Starting OleaCare Backend Server...');

    // Connect to databases (non-fatal if unavailable)
    const { connectMongoDB, connectPostgreSQL } = require('./src/config/database');
    await tryConnect('MongoDB', connectMongoDB);
    await tryConnect('PostgreSQL', connectPostgreSQL);

    // Connect to MQTT (non-fatal)
    try {
        const { connectMQTT } = require('./src/config/mqtt');
        const mqttService = require('./src/services/iot/mqttService');
        await tryConnect('MQTT', connectMQTT);
        await tryConnect('MQTT service', () => mqttService.initialize());
    } catch (e) {
        logger.warn('⚠️  MQTT module error — skipping: ' + e.message);
    }

    // Start Express regardless of database state
    const server = app.listen(PORT, () => {
        logger.info(`✅ Server running on http://localhost:${PORT}`);
        logger.info(`💚 Health: http://localhost:${PORT}/health`);
        logger.info(`🤖 AI Agent: http://localhost:${PORT}/api/ai-agent/status`);
    });

    // Graceful shutdown
    const shutdown = async (signal) => {
        logger.info(`\n${signal} — shutting down…`);
        server.close(async () => {
            try {
                const mongoose = require('mongoose');
                if (mongoose.connection.readyState === 1) await mongoose.connection.close();
                const { sequelize } = require('./src/config/database');
                await sequelize.close();
            } catch (_) { }
            logger.info('👋 Shutdown complete');
            process.exit(0);
        });
        setTimeout(() => process.exit(1), 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('uncaughtException', (e) => { logger.error('💥 Uncaught:', e.message); });
    process.on('unhandledRejection', (r) => { logger.error('💥 Unhandled rejection:', r); });
};

startServer();
