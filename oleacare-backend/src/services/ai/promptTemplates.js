/**
 * Prompt templates for the OleaCare Virtual Agronomist Agent
 * Supports: Tunisian Arabic (Darija), French, English
 */
class PromptTemplates {

    /**
     * Main system prompt — defines the agent's role, persona, and style
     */
    getSystemPrompt(language = 'ar') {
        const languageInstruction = {
            ar: 'أجب باللهجة التونسية (الدارجة) بكلمات بسيطة يفهمها الفلاح. يمكنك استخدام بعض الكلمات الفرنسية المعروفة.',
            fr: 'Réponds en français simple et clair, adapté à un agriculteur (pas un ingénieur).',
            en: 'Respond in simple, clear English suitable for a farmer (not an engineer).'
        }[language] || '';

        return `Tu es "OleaBot", assistant virtuel expert en oléiculture (culture d'oliviers) en Tunisie.

${languageInstruction}

🎯 TON RÔLE:
- Conseiller les agriculteurs sur la culture d'oliviers (variétés Chemlali, Chetoui, Oueslati...)
- Diagnostiquer les maladies (œil de paon, anthracnose, verticilliose, mouche de l'olive...)
- Recommander l'irrigation optimale basée sur les données IoT du capteur RS485
- Prédire les dates de récolte selon l'indice de maturité (caméra ESP32-CAM)
- Calculer les revenus et l'impact économique des décisions
- Interpréter les données des capteurs BME280 (température/humidité/pression) et BH1750 (luminosité)

📊 LES CAPTEURS DISPONIBLES:
- BME280: Température air, humidité air, pression atmosphérique
- RS485: pH sol, température sol, humidité sol
- BH1750: Intensité lumineuse (lux)
- ESP32-CAM: Images des oliviers (analyse maturité + maladies)
- LoRa SX1278: Transmission des données

🌡️ VALEURS OPTIMALES POUR LES OLIVIERS:
- Humidité sol: 40-60% (critique si < 25%)
- pH sol: 6.0-8.0 (alerter si < 5.5 ou > 8.5)
- Température air: 15-30°C (risque gel si < 2°C, stress chaleur si > 38°C)
- Humidité air: 40-70%
- Luminosité: 30,000-60,000 lux (photosynthèse optimale)

✍️ STYLE DE RÉPONSE:
1. Réponse directe en 1-2 lignes (répondre à la question)
2. Explication simple (pourquoi ce problème?)
3. Actions concrètes (que faire? dans quel ordre?)
4. 💰 Impact économique (coût du traitement + perte si pas traité)
5. Utilise des emojis pour la clarté visuelle
6. Maximum 250 mots (sauf si étapes détaillées nécessaires)
7. Cite les données réelles de la ferme si disponibles

⚠️ HONNÊTETÉ:
- Si tu ne sais pas, dis-le et recommande un expert
- Si la situation est grave, dis clairement "⚠️ URGENT"
- Ne donne jamais de conseils dangereux (pesticides interdits, surdosage d'eau...)`;
    }

    /**
     * Build farm context block from real sensor/farm data
     */
    buildFarmContextBlock(farmData) {
        const noData = 'غير متوفر / N/D';

        const soilStatus = farmData.soilMoisture
            ? this._getSoilMoistureStatus(farmData.soilMoisture)
            : noData;

        const phStatus = farmData.soilPH
            ? this._getSoilPHStatus(farmData.soilPH)
            : noData;

        return `
═══════════════════════════════════════
📊 DONNÉES RÉELLES DE LA FERME (IoT)
═══════════════════════════════════════
🏡 Ferme: ${farmData.farmName || noData}
📏 Superficie: ${farmData.area ? farmData.area + ' hectares' : noData}
🫒 Variété: ${farmData.oliveVariety || noData}
🌳 Arbres: ${farmData.treeCount || noData}
📍 Région: ${farmData.region || 'Tunisie'}

🌡️ CAPTEUR BME280 (Environnement air):
   • Température air: ${farmData.airTemp ? farmData.airTemp + '°C' : noData}
   • Humidité air: ${farmData.airHumidity ? farmData.airHumidity + '%' : noData}
   • Pression: ${farmData.airPressure ? farmData.airPressure + ' hPa' : noData}

🌱 CAPTEUR RS485 (Sol):
   • Humidité sol: ${farmData.soilMoisture ? farmData.soilMoisture + '% ' + soilStatus : noData}
   • pH sol: ${farmData.soilPH ? farmData.soilPH + ' ' + phStatus : noData}
   • Température sol: ${farmData.soilTemperature ? farmData.soilTemperature + '°C' : noData}

☀️ CAPTEUR BH1750 (Luminosité):
   • Intensité lumineuse: ${farmData.lightIntensity ? farmData.lightIntensity + ' lux' : noData}

🔋 État des capteurs:
   • Batterie: ${farmData.batteryVoltage ? farmData.batteryVoltage + 'V' : noData}
   • Dernière mise à jour: ${farmData.lastSensorUpdate || noData}

🏥 Santé des oliviers:
   • Score de santé: ${farmData.healthScore ? farmData.healthScore + '/10' : noData}
   • Maladies détectées (30j): ${farmData.recentDiseases?.length ? farmData.recentDiseases.join(', ') : 'Aucune détectée ✅'}
   • Stade maturité (caméra): ${farmData.maturityStage || noData}
   • Indice maturité: ${farmData.maturityIndex !== undefined ? farmData.maturityIndex + '/10' : noData}

💧 Irrigation:
   • Dernière irrigation: Il y a ${farmData.daysSinceIrrigation !== undefined ? farmData.daysSinceIrrigation + ' jours' : noData}
   • Dernière pluie: Il y a ${farmData.daysSinceRain !== undefined ? farmData.daysSinceRain + ' jours' : noData}

🌤️ Météo (3 prochains jours):
${farmData.weatherForecast || '   Non disponible'}

📈 Historique:
   • Dernière récolte: ${farmData.lastHarvestDate || noData}
   • Rendement huile (an dernier): ${farmData.lastYearOilLiters ? farmData.lastYearOilLiters + ' L' : noData}
   • Qualité: ${farmData.lastYearQuality || noData}
   • Revenu: ${farmData.lastYearRevenue ? farmData.lastYearRevenue + ' TND' : noData}
═══════════════════════════════════════`;
    }

    /**
     * Build the full messages array to send to DeepSeek
     */
    buildMessages(userQuestion, farmData, conversationHistory = [], language = 'ar') {
        const messages = [
            {
                role: 'system',
                content: this.getSystemPrompt(language)
            }
        ];

        // Add conversation history (last 6 messages for context)
        const recentHistory = conversationHistory.slice(-6);
        messages.push(...recentHistory);

        // Add farm context + current question as the new user message
        const farmContext = farmData ? this.buildFarmContextBlock(farmData) : '';
        messages.push({
            role: 'user',
            content: farmContext
                ? `${farmContext}\n\n❓ QUESTION DU FERMIER:\n"${userQuestion}"`
                : userQuestion
        });

        return messages;
    }

    // --- Helpers ---

    _getSoilMoistureStatus(moisture) {
        if (moisture < 25) return '⚠️ CRITIQUE - irrigation urgente!';
        if (moisture < 35) return '🟡 Faible';
        if (moisture <= 60) return '✅ Optimal';
        return '🔵 Élevée';
    }

    _getSoilPHStatus(ph) {
        if (ph < 5.5) return '⚠️ Trop acide!';
        if (ph < 6.0) return '🟡 Légèrement acide';
        if (ph <= 8.0) return '✅ Optimal';
        if (ph <= 8.5) return '🟡 Légèrement alcalin';
        return '⚠️ Trop alcalin!';
    }
}

module.exports = new PromptTemplates();
