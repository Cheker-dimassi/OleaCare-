// Azure services configuration
const { BlobServiceClient } = require('@azure/storage-blob');

// Azure Blob Storage Configuration
const getBlobServiceClient = () => {
    const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;

    if (!connectionString) {
        console.warn('⚠️  Azure Storage connection string not configured');
        return null;
    }

    return BlobServiceClient.fromConnectionString(connectionString);
};

const AZURE_CONFIG = {
    storage: {
        containerName: process.env.AZURE_STORAGE_CONTAINER_NAME || 'oleacare-images',
    },
    iotHub: {
        connectionString: process.env.AZURE_IOT_HUB_CONNECTION_STRING,
    },
    ml: {
        diseaseDetectionUrl: process.env.YOLO_DISEASE_DETECTION_URL,
        yieldPredictionUrl: process.env.LSTM_YIELD_PREDICTION_URL,
    }
};

module.exports = {
    AZURE_CONFIG,
    getBlobServiceClient
};
