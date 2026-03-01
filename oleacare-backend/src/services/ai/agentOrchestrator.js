const deepseekClient = require('./deepseekClient');
const contextBuilder = require('./contextBuilder');
const promptTemplates = require('./promptTemplates');
const logger = require('../../middleware/logger');

// In-memory conversation history (per farmer session)
// In production, persist to Redis or MongoDB
const conversationStore = new Map();
const MAX_HISTORY_LENGTH = 20;
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

class AgentOrchestrator {

    /**
     * Main entry point — handle a farmer's chat message
     *
     * @param {string} farmerId   - Farmer's user ID
     * @param {string} farmId     - Their farm ID (for sensor context)
     * @param {string} userMessage - The question in Arabic/French/English
     * @param {string} language   - 'ar' | 'fr' | 'en'
     * @returns {Object} { success, message, usage, sessionId }
     */
    async handleFarmerQuery(farmerId, farmId, userMessage, language = 'ar') {
        const sessionId = `${farmerId}`;
        const startTime = Date.now();

        logger.info('🤖 Agent processing query', { farmerId, farmId, language });

        try {
            // 1. Fetch real-time farm context from IoT sensors
            const farmContext = farmId
                ? await contextBuilder.getFarmContext(farmId)
                : null;

            // 2. Get or initialize conversation history
            const history = this._getHistory(sessionId);

            // 3. Build the full message array (system prompt + history + context + question)
            const messages = promptTemplates.buildMessages(
                userMessage,
                farmContext,
                history,
                language
            );

            // 4. Call DeepSeek
            const response = await deepseekClient.chat(messages, {
                temperature: 0.7,
                max_tokens: 2000
            });

            if (!response.success) {
                return {
                    success: false,
                    message: response.fallbackMessage,
                    error: response.error
                };
            }

            // 5. Update conversation history
            this._updateHistory(sessionId, userMessage, response.content);

            // 6. Log performance
            const elapsed = Date.now() - startTime;
            logger.info('✅ Agent response generated', {
                farmerId,
                elapsed: `${elapsed}ms`,
                tokens: response.usage?.total_tokens
            });

            return {
                success: true,
                message: response.content,
                usage: response.usage,
                sessionId,
                elapsed
            };

        } catch (error) {
            logger.error('❌ AgentOrchestrator error:', error.message);
            return {
                success: false,
                message: language === 'ar'
                    ? 'عذراً، حدث خطأ. حاول مرة أخرى. 🙏'
                    : 'Désolé, une erreur s\'est produite. Réessayez. 🙏',
                error: error.message
            };
        }
    }

    /**
     * Simple query without farm context — for general olive farming questions
     */
    async simpleQuery(userMessage, language = 'ar') {
        logger.info('🤖 Simple agent query', { language });

        const messages = promptTemplates.buildMessages(userMessage, null, [], language);
        const response = await deepseekClient.chat(messages, {
            temperature: 0.8,
            max_tokens: 1500
        });

        return response;
    }

    /**
     * Clear conversation history for a farmer (new session)
     */
    clearHistory(farmerId) {
        conversationStore.delete(farmerId);
        logger.info(`Conversation history cleared for farmer ${farmerId}`);
    }

    /**
     * Get conversation history summary (for dashboard display)
     */
    getConversationSummary(farmerId) {
        const history = conversationStore.get(farmerId);
        if (!history) return { messageCount: 0, history: [] };

        return {
            messageCount: history.messages.length,
            lastActivity: new Date(history.lastActivity).toISOString(),
            history: history.messages.map(m => ({
                role: m.role,
                preview: m.content.substring(0, 80) + (m.content.length > 80 ? '...' : ''),
                timestamp: m.timestamp
            }))
        };
    }

    // --- Private session management ---

    _getHistory(sessionId) {
        const session = conversationStore.get(sessionId);
        if (!session) return [];

        // Expire old sessions
        if (Date.now() - session.lastActivity > SESSION_TTL_MS) {
            conversationStore.delete(sessionId);
            return [];
        }

        return session.messages;
    }

    _updateHistory(sessionId, userMessage, agentReply) {
        const existing = conversationStore.get(sessionId) || { messages: [], lastActivity: 0 };

        const updatedMessages = [
            ...existing.messages,
            { role: 'user', content: userMessage, timestamp: new Date().toISOString() },
            { role: 'assistant', content: agentReply, timestamp: new Date().toISOString() }
        ];

        // Keep only last MAX_HISTORY_LENGTH messages
        const trimmed = updatedMessages.slice(-MAX_HISTORY_LENGTH);

        conversationStore.set(sessionId, {
            messages: trimmed,
            lastActivity: Date.now()
        });
    }
}

module.exports = new AgentOrchestrator();
