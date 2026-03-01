# 🆘 OleaCare AI - Troubleshooting Guide

Common problems and solutions when setting up AI models.

---

## 🔧 Installation Problems

### Problem: "python is not recognized as an internal or external command"

**Cause**: Python not installed or not in PATH

**Solutions**:
1. **Check if Python is installed**:
   - Open Command Prompt
   - Type: `where python`
   - If nothing appears, Python isn't installed

2. **Install Python**:
   - Go to https://www.python.org/downloads/windows/
   - Download Python 3.12.x (Windows installer 64-bit)
   - **IMPORTANT**: Check "Add python.exe to PATH" during installation
   - Restart Command Prompt after installation

3. **Manually add to PATH** (if already installed):
   - Search "Environment Variables" in Windows
   - Click "Environment Variables"
   - Under "System variables", find "Path"
   - Click "Edit" → "New"
   - Add: `C:\Users\GIGABYTE\AppData\Local\Programs\Python\Python312`
   - Add: `C:\Users\GIGABYTE\AppData\Local\Programs\Python\Python312\Scripts`
   - Click OK, restart Command Prompt

---

### Problem: "pip is not recognized"

**Solutions**:
```bash
# Use this instead:
python -m pip install ultralytics

# Or upgrade pip:
python -m ensurepip --upgrade
```

---

### Problem: "ERROR: Could not install packages due to an EnvironmentError: [WinError 5] Access is denied"

**Cause**: Permission issues

**Solutions**:
```bash
# Option 1: Install for current user only
pip install ultralytics --user

# Option 2: Run Command Prompt as Administrator
# (Right-click Command Prompt → Run as administrator)
pip install ultralytics
```

---

### Problem: "ERROR: No matching distribution found for tensorflow==2.15.0"

**Cause**: TensorFlow not available for your Python version or system

**Solutions**:
```bash
# Option 1: Try CPU-only version
pip install tensorflow-cpu

# Option 2: Try latest version (no specific version)
pip install tensorflow

# Option 3: Skip TensorFlow for now (not critical)
# Install other packages without it
```

---

### Problem: Virtual environment activation fails

**Symptoms**: `oleacare_env\Scripts\activate` doesn't work

**Solutions**:

**Windows PowerShell**:
```powershell
# If you get "execution policy" error:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Then activate:
oleacare_env\Scripts\Activate.ps1
```

**Windows Command Prompt**:
```bash
oleacare_env\Scripts\activate.bat
```

**Git Bash**:
```bash
source oleacare_env/Scripts/activate
```

---

### Problem: "Microsoft Visual C++ 14.0 or greater is required"

**Cause**: Some packages (like TensorFlow) need C++ compiler

**Solutions**:
1. Download "Microsoft C++ Build Tools":
   - https://visualstudio.microsoft.com/visual-cpp-build-tools/
   - Install "Desktop development with C++"
   - Restart computer

2. Or use pre-built wheels:
   ```bash
   pip install --upgrade --force-reinstall tensorflow
   ```

---

## 🐍 Python Version Problems

### Problem: "Python 3.14 installed but need 3.12"

**Solution**: See your previous conversation about downgrading Python

Quick steps:
1. Uninstall Python 3.14 (Settings → Apps → Python 3.14)
2. Download Python 3.12 from python.org
3. Install with "Add to PATH" checked
4. Verify: `python --version` should show 3.12.x

---

### Problem: Multiple Python versions installed

**Solution**: Use specific version
```bash
# Check all installed versions:
py -0

# Use specific version:
py -3.12 -m venv oleacare_env
py -3.12 -m pip install ultralytics
```

---

## 📦 Package Installation Problems

### Problem: "No module named 'cv2'" after installing opencv-python

**Solutions**:
```bash
# Uninstall all opencv packages:
pip uninstall opencv-python opencv-contrib-python opencv-python-headless

# Reinstall clean:
pip install opencv-python==4.8.1.78
```

---

### Problem: NumPy/Pandas installation fails with "ERROR: Failed building wheel"

**Solutions**:
```bash
# Option 1: Upgrade pip and setuptools
python -m pip install --upgrade pip setuptools wheel

# Option 2: Install pre-built binary
pip install --only-binary :all: numpy pandas

# Option 3: Use conda instead (if you have Anaconda)
conda install numpy pandas
```

---

### Problem: Ultralytics installation hangs or fails

**Solutions**:
```bash
# Option 1: Install with no dependencies first
pip install ultralytics --no-deps
pip install torch torchvision  # Install dependencies separately

# Option 2: Use specific version
pip install ultralytics==8.0.196

# Option 3: Install from GitHub
pip install git+https://github.com/ultralytics/ultralytics.git
```

---

## 💻 Runtime Errors

### Problem: "ModuleNotFoundError: No module named 'ultralytics'" when running code

**Cause**: Virtual environment not activated or package not installed in active environment

**Solutions**:
1. **Activate virtual environment**:
   ```bash
   oleacare_env\Scripts\activate
   ```
   You should see `(oleacare_env)` at start of prompt

2. **Verify package is installed**:
   ```bash
   pip list | findstr ultralytics
   ```

3. **Install in correct environment**:
   ```bash
   # Make sure environment is activated first!
   pip install ultralytics
   ```

---

### Problem: "ImportError: DLL load failed while importing cv2"

**Cause**: Missing Visual C++ redistributables

**Solutions**:
1. Install Visual C++ Redistributable:
   - Download from: https://aka.ms/vs/17/release/vc_redist.x64.exe
   - Run installer
   - Restart computer

---

### Problem: "OSError: [WinError 1114] A dynamic link library (DLL) initialization routine failed" (Torch/c10.dll)

**Cause**: Missing Visual C++ Redistributable or CPU incompatibility

**Solutions**:
1. **Essential**: Download and install **Visual C++ Redistributable**:
   - Link: https://aka.ms/vs/17/release/vc_redist.x64.exe
   - Install then **Restart Computer**

2. If that fails, try installing Torch CPU version (we tried this):
   ```bash
   pip install torch --index-url https://download.pytorch.org/whl/cpu
   ```

---
2. Or reinstall opencv-python:
   ```bash
   pip uninstall opencv-python
   pip install opencv-python
   ```

---

### Problem: TensorFlow "Could not load dynamic library 'cudart64_110.dll'"

**Cause**: GPU version installed but CUDA not available

**Solutions**:
```bash
# Use CPU version instead (easier):
pip uninstall tensorflow
pip install tensorflow-cpu

# Or install CUDA (advanced):
# Download CUDA Toolkit 11.2 from NVIDIA
# Download cuDNN 8.1 from NVIDIA
```

---

### Problem: "RuntimeError: CUDA out of memory" when training YOLO

**Solutions**:
```python
# Reduce batch size:
model.train(data='data.yaml', epochs=50, batch=4)  # Instead of 16

# Use smaller model:
model = YOLO('yolov8n.pt')  # Nano instead of yolov8m.pt (medium)

# Or use Google Colab (free GPU):
# Upload your code to Colab and run there
```

---

## 🖼️ Image Processing Errors

### Problem: "cv2.error: OpenCV(4.x) ... error: (-215:Assertion failed) !_src.empty()"

**Cause**: Image file not found or path incorrect

**Solutions**:
```python
import cv2
import os

# Check if file exists:
img_path = 'path/to/image.jpg'
if not os.path.exists(img_path):
    print(f"File not found: {img_path}")
else:
    img = cv2.imread(img_path)
    if img is None:
        print("Image loaded but is None (corrupted?)")
    else:
        print("Image loaded successfully!")

# Use absolute path:
img_path = r'C:\Users\GIGABYTE\Desktop\pi\data\images\olive.jpg'
img = cv2.imread(img_path)
```

---

### Problem: Matplotlib plots don't show

**Solutions**:
```python
import matplotlib.pyplot as plt

# Add this at the end:
plt.show()  # Display plot

# Or save to file:
plt.savefig('output.png')
print("Plot saved!")

# If using Jupyter/Colab:
%matplotlib inline  # Add at top of notebook
```

---

## 📊 Data & Model Problems

### Problem: "FileNotFoundError: [Errno 2] No such file or directory: 'data.yaml'"

**Solutions**:
```python
import os

# Check current directory:
print("Current directory:", os.getcwd())

# Use absolute path:
data_path = r'C:\Users\GIGABYTE\Desktop\pi\data\data.yaml'
model.train(data=data_path, epochs=50)

# Or change directory:
os.chdir(r'C:\Users\GIGABYTE\Desktop\pi')
model.train(data='data/data.yaml', epochs=50)
```

---

### Problem: YOLO training accuracy is very low (< 50%)

**Causes & Solutions**:

1. **Not enough data**:
   - Collect at least 100 images per class
   - Use data augmentation

2. **Poor quality images**:
   - Use clear, well-lit photos
   - Consistent image size (640x640)

3. **Incorrect labels**:
   - Check annotations with LabelImg
   - Verify class IDs match data.yaml

4. **Wrong model size**:
   ```python
   # Try larger model:
   model = YOLO('yolov8m.pt')  # Medium instead of nano
   ```

---

## 🌐 Network & Download Problems

### Problem: "ReadTimeoutError" or slow package downloads

**Solutions**:
```bash
# Use different mirror:
pip install ultralytics -i https://pypi.tuna.tsinghua.edu.cn/simple

# Increase timeout:
pip install ultralytics --timeout 1000

# Download manually:
# Go to https://pypi.org/project/ultralytics/#files
# Download .whl file
# Install: pip install ultralytics-8.0.196-py3-none-any.whl
```

---

### Problem: Google Colab session disconnects

**Solutions**:
1. **Keep tab active** (don't close browser)

2. **Run this to prevent timeout**:
   ```python
   # In a Colab cell:
   import time
   while True:
       time.sleep(60)
       print("Still running...")
   ```

3. **Save checkpoints**:
   ```python
   # Save model every N epochs:
   model.train(data='data.yaml', epochs=50, save_period=10)
   ```

4. **Use Colab Pro** ($10/month, longer sessions)

---

## 🔍 Debugging Tips

### General Debugging Strategy

1. **Read the error message carefully**:
   - Last line usually has the key info
   - Look for file names, line numbers

2. **Check one thing at a time**:
   ```python
   # Test imports separately:
   import cv2
   print("OpenCV OK")
   
   import sklearn
   print("Scikit-learn OK")
   
   from ultralytics import YOLO
   print("YOLO OK")
   ```

3. **Use print statements**:
   ```python
   print("Step 1: Loading image...")
   img = cv2.imread('image.jpg')
   print(f"Image shape: {img.shape}")
   
   print("Step 2: Processing...")
   # ... your code
   ```

4. **Test with simple examples first**:
   - Don't start with complex code
   - Try the examples in this package
   - Build up gradually

---

## 📞 Getting Help

### Before Asking for Help

1. **Check this guide** for your specific error
2. **Read the error message** completely
3. **Try Google**: Copy error message, search
4. **Check official docs**:
   - YOLO: https://docs.ultralytics.com/
   - OpenCV: https://docs.opencv.org/
   - Scikit-learn: https://scikit-learn.org/

### Where to Ask

1. **Stack Overflow**: https://stackoverflow.com/
   - Tag: [python] [opencv] [yolo] [machine-learning]

2. **GitHub Issues**:
   - Ultralytics: https://github.com/ultralytics/ultralytics/issues
   - OpenCV: https://github.com/opencv/opencv/issues

3. **Reddit**:
   - r/learnpython
   - r/MachineLearning
   - r/computervision

4. **ESPRIT University**:
   - Ask your professors
   - Check with lab assistants
   - Form study groups

### How to Ask Good Questions

Include:
1. **What you're trying to do**
2. **Full error message** (copy-paste)
3. **Your code** (minimal example)
4. **What you've tried** already
5. **Your environment**:
   - OS: Windows 10/11
   - Python version: `python --version`
   - Package versions: `pip list`

---

## ✅ Prevention Tips

### Avoid Future Problems

1. **Always use virtual environments**:
   - Keeps projects isolated
   - Prevents version conflicts

2. **Pin package versions**:
   ```bash
   # Save current versions:
   pip freeze > requirements.txt
   
   # Install exact versions later:
   pip install -r requirements.txt
   ```

3. **Keep backups**:
   - Save your code to GitHub
   - Export Colab notebooks regularly

4. **Test after each change**:
   - Don't write 100 lines then test
   - Test small pieces as you go

5. **Read documentation**:
   - Don't guess how functions work
   - Check official docs first

---

## 🎯 Quick Reference

### Most Common Commands

```bash
# Activate environment:
oleacare_env\Scripts\activate

# Install package:
pip install package_name

# Check installed packages:
pip list

# Uninstall package:
pip uninstall package_name

# Update package:
pip install --upgrade package_name

# Check Python version:
python --version

# Run Python script:
python script.py

# Open Python interactive:
python
```

### Most Common Imports

```python
# Image processing:
import cv2
import numpy as np
from PIL import Image

# Machine learning:
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

# YOLO:
from ultralytics import YOLO

# Data handling:
import pandas as pd
import numpy as np

# Visualization:
import matplotlib.pyplot as plt

# Time series:
import statsmodels.api as sm
```

---

**Still stuck?** Check `AI_SETUP_GUIDE.md` or ask in the ESPRIT forums!

---

*Last updated: February 2026*
