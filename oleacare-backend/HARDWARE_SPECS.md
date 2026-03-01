# 🔧 OleaCare - Spécifications Matérielles Complètes

## 📋 Liste des Capteurs

### 1️⃣ CAMÉRA ESP32-CAM + MODULE OV2640
**Prix**: 32.9 TND

**Fonctionnalités**:
- ✅ Analyser la **COULEUR** des olives → Indice de maturité → Prédiction qualité huile
- ✅ Compter les **OLIVES** sur l'arbre → Estimation quantité totale
- ✅ Mesurer la **TAILLE** des olives → Calcul volume → Litres huile attendus
- ✅ Détecter **MALADIES** sur feuilles → Impact négatif sur qualité

**Spécifications**:
- Module: ESP32-CAM
- Caméra: OV2640
- Résolution: 2MP (1600x1200)
- Communication: WiFi intégré
- Alimentation: 5V

---

### 2️⃣ CAPTEUR TEMPÉRATURE & HUMIDITÉ - BME280
**Prix**: 21.9 TND

**Mesures**:
- 🌡️ Température ambiante (-40°C à +85°C)
- 💧 Humidité de l'air (0-100%)
- 🌍 Pression atmosphérique (300-1100 hPa)

**Applications**:
- Impact du climat sur la croissance de l'olivier
- Maturation des olives
- Qualité de l'huile

**Spécifications**:
- Interface: I2C / SPI
- Précision température: ±1°C
- Précision humidité: ±3%
- Précision pression: ±1 hPa

---

### 3️⃣ CAPTEUR PH, TEMPÉRATURE ET HUMIDITÉ DU SOL (RS485)
**Prix**: 220 TND

**Mesures**:
- 🧪 **pH du sol** → Qualité et acidité du sol (pH 3-9)
- 🌡️ **Température du sol** → Conditions de croissance (-40°C à +80°C)
- 💧 **Humidité du sol** → Besoin en irrigation (0-100%)

**Applications**:
- Détection du stress hydrique
- Optimisation de l'arrosage
- Amélioration de la santé de l'arbre

**Spécifications**:
- Interface: RS485 (Modbus RTU)
- Profondeur: Configurable (15cm, 30cm, 45cm)
- Alimentation: 12-24V DC

---

### 4️⃣ CAPTEUR DE LUMINOSITÉ - BH1750
**Prix**: 5.9 TND

**Mesures**:
- ☀️ Intensité lumineuse (1-65535 lux)

**Applications**:
- Impact de l'ensoleillement sur la maturation des olives
- Photosynthèse
- Qualité finale de l'huile

**Spécifications**:
- Interface: I2C
- Plage: 1-65535 lux
- Précision: ±20%

---

### 5️⃣ MODULE LoRa SX1278 433MHz RA-02
**Prix**: 31.8 TND

**Fonctionnalités**:
- 📡 Transmission longue distance (jusqu'à 3-5 km en zone dégagée)
- 🔋 Faible consommation d'énergie
- 🌐 Communication sans fil pour zones rurales

**Spécifications**:
- Fréquence: 433 MHz
- Portée: 3-5 km (zone dégagée), 1-2 km (zone avec obstacles)
- Débit: 0.3-37.5 kbps
- Puissance TX: +20 dBm max
- Sensibilité RX: -148 dBm

---

## 💰 BUDGET TOTAL PAR NODE

| Composant | Prix Unitaire | Quantité | Total |
|-----------|---------------|----------|-------|
| ESP32-CAM + OV2640 | 32.9 TND | 1 | 32.9 TND |
| BME280 (Air) | 21.9 TND | 1 | 21.9 TND |
| Capteur Sol RS485 | 220 TND | 1 | 220 TND |
| BH1750 (Luminosité) | 5.9 TND | 1 | 5.9 TND |
| Module LoRa SX1278 | 31.8 TND | 1 | 31.8 TND |
| **TOTAL par node** | | | **312.5 TND** |

*Note: Prix hors batteries, panneaux solaires, boîtier étanche*

---

## 📊 FORMAT DES DONNÉES

### Topic MQTT
```
oleacare/{farm_id}/sensor/{node_id}
oleacare/{farm_id}/camera/{camera_id}
```

### Payload Sensor Node (LoRa → MQTT Gateway)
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

### Payload Camera (ESP32-CAM → WiFi → MQTT)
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
  "image_url": "https://blob.storage.azure.com/oleacare/farm123/image_001.jpg",
  "thumbnail_url": "https://blob.storage.azure.com/oleacare/farm123/thumb_001.jpg",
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

## 🔌 ARCHITECTURE SYSTÈME

```
┌─────────────────────────────────────────────────────────────┐
│                    OLIVE GROVE (Champ)                      │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Sensor Node  │  │ Sensor Node  │  │  ESP32-CAM   │     │
│  │   + LoRa     │  │   + LoRa     │  │   + WiFi     │     │
│  │ (BME280,     │  │ (BME280,     │  │  (Camera)    │     │
│  │  RS485,      │  │  RS485,      │  │              │     │
│  │  BH1750)     │  │  BH1750)     │  │              │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                  │                  │             │
│         │ LoRa 433MHz     │                  │ WiFi        │
│         └──────────┬───────┘                  │             │
│                    │                          │             │
│              ┌─────▼──────┐            ┌──────▼──────┐     │
│              │ LoRa       │            │   WiFi      │     │
│              │ Gateway    │            │   Router    │     │
│              └─────┬──────┘            └──────┬──────┘     │
└────────────────────┼─────────────────────────┼─────────────┘
                     │                          │
                     │        Internet          │
                     └──────────┬───────────────┘
                                │
                     ┌──────────▼──────────┐
                     │   MQTT Broker       │
                     │  (Mosquitto)        │
                     └──────────┬──────────┘
                                │
                     ┌──────────▼──────────┐
                     │  OleaCare Backend   │
                     │  (Node.js + MongoDB │
                     │   + PostgreSQL)     │
                     └──────────┬──────────┘
                                │
                     ┌──────────▼──────────┐
                     │   Azure ML Models   │
                     │  (YOLO, LSTM, etc.) │
                     └─────────────────────┘
```

---

## 📐 CONFIGURATION RECOMMANDÉE

### Par Parcelle (1 hectare)
- **Sensor Nodes**: 2-3 nodes (espacés de 50-70m)
- **Caméras ESP32-CAM**: 1-2 caméras (zones représentatives)
- **Gateway LoRa**: 1 gateway pour 3-5 hectares

### Fréquence de Mesure
- **Capteurs environnementaux**: Toutes les 15 minutes
- **Photos caméra**: 2-4 fois par jour (matin, midi, soir)
- **Transmission LoRa**: Toutes les 15-30 minutes (batch)

### Autonomie
- **Batterie**: Li-Ion 18650 (3.7V, 3000mAh)
- **Panneau solaire**: 5W, 6V
- **Autonomie visée**: 7-10 jours sans soleil

---

## 🛠️ INTÉGRATION BACKEND

Le backend OleaCare est déjà configuré pour:
- ✅ Recevoir données MQTT des capteurs
- ✅ Stocker images ESP32-CAM dans Azure Blob
- ✅ Valider les plages de mesure BME280, RS485, BH1750
- ✅ Analyser les images avec YOLO
- ✅ Calculer l'indice de maturité
- ✅ Recommandations d'irrigation basées sur pH et humidité du sol

---

**Prochaine étape**: Mise à jour du code backend pour correspondre exactement à ces capteurs! 🚀
