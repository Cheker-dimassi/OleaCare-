# 🫒 OleaCare Backend API

**Intelligent Olive Grove Management System - Backend Server**

A production-ready Node.js backend for the OleaCare IoT platform, providing real-time sensor data processing, AI-powered disease detection, irrigation recommendations, and harvest predictions for Tunisian olive farmers.

---

## 🚀 Features

### Core Functionality
- **Real-time IoT Data Processing**: MQTT-based LoRa sensor data ingestion
- **AI-Powered Analysis**:
  - YOLO disease detection from camera images
  - Olive maturity classification
  - Random Forest irrigation recommendations
  - LSTM yield prediction
  - SARIMA weather forecasting
- **Farmer Dashboard**: Comprehensive farm health monitoring
- **Smart Alerts**: Critical condition notifications (SMS, email, push)
- **Harvest Predictions**: Optimal harvest date, yield, oil quality, and income estimation

### Technical Stack
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Databases**:
  - MongoDB (time-series IoT data)
  - PostgreSQL (relational data: farms, users, harvests)
- **IoT**: MQTT broker for LoRa gateway communication
- **Cloud**: Azure Blob Storage, Azure IoT Hub, Azure ML
- **Authentication**: JWT-based auth with bcrypt password hashing
- **Security**: Helmet, CORS, rate limiting

---

## 📁 Project Structure

```
oleacare-backend/
├── src/
│   ├── config/          # Database, MQTT, Azure configurations
│   ├── models/          # MongoDB & PostgreSQL models
│   ├── services/        # Business logic (IoT, AI, farmer services)
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth, logging, error handling
│   └── utils/           # Helper functions
├── tests/               # Unit, integration, E2E tests
├── scripts/             # Database seeding, migrations
├── logs/                # Application logs
├── .env.example         # Environment variables template
├── package.json
└── server.js            # Entry point
```

---

## 🛠️ Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB 6+
- PostgreSQL 14+
- MQTT Broker (Mosquitto recommended)

### Setup Steps

1. **Clone the repository**
   ```bash
   cd oleacare-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your actual credentials
   ```

4. **Start MongoDB**
   ```bash
   # Windows (if installed as service)
   net start MongoDB
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

5. **Start PostgreSQL**
   ```bash
   # Windows (if installed as service)
   net start postgresql-x64-14
   
   # Or using Docker
   docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password --name postgres postgres:14
   ```

6. **Start MQTT Broker**
   ```bash
   # Using Mosquitto
   mosquitto -v
   
   # Or using Docker
   docker run -d -p 1883:1883 --name mosquitto eclipse-mosquitto
   ```

7. **Run the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

---

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Server
NODE_ENV=development
PORT=3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/oleacare

# PostgreSQL
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=oleacare
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password

# MQTT
MQTT_BROKER_URL=mqtt://localhost:1883

# JWT
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=24h

# Azure (optional for full functionality)
AZURE_STORAGE_CONNECTION_STRING=your_connection_string
YOLO_DISEASE_DETECTION_URL=your_ml_endpoint
```

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user profile (requires auth)

### Dashboard
- `GET /api/dashboard/:farmId` - Get comprehensive farm dashboard data

### Health Check
- `GET /health` - Server health status

### Coming Soon
- `/api/farms` - Farm CRUD operations
- `/api/sensors` - Sensor data queries
- `/api/cameras` - Camera images and AI analysis
- `/api/irrigation` - Irrigation recommendations
- `/api/alerts` - Alert management
- `/api/harvest` - Harvest predictions

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage
```

---

## 📊 Database Models

### MongoDB (Time-Series Data)
- **SensorReading**: IoT sensor measurements (soil moisture, temperature, etc.)
- **CameraImage**: Images with AI analysis results (disease detection, maturity)
- **IrrigationRecommendation**: ML-based irrigation advice
- **DiseaseAlert**: Critical alerts for farmers

### PostgreSQL (Relational Data)
- **User**: Farmer accounts and authentication
- **Farm**: Farm details and location
- **Parcel**: Farm subdivisions
- **HarvestRecord**: Historical harvest data for ML training

---

## 🔐 Security

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Prevent brute-force attacks
- **Helmet**: Security headers
- **CORS**: Configurable cross-origin requests
- **Input Validation**: Joi schema validation (coming soon)

---

## 📈 Monitoring & Logging

- **Winston Logger**: Structured JSON logging
- **Log Rotation**: Automatic log file management
- **Error Tracking**: Comprehensive error handling
- **Health Checks**: `/health` endpoint for monitoring

---

## 🚀 Deployment

### Docker (Recommended)

```bash
# Build image
docker build -t oleacare-backend .

# Run container
docker run -p 3000:3000 --env-file .env oleacare-backend
```

### Manual Deployment

1. Set `NODE_ENV=production`
2. Configure production database URLs
3. Set strong `JWT_SECRET`
4. Use process manager (PM2 recommended):
   ```bash
   npm install -g pm2
   pm2 start server.js --name oleacare-backend
   pm2 save
   pm2 startup
   ```

---

## 🤝 Contributing

This is a university project for the OleaCare intelligent olive grove management system.

---

## 📄 License

This project is part of an academic research initiative.

---

## 👥 Team

**OleaCare Development Team**
- Backend Development
- IoT Integration
- AI/ML Models
- Frontend Development

---

## 📞 Support

For issues or questions, please contact the development team.

---

**Built with ❤️ for Tunisian Olive Farmers** 🫒🇹🇳
