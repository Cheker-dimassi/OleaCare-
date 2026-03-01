# 🚀 OleaCare Backend - Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your configuration
# Minimum required for local development:
# - MONGODB_URI (or use default localhost)
# - POSTGRES credentials
# - JWT_SECRET (generate a random string)
```

### 3. Start Required Services

#### Option A: Using Docker (Recommended)
```bash
# Start MongoDB
docker run -d -p 27017:27017 --name oleacare-mongo mongo:latest

# Start PostgreSQL
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password -e POSTGRES_DB=oleacare --name oleacare-postgres postgres:14

# Start MQTT Broker
docker run -d -p 1883:1883 --name oleacare-mqtt eclipse-mosquitto
```

#### Option B: Local Installation
- Install MongoDB: https://www.mongodb.com/try/download/community
- Install PostgreSQL: https://www.postgresql.org/download/
- Install Mosquitto: https://mosquitto.org/download/

### 4. Run the Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

### 5. Test the API
```bash
# Health check
curl http://localhost:3000/health

# Register a user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "farmer@example.com",
    "password": "password123",
    "first_name": "Ahmed",
    "last_name": "Ben Ali",
    "phone_number": "+216XXXXXXXX"
  }'
```

## 📡 Testing MQTT Data Ingestion

You can simulate IoT sensor data using an MQTT client:

```bash
# Install mosquitto-clients
# Windows: Download from https://mosquitto.org/download/
# Linux: sudo apt-get install mosquitto-clients

# Publish sensor data
mosquitto_pub -h localhost -t "oleacare/farm123/sensor/node001" -m '{
  "timestamp": "2024-02-16T15:00:00Z",
  "latitude": 35.8256,
  "longitude": 10.6369,
  "parcel_id": "parcel001",
  "soil_moisture_15cm": 45.5,
  "soil_moisture_30cm": 52.3,
  "air_temperature": 22.5,
  "air_humidity": 65.0,
  "light_intensity": 45000,
  "rainfall": 0,
  "battery_voltage": 3.7,
  "rssi": -85
}'
```

## 🔧 Common Issues

### MongoDB Connection Failed
- Ensure MongoDB is running: `docker ps` or check Windows Services
- Check MONGODB_URI in .env file
- Default: `mongodb://localhost:27017/oleacare`

### PostgreSQL Connection Failed
- Ensure PostgreSQL is running
- Verify credentials in .env match your PostgreSQL setup
- Create database: `createdb oleacare`

### MQTT Connection Failed
- Check if Mosquitto broker is running: `docker ps`
- Default broker URL: `mqtt://localhost:1883`

## 📚 Next Steps

1. **Seed Test Data**: Run `npm run seed` (coming soon)
2. **Explore API**: Check `README.md` for full API documentation
3. **Add Farms**: Use `/api/farms` endpoints (coming soon)
4. **View Dashboard**: Use `/api/dashboard/:farmId`

## 🎯 Project Status

### ✅ Completed
- Database configuration (MongoDB + PostgreSQL)
- MQTT broker integration
- Authentication system (JWT)
- Sensor data ingestion
- Dashboard API
- Disease detection service
- Farmer translator service
- Harvest calculator

### 🚧 In Progress
- Additional API routes (farms, sensors, cameras)
- Alert notification system
- ML model integration
- Frontend dashboard

### 📋 Planned
- Unit tests
- API documentation (Swagger)
- Docker Compose setup
- Production deployment guide

---

**Need Help?** Check the main README.md or contact the development team.
