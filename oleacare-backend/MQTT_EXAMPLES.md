# 📡 OleaCare - Exemples de Données MQTT

## 🌡️ Exemple 1: Données Complètes d'un Node Sensor

**Topic MQTT**: `oleacare/farm_123/sensor/lora_node_001`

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

## 📷 Exemple 2: Données Caméra ESP32-CAM

**Topic MQTT**: `oleacare/farm_123/camera/esp32cam_001`

```json
{
  "camera_id": "esp32cam_001",
  "farm_id": "farm_123",
  "parcel_id": "parcel_001",
  "timestamp": "2024-02-16T15:30:00Z",
  "location": {
    "latitude": 35.8256,
    "longitude": 10.6369
  },
  "image_url": "https://blob.storage.azure.com/oleacare/farm123/2024-02-16/image_001.jpg",
  "thumbnail_url": "https://blob.storage.azure.com/oleacare/farm123/2024-02-16/thumb_001.jpg",
  "image_type": "fruit_cluster",
  "resolution": {
    "width": 1600,
    "height": 1200
  },
  "file_size_mb": 0.8,
  "capture_settings": {
    "brightness": 0,
    "contrast": 0,
    "saturation": 0
  }
}
```

---

## 🧪 Exemple 3: Données avec Conditions Critiques

**Scénario**: Stress hydrique + pH acide + Batterie faible

```json
{
  "node_id": "lora_node_002",
  "farm_id": "farm_123",
  "parcel_id": "parcel_002",
  "timestamp": "2024-02-16T16:00:00Z",
  "location": {
    "latitude": 35.8260,
    "longitude": 10.6375
  },
  "sensors": {
    "bme280": {
      "air_temperature": 35.5,
      "air_humidity": 25.0,
      "air_pressure": 1010.5
    },
    "soil_rs485": {
      "soil_ph": 5.2,
      "soil_temperature": 28.5,
      "soil_moisture": 18.0
    },
    "bh1750": {
      "light_intensity": 65000
    }
  },
  "battery_voltage": 2.8,
  "rssi": -95,
  "snr": 5.2
}
```

**Alertes générées**:
- ⚠️ Stress hydrique critique (humidité sol: 18%)
- ⚠️ Sol trop acide (pH: 5.2)
- ⚠️ Batterie faible (2.8V)
- ⚠️ Signal LoRa faible (RSSI: -95 dBm)

---

## 🌤️ Exemple 4: Conditions Optimales

```json
{
  "node_id": "lora_node_003",
  "farm_id": "farm_123",
  "parcel_id": "parcel_003",
  "timestamp": "2024-02-16T16:15:00Z",
  "location": {
    "latitude": 35.8265,
    "longitude": 10.6380
  },
  "sensors": {
    "bme280": {
      "air_temperature": 24.0,
      "air_humidity": 60.0,
      "air_pressure": 1015.0
    },
    "soil_rs485": {
      "soil_ph": 7.0,
      "soil_temperature": 20.0,
      "soil_moisture": 55.0
    },
    "bh1750": {
      "light_intensity": 50000
    }
  },
  "battery_voltage": 4.1,
  "rssi": -75,
  "snr": 10.5
}
```

**Status**: ✅ Toutes les conditions optimales

---

## 🧪 Tester avec Mosquitto

### Installer Mosquitto Client

**Windows**:
```bash
# Télécharger depuis: https://mosquitto.org/download/
# Ou utiliser chocolatey:
choco install mosquitto
```

**Linux**:
```bash
sudo apt-get install mosquitto-clients
```

### Publier des Données de Test

**1. Données Sensor Node**:
```bash
mosquitto_pub -h localhost -t "oleacare/farm_123/sensor/lora_node_001" -m '{
  "node_id": "lora_node_001",
  "farm_id": "farm_123",
  "timestamp": "2024-02-16T15:30:00Z",
  "latitude": 35.8256,
  "longitude": 10.6369,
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
  "rssi": -85
}'
```

**2. Données Caméra**:
```bash
mosquitto_pub -h localhost -t "oleacare/farm_123/camera/esp32cam_001" -m '{
  "camera_id": "esp32cam_001",
  "farm_id": "farm_123",
  "timestamp": "2024-02-16T15:30:00Z",
  "latitude": 35.8256,
  "longitude": 10.6369,
  "image_url": "https://example.com/test_image.jpg",
  "image_type": "fruit_cluster",
  "resolution": {"width": 1600, "height": 1200}
}'
```

**3. S'abonner aux Topics**:
```bash
# Écouter tous les messages OleaCare
mosquitto_sub -h localhost -t "oleacare/#" -v
```

---

## 📊 Plages de Valeurs Acceptées

### BME280
| Paramètre | Min | Max | Unité | Optimal pour Olives |
|-----------|-----|-----|-------|---------------------|
| Température air | -40 | 85 | °C | 15-30°C |
| Humidité air | 0 | 100 | % | 40-70% |
| Pression | 300 | 1100 | hPa | 1000-1020 hPa |

### RS485 Soil Sensor
| Paramètre | Min | Max | Unité | Optimal pour Olives |
|-----------|-----|-----|-------|---------------------|
| pH sol | 3 | 9 | pH | 6.0-8.0 |
| Température sol | -40 | 80 | °C | 15-25°C |
| Humidité sol | 0 | 100 | % | 40-60% |

### BH1750
| Paramètre | Min | Max | Unité | Optimal pour Olives |
|-----------|-----|-----|-------|---------------------|
| Luminosité | 1 | 65535 | lux | 30000-60000 lux |

### Batterie & Signal
| Paramètre | Min | Max | Unité | Critique |
|-----------|-----|-----|-------|----------|
| Tension batterie | 0 | 5 | V | < 3.0V |
| RSSI LoRa | -140 | 0 | dBm | < -100 dBm |

---

## 🔄 Format Alternatif (Rétrocompatible)

Le backend accepte aussi le format "flat" pour faciliter la transition:

```json
{
  "node_id": "lora_node_001",
  "farm_id": "farm_123",
  "latitude": 35.8256,
  "longitude": 10.6369,
  "air_temperature": 22.5,
  "air_humidity": 65.0,
  "air_pressure": 1013.25,
  "soil_ph": 7.2,
  "soil_temperature": 18.5,
  "soil_moisture": 45.5,
  "light_intensity": 45000,
  "battery_voltage": 3.7,
  "rssi": -85
}
```

Le backend convertira automatiquement ce format vers la structure avec `bme280`, `soil_rs485`, et `bh1750`.

---

## 🚀 Prochaines Étapes

1. ✅ Configurer votre gateway LoRa pour publier sur ces topics
2. ✅ Programmer l'ESP32-CAM pour uploader les images
3. ✅ Tester avec mosquitto_pub
4. ✅ Vérifier les logs du backend: `docker-compose logs -f backend`
5. ✅ Consulter le dashboard: `GET /api/dashboard/farm_123`

---

**Besoin d'aide?** Consultez `HARDWARE_SPECS.md` pour les détails complets des capteurs!
