const axios = require('axios');
const logger = require('../../middleware/logger');
const { AZURE_CONFIG } = require('../../config/azure');

/**
 * Service for YOLO-based disease detection
 */
class DiseaseDetectionService {
    /**
     * Analyze image for olive tree diseases
     * @param {string} imageUrl - URL of the image to analyze
     * @returns {Promise<Object>} Detection results
     */
    async detectDiseases(imageUrl) {
        try {
            if (!AZURE_CONFIG.ml.diseaseDetectionUrl) {
                logger.warn('Disease detection URL not configured, using mock data');
                return this.getMockDetectionResults();
            }

            const response = await axios.post(
                AZURE_CONFIG.ml.diseaseDetectionUrl,
                {
                    image_url: imageUrl
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        // Add Azure ML authentication if needed
                    },
                    timeout: 30000 // 30 second timeout
                }
            );

            return this.parseDetectionResults(response.data);
        } catch (error) {
            logger.error('Disease detection failed:', {
                imageUrl,
                error: error.message
            });
            throw new Error('Failed to analyze image for diseases');
        }
    }

    /**
     * Parse YOLO detection results
     */
    parseDetectionResults(rawResults) {
        // Expected format from YOLO model:
        // {
        //   detections: [
        //     {
        //       class: "peacock_spot",
        //       confidence: 0.85,
        //       bbox: [x, y, width, height]
        //     }
        //   ]
        // }

        const diseases = rawResults.detections.map(detection => ({
            disease_name: this.mapDiseaseClass(detection.class),
            confidence: detection.confidence,
            bounding_boxes: [{
                x: detection.bbox[0],
                y: detection.bbox[1],
                width: detection.bbox[2],
                height: detection.bbox[3]
            }]
        }));

        // Calculate overall severity score (0-10)
        const severityScore = this.calculateSeverityScore(diseases);

        return {
            detected_diseases: diseases,
            severity_score: severityScore,
            model_version: rawResults.model_version || '1.0'
        };
    }

    /**
     * Map YOLO class names to farmer-friendly disease names
     */
    mapDiseaseClass(className) {
        const diseaseMap = {
            'peacock_spot': 'Peacock Spot (Cycloconium oleaginum)',
            'anthracnose': 'Anthracnose (Colletotrichum)',
            'olive_knot': 'Olive Knot (Pseudomonas savastanoi)',
            'verticillium_wilt': 'Verticillium Wilt',
            'olive_fly_damage': 'Olive Fly Damage (Bactrocera oleae)',
            'sooty_mold': 'Sooty Mold',
            'leaf_spot': 'Leaf Spot Disease'
        };

        return diseaseMap[className] || className;
    }

    /**
     * Calculate severity score based on detections
     */
    calculateSeverityScore(diseases) {
        if (diseases.length === 0) return 0;

        // Weight by confidence and number of detections
        const avgConfidence = diseases.reduce((sum, d) => sum + d.confidence, 0) / diseases.length;
        const detectionCount = Math.min(diseases.length, 10);

        // Score from 0-10
        return Math.round((avgConfidence * 5 + detectionCount * 0.5) * 10) / 10;
    }

    /**
     * Mock detection results for testing without ML endpoint
     */
    getMockDetectionResults() {
        return {
            detected_diseases: [
                {
                    disease_name: 'Peacock Spot (Cycloconium oleaginum)',
                    confidence: 0.87,
                    bounding_boxes: [{
                        x: 120,
                        y: 85,
                        width: 45,
                        height: 38
                    }]
                }
            ],
            severity_score: 6.5,
            model_version: '1.0-mock'
        };
    }
}

module.exports = new DiseaseDetectionService();
