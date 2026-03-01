# 🌿 OleaCare AI Models - Complete Setup Guide for Beginners

## 📋 Table of Contents
1. [Quick Start with Google Colab (Recommended for Beginners)](#quick-start-colab)
2. [Local Installation on Your Computer](#local-installation)
3. [What Each Tool Does](#what-tools-do)
4. [Testing Your Installation](#testing)
5. [Next Steps](#next-steps)

---

## 🚀 Quick Start with Google Colab (Recommended for Beginners) {#quick-start-colab}

**Why Colab?** No installation needed, free GPU, works on any computer!

### Step 1: Access Google Colab
1. Open your web browser (Chrome, Firefox, or Edge)
2. Go to: **https://colab.research.google.com**
3. Sign in with your Google account
4. Click **"New Notebook"** or **File → New notebook**

### Step 2: Install All Required Packages
Copy and paste this into the first cell, then press **Shift + Enter**:

```python
# Install all AI/ML packages for OleaCare
!pip install -U ultralytics opencv-python scikit-learn statsmodels pandas numpy matplotlib tensorflow pillow labelImg requests beautifulsoup4

# Verify installation
import ultralytics
ultralytics.checks()
print("\n✅ All packages installed successfully!")
```

### Step 3: Test Everything Works
In a new cell, run this:

```python
# Test all imports
import cv2
import sklearn
import statsmodels.api as sm
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import tensorflow as tf
from ultralytics import YOLO

print("✅ OpenCV version:", cv2.__version__)
print("✅ Scikit-learn version:", sklearn.__version__)
print("✅ Pandas version:", pd.__version__)
print("✅ NumPy version:", np.__version__)
print("✅ TensorFlow version:", tf.__version__)
print("✅ Ultralytics YOLO ready!")
print("\n🎉 You're ready to build AI models!")
```

### Step 4: Save Your Work
- Click **File → Save** to save to your Google Drive
- Name it: `OleaCare_AI_Setup`

**✅ You're done! Skip to the [Testing Section](#testing) to try your first AI model.**

---

## 🖥️ Local Installation on Your Computer {#local-installation}

**Only do this if you want to run on your own computer (not required if using Colab)**

### Prerequisites
- **Operating System**: Windows 10/11, macOS, or Linux
- **Disk Space**: At least 5 GB free
- **Internet Connection**: For downloading packages
- **Time**: 20-30 minutes

---

### Step 1: Install Python 3.12

#### For Windows:
1. Go to: **https://www.python.org/downloads/windows/**
2. Download **Python 3.12.x** (Windows installer 64-bit)
3. Run the downloaded `.exe` file
4. ⚠️ **IMPORTANT**: Check the box **"Add python.exe to PATH"** at the bottom
5. Click **"Install Now"**
6. Wait for installation to complete
7. Click **"Close"**

#### For macOS:
1. Go to: **https://www.python.org/downloads/macos/**
2. Download **Python 3.12.x** (macOS installer)
3. Open the downloaded `.pkg` file
4. Follow the installation wizard
5. Click **"Install"** and enter your password if prompted

#### For Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install python3.12 python3.12-venv python3-pip
```

#### Verify Python Installation:
Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux) and type:
```bash
python --version
```
You should see: `Python 3.12.x`

If you see `Python 3.14` or another version, use:
```bash
python3.12 --version
```

---

### Step 2: Install Visual Studio Code (Code Editor)

1. Go to: **https://code.visualstudio.com/**
2. Download for your operating system
3. Install it (default settings are fine)
4. Open VS Code
5. Click **Extensions** icon (left sidebar, looks like 4 squares)
6. Search for **"Python"** and install the extension by **Microsoft**
7. Search for **"Jupyter"** and install it too

---

### Step 3: Create a Project Folder

#### Windows:
1. Open **File Explorer**
2. Navigate to `C:\Users\GIGABYTE\Desktop\pi`
3. Create a new folder called `oleacare-ai`
4. Right-click the folder → **Open with Code** (if available)
   - Or open VS Code → **File → Open Folder** → select `oleacare-ai`

#### Mac/Linux:
```bash
cd ~/Desktop
mkdir oleacare-ai
cd oleacare-ai
code .
```

---

### Step 4: Create a Virtual Environment

**What's a virtual environment?** It's like a separate box for your project's packages, so they don't mess with other Python projects.

#### In VS Code:
1. Open **Terminal** in VS Code: **View → Terminal** (or Ctrl+`)
2. Run these commands one by one:

**Windows:**
```bash
python -m venv oleacare_env
oleacare_env\Scripts\activate
```

**Mac/Linux:**
```bash
python3.12 -m venv oleacare_env
source oleacare_env/bin/activate
```

You should see `(oleacare_env)` at the start of your terminal prompt.

---

### Step 5: Install All Required Packages

With the virtual environment activated, run these commands **one by one**:

```bash
# Upgrade pip (package installer)
python -m pip install --upgrade pip

# Core AI/ML packages
pip install ultralytics==8.0.196
pip install opencv-python==4.8.1.78
pip install scikit-learn==1.3.2
pip install statsmodels==0.14.0
pip install pandas==2.1.3
pip install numpy==1.26.2
pip install matplotlib==3.8.2
pip install tensorflow==2.15.0

# Additional useful packages
pip install pillow==10.1.0
pip install requests==2.31.0
pip install beautifulsoup4==4.12.2
pip install labelImg==1.8.6
```

**What each package does:**
- `ultralytics` → YOLOv8 for disease detection & olive counting
- `opencv-python` → Image processing (color analysis, preprocessing)
- `scikit-learn` → Machine learning (Random Forest, regression)
- `statsmodels` → Time series forecasting (ARIMA/SARIMA)
- `pandas` → Data handling (CSV files, tables)
- `numpy` → Math operations on arrays
- `matplotlib` → Creating charts and graphs
- `tensorflow` → Deep learning framework
- `pillow` → Image loading and manipulation
- `requests` → Fetching data from APIs (weather, market prices)
- `beautifulsoup4` → Web scraping (for market data)
- `labelImg` → Tool for labeling images (for training)

---

### Step 6: Verify Installation

Create a test file to check everything works:

1. In VS Code, create a new file: **File → New File**
2. Save it as `test_installation.py`
3. Copy and paste this code:

```python
"""
OleaCare AI - Installation Test
This script verifies all required packages are installed correctly.
"""

print("🌿 OleaCare AI - Testing Installation...\n")

try:
    import cv2
    print(f"✅ OpenCV version: {cv2.__version__}")
except ImportError as e:
    print(f"❌ OpenCV failed: {e}")

try:
    import sklearn
    print(f"✅ Scikit-learn version: {sklearn.__version__}")
except ImportError as e:
    print(f"❌ Scikit-learn failed: {e}")

try:
    import statsmodels.api as sm
    print(f"✅ Statsmodels version: {sm.__version__}")
except ImportError as e:
    print(f"❌ Statsmodels failed: {e}")

try:
    import pandas as pd
    print(f"✅ Pandas version: {pd.__version__}")
except ImportError as e:
    print(f"❌ Pandas failed: {e}")

try:
    import numpy as np
    print(f"✅ NumPy version: {np.__version__}")
except ImportError as e:
    print(f"❌ NumPy failed: {e}")

try:
    import matplotlib
    print(f"✅ Matplotlib version: {matplotlib.__version__}")
except ImportError as e:
    print(f"❌ Matplotlib failed: {e}")

try:
    import tensorflow as tf
    print(f"✅ TensorFlow version: {tf.__version__}")
except ImportError as e:
    print(f"❌ TensorFlow failed: {e}")

try:
    from ultralytics import YOLO
    print(f"✅ Ultralytics YOLO ready!")
except ImportError as e:
    print(f"❌ Ultralytics failed: {e}")

try:
    import requests
    print(f"✅ Requests version: {requests.__version__}")
except ImportError as e:
    print(f"❌ Requests failed: {e}")

print("\n🎉 Installation test complete!")
print("If all items show ✅, you're ready to build AI models!")
```

4. Run it: Right-click in the editor → **Run Python File in Terminal**
   - Or in terminal: `python test_installation.py`

**Expected output:** All items should show ✅

---

## 🧠 What Each Tool Does {#what-tools-do}

### 1. **Ultralytics YOLO** (Disease Detection & Counting)
- **What it does**: Detects objects in images (like diseased leaves, olives)
- **OleaCare use**: Count olives, detect "Œil de paon" disease
- **Example**: "12 diseased trees detected"

### 2. **OpenCV** (Image Processing)
- **What it does**: Reads, edits, analyzes images
- **OleaCare use**: Analyze olive color (green → purple → black for maturity)
- **Example**: "Olives are 85% mature (purple color)"

### 3. **Scikit-learn** (Machine Learning)
- **What it does**: Trains models to predict things from data
- **OleaCare use**: Predict irrigation needs, yield, oil quality
- **Example**: "Random Forest predicts 850 liters of oil"

### 4. **Statsmodels** (Time Series Forecasting)
- **What it does**: Predicts future values based on past trends
- **OleaCare use**: Forecast weather, soil moisture trends
- **Example**: "ARIMA predicts rain in 5 days"

### 5. **Pandas** (Data Handling)
- **What it does**: Works with tables/spreadsheets (like Excel)
- **OleaCare use**: Load sensor data (CSV files), clean it
- **Example**: Read temperature, humidity from ESP32

### 6. **NumPy** (Math Operations)
- **What it does**: Fast math on large arrays of numbers
- **OleaCare use**: Calculate averages, percentages
- **Example**: Calculate oil yield percentage

### 7. **Matplotlib** (Visualization)
- **What it does**: Creates charts and graphs
- **OleaCare use**: Show yield trends, income comparison
- **Example**: Bar chart comparing 2024 vs 2025 revenue

### 8. **TensorFlow** (Deep Learning)
- **What it does**: Builds complex neural networks
- **OleaCare use**: Advanced models (if needed beyond YOLO)
- **Example**: Custom maturity prediction model

---

## 🧪 Testing Your Installation {#testing}

Let's build a simple AI model to make sure everything works!

### Test 1: Load and Display an Image (OpenCV)

Create a file `test_opencv.py`:

```python
import cv2
import matplotlib.pyplot as plt

# Create a simple test image (green square = olive)
import numpy as np
img = np.zeros((300, 300, 3), dtype=np.uint8)
img[:, :] = (0, 128, 0)  # Green color (BGR format)

# Display it
plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.title("Test Image: Green Olive")
plt.axis('off')
plt.savefig('test_image.png')
print("✅ OpenCV test passed! Check test_image.png")
```

Run: `python test_opencv.py`

### Test 2: Train a Simple Model (Scikit-learn)

Create a file `test_sklearn.py`:

```python
from sklearn.ensemble import RandomForestRegressor
import numpy as np

# Fake data: [soil_moisture, temperature] → irrigation_amount
X_train = np.array([[20, 30], [25, 28], [15, 35], [30, 25]])
y_train = np.array([15, 10, 20, 5])  # liters per tree

# Train model
model = RandomForestRegressor(n_estimators=10)
model.fit(X_train, y_train)

# Predict
X_test = np.array([[22, 32]])  # New data
prediction = model.predict(X_test)
print(f"✅ Predicted irrigation: {prediction[0]:.1f} liters per tree")
```

Run: `python test_sklearn.py`

### Test 3: Download a Pre-trained YOLO Model

Create a file `test_yolo.py`:

```python
from ultralytics import YOLO

# Download a pre-trained model (first time only)
model = YOLO('yolov8n.pt')  # Nano version (smallest)
print("✅ YOLO model downloaded successfully!")
print(f"Model: {model.model}")
```

Run: `python test_yolo.py`

---

## 🎯 Next Steps {#next-steps}

Now that everything is installed, you can:

1. **Collect Data**:
   - Take photos of olive trees (healthy and diseased)
   - Gather sensor data from ESP32 (temperature, humidity, soil moisture)
   - Download weather data for Tunisia

2. **Label Images**:
   - Use LabelImg to annotate disease images
   - Run: `labelImg` (if installed locally)

3. **Train Your First Model**:
   - Follow the detailed tutorials in `YOLO_TRAINING_GUIDE.md`
   - Or use the example notebooks in `examples/`

4. **Build the Farmer Dashboard**:
   - Integrate models with your Angular frontend
   - Connect to Node.js backend

---

## 🆘 Troubleshooting

### Problem: "pip not found"
**Solution**: Use `python -m pip install ...` instead of `pip install ...`

### Problem: "Permission denied"
**Solution**: Add `--user` at the end: `pip install ultralytics --user`

### Problem: "Module not found" when running code
**Solution**: Make sure your virtual environment is activated (you see `(oleacare_env)`)

### Problem: TensorFlow installation fails
**Solution**: 
- Windows: Install Visual C++ Redistributable from Microsoft
- Mac: Use `pip install tensorflow-macos` instead
- Or skip TensorFlow for now (not critical for basic models)

### Problem: Slow downloads
**Solution**: Try again later or use Google Colab instead

### Problem: Python 3.14 instead of 3.12
**Solution**: See the guide in your previous conversation about downgrading

---

## 📚 Additional Resources

- **YOLO Documentation**: https://docs.ultralytics.com/
- **OpenCV Tutorials**: https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html
- **Scikit-learn Guide**: https://scikit-learn.org/stable/tutorial/index.html
- **Pandas Basics**: https://pandas.pydata.org/docs/user_guide/10min.html
- **Google Colab Intro**: https://colab.research.google.com/notebooks/intro.ipynb

---

## ✅ Checklist

- [ ] Python 3.12 installed
- [ ] VS Code installed (if local)
- [ ] Virtual environment created
- [ ] All packages installed
- [ ] Test scripts run successfully
- [ ] Ready to build AI models!

---

**Questions?** Check the troubleshooting section or ask for help!

**Next**: Open `YOLO_TRAINING_GUIDE.md` to train your first disease detection model! 🌿
