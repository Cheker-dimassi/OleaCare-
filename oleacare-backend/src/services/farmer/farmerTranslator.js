const logger = require('../../middleware/logger');
const { MATURITY_STAGES } = require('../../config/constants');

/**
 * Service for translating AI/ML outputs into farmer-friendly language
 */
class FarmerTranslatorService {
    /**
     * Translate irrigation recommendation to simple Arabic/French
     * @param {Object} recommendation - ML irrigation recommendation
     * @returns {Object} Farmer-friendly message
     */
    translateIrrigationRecommendation(recommendation, language = 'ar') {
        const messages = {
            ar: {
                irrigate_critical: 'التربة جافة جداً! يجب السقي اليوم',
                irrigate_high: 'التربة تحتاج للسقي قريباً',
                irrigate_medium: 'يُنصح بالسقي خلال يومين',
                no_irrigate: 'التربة رطبة بما يكفي، لا حاجة للسقي',
                volume: 'كمية الماء المطلوبة',
                liters_per_tree: 'لتر لكل شجرة',
                best_time: 'أفضل وقت للسقي',
                morning: 'الصباح الباكر (6-8 صباحاً)'
            },
            fr: {
                irrigate_critical: 'Sol très sec ! Irrigation urgente nécessaire',
                irrigate_high: 'Le sol a besoin d\'irrigation bientôt',
                irrigate_medium: 'Irrigation recommandée dans 2 jours',
                no_irrigate: 'Sol suffisamment humide, pas besoin d\'irrigation',
                volume: 'Volume d\'eau requis',
                liters_per_tree: 'litres par arbre',
                best_time: 'Meilleur moment pour irriguer',
                morning: 'Tôt le matin (6h-8h)'
            },
            en: {
                irrigate_critical: 'Soil very dry! Urgent irrigation needed',
                irrigate_high: 'Soil needs irrigation soon',
                irrigate_medium: 'Irrigation recommended within 2 days',
                no_irrigate: 'Soil moisture sufficient, no irrigation needed',
                volume: 'Required water volume',
                liters_per_tree: 'liters per tree',
                best_time: 'Best time to irrigate',
                morning: 'Early morning (6-8 AM)'
            }
        };

        const msg = messages[language] || messages.en;
        let title, description;

        if (recommendation.irrigate) {
            switch (recommendation.urgency) {
                case 'critical':
                    title = msg.irrigate_critical;
                    break;
                case 'high':
                    title = msg.irrigate_high;
                    break;
                default:
                    title = msg.irrigate_medium;
            }

            description = `${msg.volume}: ${recommendation.volume_liters_per_tree} ${msg.liters_per_tree}\n${msg.best_time}: ${msg.morning}`;
        } else {
            title = msg.no_irrigate;
            description = recommendation.reasoning || '';
        }

        return { title, description };
    }

    /**
     * Translate disease detection to farmer-friendly alert
     */
    translateDiseaseAlert(disease, language = 'ar') {
        const diseaseInfo = {
            'Peacock Spot (Cycloconium oleaginum)': {
                ar: {
                    name: 'مرض عين الطاووس',
                    description: 'بقع دائرية على الأوراق',
                    action: 'رش بمبيد فطري نحاسي'
                },
                fr: {
                    name: 'Œil de paon',
                    description: 'Taches circulaires sur les feuilles',
                    action: 'Pulvériser avec un fongicide cuivrique'
                },
                en: {
                    name: 'Peacock Spot',
                    description: 'Circular spots on leaves',
                    action: 'Spray with copper fungicide'
                }
            },
            'Anthracnose (Colletotrichum)': {
                ar: {
                    name: 'مرض الأنثراكنوز',
                    description: 'تعفن الثمار',
                    action: 'إزالة الثمار المصابة ورش مبيد فطري'
                },
                fr: {
                    name: 'Anthracnose',
                    description: 'Pourriture des fruits',
                    action: 'Retirer les fruits infectés et pulvériser'
                },
                en: {
                    name: 'Anthracnose',
                    description: 'Fruit rot disease',
                    action: 'Remove infected fruits and spray fungicide'
                }
            }
        };

        const info = diseaseInfo[disease.disease_name]?.[language] || {
            name: disease.disease_name,
            description: '',
            action: ''
        };

        return {
            title: info.name,
            description: info.description,
            recommended_action: info.action,
            severity: this.getSeverityText(disease.confidence, language)
        };
    }

    /**
     * Translate maturity stage to harvest advice
     */
    translateMaturityAdvice(maturityStage, maturityIndex, language = 'ar') {
        const advice = {
            green: {
                ar: {
                    status: 'الزيتون أخضر - مبكر جداً',
                    action: 'انتظر 4-6 أسابيع للحصاد',
                    oil_quality: 'سيعطي زيت حار ومر (مناسب للزيت الفاخر)'
                },
                fr: {
                    status: 'Olives vertes - trop tôt',
                    action: 'Attendre 4-6 semaines pour la récolte',
                    oil_quality: 'Donnera une huile piquante et amère (idéal pour extra vierge)'
                }
            },
            yellow_green: {
                ar: {
                    status: 'الزيتون أصفر-أخضر - وقت جيد للحصاد',
                    action: 'يمكن الحصاد الآن للزيت الفاخر',
                    oil_quality: 'زيت متوازن بجودة عالية'
                },
                fr: {
                    status: 'Olives jaune-vert - bon moment',
                    action: 'Peut récolter maintenant pour huile premium',
                    oil_quality: 'Huile équilibrée de haute qualité'
                }
            },
            purple: {
                ar: {
                    status: 'الزيتون بنفسجي - وقت مثالي',
                    action: 'احصد الآن لأفضل كمية زيت',
                    oil_quality: 'أعلى نسبة زيت (20-22%)'
                },
                fr: {
                    status: 'Olives violettes - moment idéal',
                    action: 'Récolter maintenant pour meilleur rendement',
                    oil_quality: 'Rendement en huile maximal (20-22%)'
                }
            },
            black: {
                ar: {
                    status: 'الزيتون أسود - متأخر قليلاً',
                    action: 'احصد في أقرب وقت',
                    oil_quality: 'زيت أقل حموضة لكن جودة أقل'
                },
                fr: {
                    status: 'Olives noires - un peu tard',
                    action: 'Récolter dès que possible',
                    oil_quality: 'Huile moins acide mais qualité réduite'
                }
            }
        };

        const msg = advice[maturityStage]?.[language] || advice.purple[language];
        return msg;
    }

    /**
     * Get severity text in farmer's language
     */
    getSeverityText(confidence, language) {
        const severity = {
            ar: confidence > 0.8 ? 'خطير' : confidence > 0.5 ? 'متوسط' : 'خفيف',
            fr: confidence > 0.8 ? 'Grave' : confidence > 0.5 ? 'Modéré' : 'Léger',
            en: confidence > 0.8 ? 'Severe' : confidence > 0.5 ? 'Moderate' : 'Mild'
        };

        return severity[language] || severity.en;
    }

    /**
     * Format numbers for farmer display
     */
    formatNumber(number, language = 'ar') {
        if (language === 'ar') {
            // Arabic-Indic numerals
            const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
            return number.toString().split('').map(d =>
                /\d/.test(d) ? arabicNumerals[parseInt(d)] : d
            ).join('');
        }
        return number.toString();
    }
}

module.exports = new FarmerTranslatorService();
