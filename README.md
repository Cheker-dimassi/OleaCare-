# 🌿 OleaCare AI Models - Complete Package

**Intelligent Olive Grove Management System for Tunisian Farmers**

This package contains everything you need to build AI models for the OleaCare project, even if you've never done AI before!

---

## 📦 What's Included

### 📚 Documentation
- **`AI_SETUP_GUIDE.md`** - Complete installation guide (beginner-friendly)
- **`QUICK_START.md`** - Fast reference card with essential commands
- **`README.md`** - This file (overview)

### 🔧 Setup Scripts
- **`install_packages.py`** - Automatic installer for all AI packages
- **`test_installation.py`** - Verify everything is working

### 💡 Examples
- **`example_olive_maturity.py`** - Analyze olive color to determine harvest date
- **`create_architecture_diagram.py`** - Visualize the AI system

---

## 🚀 Quick Start (Choose One)

### Option A: Google Colab (Easiest - 5 minutes)
1. Go to https://colab.research.google.com
2. Create new notebook
3. Run: `!pip install -U ultralytics opencv-python scikit-learn statsmodels pandas numpy matplotlib tensorflow`
4. Start coding!

### Option B: Your Computer (20 minutes)
```bash
# 1. Install Python 3.12 from python.org
# 2. Open Command Prompt and run:
cd C:\Users\GIGABYTE\Desktop\pi
python -m venv oleacare_env
oleacare_env\Scripts\activate
python install_packages.py
python test_installation.py
```

---

## 🧠 AI Models You'll Build

### 1. Disease Detection (YOLOv8)
- **Input**: Photos of olive leaves
- **Output**: "12 trees have 'Œil de paon' disease"
- **Farmer benefit**: Treat early, save 1,500 TND

### 2. Maturity Analysis (OpenCV)
- **Input**: Photos of olives
- **Output**: "Olives are 85% mature (purple color)"
- **Farmer benefit**: Harvest at optimal time for Extra Vierge quality

### 3. Yield Prediction (Random Forest)
- **Input**: Sensor data (moisture, temp, tree health)
- **Output**: "850 liters of oil expected"
- **Farmer benefit**: Plan harvest workers, reserve mill

### 4. Irrigation Recommendation (Scikit-learn)
- **Input**: Soil moisture, weather forecast
- **Output**: "Water tomorrow with 15L/tree"
- **Farmer benefit**: Save water (30%), increase yield

### 5. Weather Forecasting (ARIMA/SARIMA)
- **Input**: Historical weather data
- **Output**: "Rain in 5 days - harvest before!"
- **Farmer benefit**: Avoid wet olives (quality loss)

### 6. Income Estimation (Calculation)
- **Input**: Predicted yield + market prices
- **Output**: "27,100 TND net income (+1,230 vs last year)"
- **Farmer benefit**: Know expected earnings

---

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   FARMER OUTPUT                         │
│  📱 Dashboard  |  📲 SMS Alerts  |  📄 PDF Reports     │
└─────────────────────────────────────────────────────────┘
                          ↑
┌─────────────────────────────────────────────────────────┐
│            FARMER TRANSLATION SERVICE                   │
│  "maturityIndex: 4.8" → "Olives mûres (violet) ✅"     │
└─────────────────────────────────────────────────────────┘
                          ↑
┌─────────────────────────────────────────────────────────┐
│                    AI MODELS                            │
│  YOLOv8  |  Random Forest  |  ARIMA  |  OpenCV         │
└─────────────────────────────────────────────────────────┘
                          ↑
┌─────────────────────────────────────────────────────────┐
│               DATA PROCESSING                           │
│         OpenCV  |  Pandas  |  NumPy                     │
└─────────────────────────────────────────────────────────┘
                          ↑
┌─────────────────────────────────────────────────────────┐
│              DATA COLLECTION                            │
│  ESP32 Sensors  |  Camera  |  Weather API  |  Market   │
└─────────────────────────────────────────────────────────┘
```

Run `python create_architecture_diagram.py` to generate a detailed visual!

---

## 🛠️ Technologies Used

| Technology | Purpose | Installation |
|------------|---------|--------------|
| **Python 3.12** | Programming language | python.org |
| **Ultralytics YOLO** | Object detection | `pip install ultralytics` |
| **OpenCV** | Image processing | `pip install opencv-python` |
| **Scikit-learn** | Machine learning | `pip install scikit-learn` |
| **Statsmodels** | Time series | `pip install statsmodels` |
| **Pandas** | Data handling | `pip install pandas` |
| **NumPy** | Math operations | `pip install numpy` |
| **Matplotlib** | Visualization | `pip install matplotlib` |
| **TensorFlow** | Deep learning | `pip install tensorflow` |

---

## 📖 Learning Path (For Complete Beginners)

### Week 1: Setup & Basics
- [ ] Install Python and packages
- [ ] Run `test_installation.py` successfully
- [ ] Try `example_olive_maturity.py`
- [ ] Learn Python basics (variables, functions, loops)

### Week 2: Image Processing
- [ ] Learn OpenCV basics (read, display, edit images)
- [ ] Analyze olive colors (green, purple, black)
- [ ] Count objects in images
- [ ] Practice with your own olive photos

### Week 3: Machine Learning
- [ ] Understand what ML is (predict from data)
- [ ] Try scikit-learn examples (regression, classification)
- [ ] Build simple irrigation predictor
- [ ] Evaluate model accuracy

### Week 4: YOLO Training
- [ ] Collect disease images (100+ photos)
- [ ] Label with LabelImg
- [ ] Train YOLOv8 on your data
- [ ] Test on new images

### Week 5: Integration
- [ ] Connect models to Node.js backend
- [ ] Build Farmer Translation Service
- [ ] Create simple dashboard
- [ ] Test with real farmers

---

## 🎯 Project Goals

### Technical Goals
- ✅ 90%+ accuracy for disease detection
- ✅ 85%+ accuracy for yield prediction
- ✅ 30% water savings with smart irrigation
- ✅ Real-time predictions (< 2 seconds)

### Farmer Goals
- ✅ Increase income by 15-20%
- ✅ Reduce water usage by 30%
- ✅ Harvest at optimal time (Extra Vierge quality)
- ✅ Detect diseases early (save trees)

### UN SDG Alignment
- **SDG 2**: Zero Hunger (increase food production)
- **SDG 6**: Clean Water (efficient irrigation)
- **SDG 8**: Economic Growth (boost farmer income)
- **SDG 9**: Innovation (AI for agriculture)
- **SDG 13**: Climate Action (reduce water waste)

---

## 📁 Project Structure

```
C:\Users\GIGABYTE\Desktop\pi\
├── README.md                          ← This file
├── AI_SETUP_GUIDE.md                  ← Detailed setup instructions
├── QUICK_START.md                     ← Quick reference
├── install_packages.py                ← Auto-installer
├── test_installation.py               ← Verify installation
├── example_olive_maturity.py          ← Working example
├── create_architecture_diagram.py     ← System visualization
│
├── data/                              ← Your datasets (create this)
│   ├── images/                        ← Olive photos
│   │   ├── healthy/
│   │   └── diseased/
│   ├── sensors/                       ← ESP32 CSV files
│   └── weather/                       ← Weather data
│
├── models/                            ← Trained AI models (create this)
│   ├── yolo_disease.pt
│   ├── irrigation_rf.pkl
│   └── yield_predictor.pkl
│
└── notebooks/                         ← Jupyter notebooks (optional)
    ├── 01_data_exploration.ipynb
    ├── 02_yolo_training.ipynb
    └── 03_yield_prediction.ipynb
```

---

## 🆘 Troubleshooting

### Installation Issues
- **"pip not found"** → Use `python -m pip install ...`
- **"Permission denied"** → Add `--user`: `pip install ... --user`
- **TensorFlow fails** → Skip it or try `pip install tensorflow-cpu`

### Runtime Errors
- **"Module not found"** → Activate virtual environment first
- **"Out of memory"** → Use smaller images or batch size
- **Slow training** → Use Google Colab (free GPU)

### Model Issues
- **Low accuracy** → Collect more training data (500+ images)
- **Overfitting** → Use data augmentation, reduce model complexity
- **Can't detect objects** → Check image quality, lighting

---

## 📚 Resources

### Official Documentation
- **YOLO**: https://docs.ultralytics.com/
- **OpenCV**: https://docs.opencv.org/4.x/
- **Scikit-learn**: https://scikit-learn.org/stable/
- **Pandas**: https://pandas.pydata.org/docs/

### Tutorials
- **YOLO Training**: https://www.youtube.com/watch?v=m9fH9OWn8YM
- **OpenCV Python**: https://www.youtube.com/watch?v=oXlwWbU8l2o
- **ML Crash Course**: https://developers.google.com/machine-learning/crash-course

### Tunisian Resources
- **ONH (Olive Office)**: http://www.onh.com.tn/
- **Weather Data**: https://www.meteo.tn/
- **ESPRIT University**: https://esprit.tn/ (for academic support)

---

## 🤝 Contributing

This is an academic project for ESPRIT University. If you're a student or researcher:

1. **Collect Data**: Share olive images, sensor readings
2. **Improve Models**: Try different algorithms, tune parameters
3. **Test in Field**: Validate with real farmers in Sfax
4. **Document**: Write tutorials, create videos

---

## 📄 License

Educational project - Free to use for learning and research.

---

## 👥 Contact & Support

- **Project**: OleaCare - Intelligent Olive Grove Management
- **Institution**: ESPRIT University, Tunis
- **Target**: Tunisian olive farmers (300,000+ potential users)

---

## ✅ Next Steps

1. **Read** `AI_SETUP_GUIDE.md` for detailed instructions
2. **Install** packages: `python install_packages.py`
3. **Test** installation: `python test_installation.py`
4. **Try** example: `python example_olive_maturity.py`
5. **Learn** Python basics (if needed)
6. **Collect** your first dataset (olive photos)
7. **Train** your first model (YOLO disease detection)
8. **Deploy** to farmers (dashboard, SMS alerts)

---

## 🎉 You're Ready!

Everything you need is here. Start with the easiest option (Google Colab) and work your way up. Don't worry about making mistakes - that's how you learn!

**Good luck building AI models for Tunisian olive farmers! 🌿🇹🇳**

---

*Last updated: February 2026*
