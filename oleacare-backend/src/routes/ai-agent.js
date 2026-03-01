const express = require('express');
const router = express.Router();
const agentOrchestrator = require('../services/ai/agentOrchestrator');
const { authenticateToken } = require('../middleware/auth');
const logger = require('../middleware/logger');

// Rate limiting per route (basic in-memory)
const queryTimestamps = new Map();
const RATE_LIMIT_MS = 3000; // 3 seconds between requests per farmer

function aiRateLimit(req, res, next) {
    const userId = req.user?.id || req.ip;
    const last = queryTimestamps.get(userId) || 0;
    if (Date.now() - last < RATE_LIMIT_MS) {
        return res.status(429).json({
            success: false,
            error: 'Too many requests. Please wait a moment before sending another message.'
        });
    }
    queryTimestamps.set(userId, Date.now());
    next();
}

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/ai-agent/chat
// Authenticated route — uses real farm sensor data in the response
// Body: { message: string, language?: "ar"|"fr"|"en" }
// ─────────────────────────────────────────────────────────────────────────────
router.post('/chat', authenticateToken, aiRateLimit, async (req, res) => {
    try {
        const { message, language } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({ success: false, error: 'Message is required' });
        }

        const farmerId = req.user.id;
        const farmId = req.user.farm_id || req.query.farm_id;

        logger.info('AI chat request', { farmerId, farmId, language, messagePreview: message.substring(0, 40) });

        const response = await agentOrchestrator.handleFarmerQuery(
            farmerId,
            farmId,
            message.trim(),
            language || 'ar'
        );

        return res.json({
            ...response,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        logger.error('AI chat endpoint error:', error.message);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
});

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/ai-agent/simple
// Public / no-auth route — for demo and testing (no farm sensor context)
// Body: { message: string, language?: "ar"|"fr"|"en" }
// ─────────────────────────────────────────────────────────────────────────────
router.post('/simple', async (req, res) => {
    try {
        const { message, language } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({ success: false, error: 'Message is required' });
        }

        const response = await agentOrchestrator.simpleQuery(
            message.trim(),
            language || 'ar'
        );

        return res.json({
            ...response,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        logger.error('AI simple endpoint error:', error.message);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/ai-agent/history
// Get conversation history for current farmer
// ─────────────────────────────────────────────────────────────────────────────
router.get('/history', authenticateToken, (req, res) => {
    try {
        const summary = agentOrchestrator.getConversationSummary(req.user.id);
        res.json({ success: true, ...summary });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /api/ai-agent/history
// Clear conversation history (start fresh)
// ─────────────────────────────────────────────────────────────────────────────
router.delete('/history', authenticateToken, (req, res) => {
    agentOrchestrator.clearHistory(req.user.id);
    res.json({ success: true, message: 'Conversation history cleared' });
});

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/ai-agent/status
// Check agent health (API key set, model configured)
// ─────────────────────────────────────────────────────────────────────────────
router.get('/status', (req, res) => {
    res.json({
        success: true,
        status: 'online',
        model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
        apiKeyConfigured: !!process.env.DEEPSEEK_API_KEY,
        languages: ['ar', 'fr', 'en']
    });
});

module.exports = router;
