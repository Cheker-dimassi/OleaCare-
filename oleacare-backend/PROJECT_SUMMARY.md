# 🫒 OLEACARE BACKEND - PROJECT SUMMARY

## 📋 What We Built

A **production-ready Node.js backend** for the OleaCare intelligent olive grove management system. This backend serves as the central hub for:

1. **IoT Data Processing**: Real-time ingestion of sensor data from LoRa-connected devices
2. **AI/ML Integration**: Disease detection, maturity assessment, and harvest predictions
3. **Farmer Dashboard**: Comprehensive farm monitoring and decision support
4. **Smart Alerts**: Critical condition notifications in farmer-friendly language

---

## 🏗️ Architecture Overview

### Technology Stack
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Databases**:
  - **MongoDB**: Time-series IoT data (sensor readings, camera images, alerts)
  - **PostgreSQL**: Relational data (users, farms, parcels, harvest records)
- **Communication**: MQTT for LoRa gateway integration
- **Cloud Services**: Azure Blob Storage, Azure ML endpoints
- **Authentication**: JWT with bcrypt password hashing

### Key Components

#### 1. Configuration (`src/config/`)
- ✅ Database connections (MongoDB + PostgreSQL)
- ✅ MQTT broker setup
- ✅ Azure services configuration
- ✅ Application constants and thresholds

#### 2. Data Models

**MongoDB Models** (`src/models/mongodb/`)
- ✅ `SensorReading`: IoT sensor measurements with geospatial indexing
- ✅ `CameraImage`: Images with AI analysis results (disease detection, maturity)
- ✅ `IrrigationRecommendation`: ML-based irrigation advice
- ✅ `DiseaseAlert`: Critical alerts with farmer response tracking

**PostgreSQL Models** (`src/models/postgresql/`)
- ✅ `User`: Farmer accounts with role-based access
- ✅ `Farm`: Farm details with geospatial location
- ✅ `Parcel`: Farm subdivisions for precise management
- ✅ `HarvestRecord`: Historical data for ML model training

#### 3. Services

**IoT Services** (`src/services/iot/`)
- ✅ `mqttService.js`: Handle incoming LoRa sensor/camera data
- ⏳ `sensorDataProcessor.js`: Advanced data processing (planned)
- ⏳ `deviceManager.js`: Device registration and health monitoring (planned)

**AI Services** (`src/services/ai/`)
- ✅ `diseaseDetection.js`: YOLO-based disease detection
- ⏳ `maturityPrediction.js`: Olive maturity classification (planned)
- ⏳ `irrigationML.js`: Random Forest irrigation model (planned)
- ⏳ `yieldPrediction.js`: LSTM yield forecasting (planned)

**Farmer Services** (`src/services/farmer/`)
- ✅ `farmerTranslator.js`: Convert AI output to Arabic/French/English
- ✅ `harvestDateCalculator.js`: Optimal harvest timing and income prediction
- ⏳ `oilYieldCalculator.js`: Detailed oil quantity predictions (planned)
- ⏳ `qualityPredictor.js`: Oil quality assessment (planned)

#### 4. API Routes (`src/routes/`)
- ✅ `/api/auth`: User registration, login, profile
- ✅ `/api/dashboard/:farmId`: Comprehensive farm dashboard
- ⏳ `/api/farms`: Farm CRUD operations (planned)
- ⏳ `/api/sensors`: Sensor data queries (planned)
- ⏳ `/api/cameras`: Camera images and AI analysis (planned)
- ⏳ `/api/irrigation`: Irrigation recommendations (planned)
- ⏳ `/api/alerts`: Alert management (planned)
- ⏳ `/api/harvest`: Harvest predictions (planned)

#### 5. Middleware (`src/middleware/`)
- ✅ `auth.js`: JWT authentication and role-based access control
- ✅ `logger.js`: Winston logging with file rotation
- ✅ `errorHandler.js`: Global error handling

#### 6. Utilities (`src/utils/`)
- ✅ `dataValidator.js`: Sensor data validation and quality checks
- ⏳ `geoUtils.js`: Geospatial calculations (planned)
- ⏳ `dateUtils.js`: Date formatting and timezone handling (planned)

---

## 🎯 Current Status

### ✅ Completed Features

1. **Core Infrastructure**
   - Express app with security middleware (Helmet, CORS)
   - Rate limiting for API protection
   - Comprehensive error handling
   - Health check endpoint

2. **Database Layer**
   - MongoDB connection with automatic reconnection
   - PostgreSQL connection with pooling
   - All essential data models with proper indexing
   - Geospatial indexing for location-based queries
   - TTL indexes for automatic data cleanup

3. **Authentication System**
   - User registration and login
   - JWT token generation and verification
   - Role-based access control (farmer, admin, agronomist)
   - Password hashing with bcrypt

4. **IoT Integration**
   - MQTT broker connection with auto-reconnect
   - Real-time sensor data ingestion
   - Camera image processing
   - Data validation and quality assessment

5. **AI Services**
   - Disease detection service (YOLO integration ready)
   - Harvest date calculator with yield predictions
   - Farmer translator (Arabic, French, English)

6. **Dashboard API**
   - Comprehensive farm overview
   - Current sensor conditions
   - Irrigation recommendations
   - Disease alerts
   - Harvest predictions

7. **DevOps**
   - Docker support
   - Docker Compose for full stack
   - Environment variable configuration
   - Logging infrastructure

### 🚧 Planned Enhancements

1. **Additional API Routes**
   - Farm management (CRUD)
   - Sensor data queries with filtering
   - Camera image gallery
   - Alert acknowledgment and feedback

2. **ML Model Integration**
   - Connect to actual Azure ML endpoints
   - Implement Random Forest irrigation model
   - Add LSTM yield prediction
   - Integrate SARIMA weather forecasting

3. **Notification System**
   - SMS alerts via Twilio
   - Email notifications via SendGrid
   - Push notifications for mobile app

4. **Testing**
   - Unit tests for services
   - Integration tests for API routes
   - E2E tests for critical workflows

5. **Documentation**
   - Swagger/OpenAPI documentation
   - Postman collection
   - Architecture diagrams

---

## 📊 Database Schema

### MongoDB Collections

1. **sensor_readings**
   - Real-time sensor data (soil moisture, temperature, humidity, etc.)
   - Geospatial indexing for location queries
   - TTL index: Auto-delete after 90 days

2. **camera_images**
   - Image metadata and Azure Blob URLs
   - AI analysis results (disease detection, maturity)
   - Bounding boxes for detected diseases

3. **irrigation_recommendations**
   - ML-based irrigation advice
   - Farmer action tracking
   - Feedback collection for model improvement

4. **disease_alerts**
   - Critical alerts with urgency levels
   - Notification delivery status
   - Farmer response tracking

### PostgreSQL Tables

1. **users**
   - Farmer accounts with authentication
   - Role-based permissions
   - Multi-language support

2. **farms**
   - Farm details with geospatial location
   - Olive variety and planting information
   - Irrigation system type

3. **parcels**
   - Farm subdivisions with polygon boundaries
   - Tree density and terrain characteristics

4. **harvest_records**
   - Historical harvest data
   - Actual vs predicted comparisons
   - Oil quality and revenue tracking

---

## 🚀 Quick Start

### Using Docker Compose (Easiest)
```bash
cd oleacare-backend
docker-compose up -d
```

This starts:
- MongoDB on port 27017
- PostgreSQL on port 5432
- MQTT broker on port 1883
- Backend API on port 3000

### Manual Setup
```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Start databases (MongoDB, PostgreSQL, MQTT)
# Then start the server
npm run dev
```

---

## 📡 Testing the API

### 1. Health Check
```bash
curl http://localhost:3000/health
```

### 2. Register a Farmer
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "password": "securepassword",
    "first_name": "Ahmed",
    "last_name": "Ben Ali",
    "phone_number": "+216XXXXXXXX",
    "language": "ar"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "password": "securepassword"
  }'
```

### 4. Simulate Sensor Data (MQTT)
```bash
mosquitto_pub -h localhost -t "oleacare/farm123/sensor/node001" -m '{
  "latitude": 35.8256,
  "longitude": 10.6369,
  "soil_moisture_15cm": 45.5,
  "air_temperature": 22.5,
  "air_humidity": 65.0,
  "battery_voltage": 3.7
}'
```

---

## 🔐 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Prevent brute-force attacks
- **Helmet**: Security headers
- **CORS**: Configurable cross-origin requests
- **Input Validation**: Data quality checks

---

## 📈 Monitoring

- **Winston Logger**: Structured JSON logging
- **Log Files**: `logs/combined.log`, `logs/error.log`
- **Health Endpoint**: `/health` for uptime monitoring
- **Error Tracking**: Comprehensive error handling

---

## 🎓 Educational Value

This backend demonstrates:
- **Microservices Architecture**: Separation of concerns
- **Database Design**: Hybrid MongoDB + PostgreSQL approach
- **IoT Integration**: MQTT protocol for real-time data
- **AI/ML Integration**: RESTful API calls to ML endpoints
- **Security Best Practices**: JWT, rate limiting, password hashing
- **Production Readiness**: Docker, logging, error handling
- **Internationalization**: Multi-language support for farmers

---

## 📚 Next Steps

1. **Frontend Development**: Build React/Vue dashboard
2. **Mobile App**: React Native app for farmers
3. **ML Model Training**: Train models with collected data
4. **Field Testing**: Deploy to actual olive farms in Tunisia
5. **Scale**: Add caching (Redis), load balancing

---

## 🤝 Team Collaboration

### Backend Developer Responsibilities
- ✅ API development and testing
- ✅ Database schema design
- ✅ IoT data processing
- ✅ AI service integration
- ⏳ Unit and integration testing
- ⏳ API documentation

### Integration Points
- **Frontend**: RESTful API endpoints
- **IoT Team**: MQTT topic structure and payload format
- **AI/ML Team**: Model endpoint specifications
- **Mobile Team**: Authentication and data APIs

---

## 📞 Support

For questions or issues:
1. Check `README.md` for detailed documentation
2. Review `QUICKSTART.md` for setup help
3. Contact the development team

---

**Built with ❤️ for Tunisian Olive Farmers** 🫒🇹🇳

**Status**: ✅ Core backend complete and ready for integration!
