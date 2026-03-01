# 🎯 OleaCare Backend - Hardware Integration Complete!

## ✅ Backend Updated for Your Exact Sensors

The backend has been **fully customized** to work with your specific hardware:

### 📡 Integrated Sensors

1. **ESP32-CAM + OV2640** (32.9 TND)
   - Image capture and upload
   - Disease detection ready
   - Maturity assessment ready

2. **BME280** (21.9 TND)
   - Air temperature (-40°C to +85°C)
   - Air humidity (0-100%)
   - Air pressure (300-1100 hPa)

3. **RS485 Soil Sensor** (220 TND)
   - Soil pH (3-9)
   - Soil temperature (-40°C to +80°C)
   - Soil moisture (0-100%)

4. **BH1750** (5.9 TND)
   - Light intensity (1-65535 lux)

5. **LoRa SX1278 433MHz** (31.8 TND)
   - Long-range communication
   - Low power consumption

**Total per node**: ~312.5 TND

---

## 🔧 What Was Updated

### 1. Database Models ✅
- **SensorReading.js**: Updated to store data from BME280, RS485, and BH1750
- New structure with nested sensor objects for clarity
- Proper validation ranges for each sensor

### 2. Data Validation ✅
- **dataValidator.js**: Validates all sensor readings against hardware specs
- BME280: -40°C to +85°C, 0-100% humidity, 300-1100 hPa pressure
- RS485: pH 3-9, soil temp -40°C to +80°C, moisture 0-100%
- BH1750: 1-65535 lux

### 3. MQTT Service ✅
- **mqttService.js**: Processes new sensor data structure
- Backward compatible (accepts both nested and flat formats)
- Added soil pH monitoring
- Critical condition detection:
  - Low soil moisture (< 25%)
  - Soil pH out of range (< 5.5 or > 8.5)
  - Low battery (< 3.0V)

### 4. Documentation ✅
- **HARDWARE_SPECS.md**: Complete sensor specifications
- **MQTT_EXAMPLES.md**: Real data examples and testing commands
- Mosquitto testing examples included

---

## 📊 New Data Format

### MQTT Topic Structure
```
oleacare/{farm_id}/sensor/{node_id}
oleacare/{farm_id}/camera/{camera_id}
```

### Sensor Payload Example
```json
{
  "node_id": "lora_node_001",
  "farm_id": "farm_123",
  "parcel_id": "parcel_001",
  "timestamp": "2024-02-16T15:30:00Z",
  "location": {
    "latitude": 35.8256,
    "longitude": 10.6369
  },
  "sensors": {
    "bme280": {
      "air_temperature": 22.5,
      "air_humidity": 65.0,
      "air_pressure": 1013.25
    },
    "soil_rs485": {
      "soil_ph": 7.2,
      "soil_temperature": 18.5,
      "soil_moisture": 45.5
    },
    "bh1750": {
      "light_intensity": 45000
    }
  },
  "battery_voltage": 3.7,
  "rssi": -85,
  "snr": 8.5
}
```

---

## 🧪 Testing Your Sensors

### 1. Test with Mosquitto

```bash
# Publish test sensor data
mosquitto_pub -h localhost -t "oleacare/farm_123/sensor/lora_node_001" -m '{
  "node_id": "lora_node_001",
  "farm_id": "farm_123",
  "latitude": 35.8256,
  "longitude": 10.6369,
  "sensors": {
    "bme280": {"air_temperature": 22.5, "air_humidity": 65.0, "air_pressure": 1013.25},
    "soil_rs485": {"soil_ph": 7.2, "soil_temperature": 18.5, "soil_moisture": 45.5},
    "bh1750": {"light_intensity": 45000}
  },
  "battery_voltage": 3.7,
  "rssi": -85
}'

# Subscribe to see all messages
mosquitto_sub -h localhost -t "oleacare/#" -v
```

### 2. Check Backend Logs

```bash
# If using Docker Compose
docker-compose logs -f backend

# Look for:
# ✅ "Sensor data processed successfully"
# ✅ soilMoisture and soilPH values logged
```

### 3. Query the Database

The data will be stored in MongoDB with this structure:
- Collection: `sensor_readings`
- Nested objects: `sensors.bme280`, `sensors.soil_rs485`, `sensors.bh1750`

---

## 🎯 Optimal Ranges for Olive Trees

### Environmental Conditions
| Parameter | Optimal Range | Your Sensor |
|-----------|---------------|-------------|
| Air Temperature | 15-30°C | BME280 |
| Air Humidity | 40-70% | BME280 |
| Soil Temperature | 15-25°C | RS485 |
| Soil Moisture | 40-60% | RS485 |
| Soil pH | 6.0-8.0 | RS485 |
| Light Intensity | 30000-60000 lux | BH1750 |

### Critical Alerts Triggered When:
- ⚠️ Soil moisture < 25% → Irrigation needed
- ⚠️ Soil pH < 5.5 or > 8.5 → Soil amendment needed
- ⚠️ Battery < 3.0V → Replace/recharge battery
- ⚠️ Air temperature < 2°C → Frost risk
- ⚠️ Air temperature > 38°C → Heat stress

---

## 📁 Updated Files

```
oleacare-backend/
├── src/
│   ├── models/mongodb/
│   │   └── SensorReading.js          ✅ UPDATED
│   ├── services/iot/
│   │   └── mqttService.js            ✅ UPDATED
│   └── utils/
│       └── dataValidator.js          ✅ UPDATED
├── HARDWARE_SPECS.md                 ✅ NEW
├── MQTT_EXAMPLES.md                  ✅ NEW
└── HARDWARE_UPDATE.md                ✅ THIS FILE
```

---

## 🚀 Next Steps for IoT Team

### 1. Configure LoRa Nodes
Program your LoRa nodes to send data in this format:
```c
// Example Arduino/ESP32 code structure
{
  "sensors": {
    "bme280": {
      "air_temperature": bme.readTemperature(),
      "air_humidity": bme.readHumidity(),
      "air_pressure": bme.readPressure() / 100.0
    },
    "soil_rs485": {
      "soil_ph": readSoilPH(),
      "soil_temperature": readSoilTemp(),
      "soil_moisture": readSoilMoisture()
    },
    "bh1750": {
      "light_intensity": lightMeter.readLightLevel()
    }
  }
}
```

### 2. Configure ESP32-CAM
- Upload images to Azure Blob Storage
- Send metadata via MQTT
- Include image URL in payload

### 3. Set Transmission Frequency
- **Recommended**: Every 15-30 minutes
- **Battery life**: Adjust based on solar panel capacity
- **Critical conditions**: Send immediately

---

## 💰 Cost Summary

| Component | Unit Price | Quantity | Total |
|-----------|-----------|----------|-------|
| ESP32-CAM + OV2640 | 32.9 TND | 1 | 32.9 TND |
| BME280 | 21.9 TND | 1 | 21.9 TND |
| RS485 Soil Sensor | 220 TND | 1 | 220 TND |
| BH1750 | 5.9 TND | 1 | 5.9 TND |
| LoRa SX1278 | 31.8 TND | 1 | 31.8 TND |
| **Per Node** | | | **312.5 TND** |

*Additional costs: batteries, solar panels, enclosures*

---

## 📞 Support

- **Hardware Specs**: See `HARDWARE_SPECS.md`
- **MQTT Examples**: See `MQTT_EXAMPLES.md`
- **API Documentation**: See `README.md`
- **Quick Start**: See `QUICKSTART.md`

---

## ✅ Backend Status

**The backend is now 100% ready for your hardware!**

- ✅ All sensor types supported
- ✅ Data validation configured
- ✅ MQTT topics ready
- ✅ Database models updated
- ✅ Critical alerts configured
- ✅ Backward compatible with flat format

**You can now start connecting your sensors!** 🎉

---

**Built with ❤️ for Tunisian Olive Farmers** 🫒🇹🇳
