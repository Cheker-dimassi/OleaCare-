const axios = require('axios');
const logger = require('../../middleware/logger');

class DeepSeekClient {
    constructor() {
        this.apiKey = process.env.DEEPSEEK_API_KEY;
        this.model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';
        this.apiUrl = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/v1/chat/completions';
        this.maxRetries = 2;

        if (!this.apiKey) {
            logger.warn('⚠️  DEEPSEEK_API_KEY not set - AI Agent will use fallback responses');
        }
    }

    /**
     * Send a chat request to DeepSeek API
     * @param {Array} messages - Array of {role, content} objects
     * @param {Object} options - Optional overrides (temperature, max_tokens)
     */
    async chat(messages, options = {}) {
        if (!this.apiKey) {
            return this._mockResponse(messages);
        }

        for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
            try {
                const response = await axios.post(
                    this.apiUrl,
                    {
                        model: this.model,
                        messages,
                        temperature: options.temperature ?? 0.7,
                        max_tokens: options.max_tokens ?? 2000,
                        stream: false
                    },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${this.apiKey}`
                        },
                        timeout: 30000
                    }
                );

                logger.info('DeepSeek API call successful', {
                    model: this.model,
                    usage: response.data.usage
                });

                return {
                    success: true,
                    content: response.data.choices[0].message.content,
                    usage: response.data.usage,
                    model: response.data.model
                };

            } catch (error) {
                const isLastAttempt = attempt === this.maxRetries;
                const status = error.response?.status;
                const errMsg = error.response?.data?.error?.message || error.message;

                logger.error(`DeepSeek API error (attempt ${attempt + 1}/${this.maxRetries + 1}):`, {
                    status,
                    error: errMsg
                });

                // Don't retry on client errors (4xx)
                if (status && status >= 400 && status < 500) {
                    break;
                }

                if (isLastAttempt) {
                    return {
                        success: false,
                        error: errMsg,
                        fallbackMessage: this._getFallbackMessage(messages)
                    };
                }

                // Wait 1 second before retry
                await new Promise(r => setTimeout(r, 1000));
            }
        }

        return {
            success: false,
            error: 'Max retries exceeded',
            fallbackMessage: this._getFallbackMessage(messages)
        };
    }

    /**
     * Mock response when API key not available (development/demo)
     */
    _mockResponse(messages) {
        const lastUserMsg = messages.findLast(m => m.role === 'user')?.content || '';
        const isArabic = /[\u0600-\u06FF]/.test(lastUserMsg);

        const mockContent = isArabic
            ? `🌿 **مرحباً!** (وضع تجريبي - بدون مفتاح API)\n\nسؤالك: "${lastUserMsg.substring(0, 50)}..."\n\n✅ المساعد الذكي يعمل بشكل صحيح!\n\nلتفعيل الردود الحقيقية:\n1. اذهب إلى platform.deepseek.com\n2. أنشئ مفتاح API مجاني\n3. ضعه في ملف \`.env\`:\n   \`DEEPSEEK_API_KEY=sk-your-key\``
            : `🌿 **Hello!** (Demo mode - no API key)\n\nYour question: "${lastUserMsg.substring(0, 50)}..."\n\n✅ AI Agent is working correctly!\n\nTo enable real responses:\n1. Go to platform.deepseek.com\n2. Create a free API key\n3. Add it to \`.env\`:\n   \`DEEPSEEK_API_KEY=sk-your-key\``;

        logger.info('DeepSeek mock response returned (no API key)');

        return {
            success: true,
            content: mockContent,
            usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
            model: 'mock'
        };
    }

    /**
     * Fallback message when API fails
     */
    _getFallbackMessage(messages) {
        const lastMsg = messages.findLast(m => m.role === 'user')?.content || '';
        const isArabic = /[\u0600-\u06FF]/.test(lastMsg);
        return isArabic
            ? 'عذراً، حدث خطأ في النظام. حاول مرة أخرى بعد قليل. 🙏'
            : 'Désolé, une erreur système s\'est produite. Réessayez dans quelques instants. 🙏';
    }
}

module.exports = new DeepSeekClient();
