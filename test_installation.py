"""
OleaCare AI - Installation Test
This script verifies all required packages are installed correctly.

Run this after installing packages to make sure everything works!
"""

import sys

# Set encoding to utf-8 just in case, or avoid unicode chars
sys.stdout.reconfigure(encoding='utf-8')

print("OleaCare AI - Testing Installation...\n")
print("=" * 60)

# Track results
all_passed = True

# Test 1: OpenCV
try:
    import cv2
    print(f"[OK] OpenCV version: {cv2.__version__}")
except ImportError as e:
    print(f"[FAIL] OpenCV failed: {e}")
    all_passed = False

# Test 2: Scikit-learn
try:
    import sklearn
    print(f"[OK] Scikit-learn version: {sklearn.__version__}")
except ImportError as e:
    print(f"[FAIL] Scikit-learn failed: {e}")
    all_passed = False

# Test 3: Statsmodels
try:
    import statsmodels.api as sm
    print(f"[OK] Statsmodels version: {sm.__version__}")
except ImportError as e:
    print(f"[FAIL] Statsmodels failed: {e}")
    all_passed = False

# Test 4: Pandas
try:
    import pandas as pd
    print(f"[OK] Pandas version: {pd.__version__}")
except ImportError as e:
    print(f"[FAIL] Pandas failed: {e}")
    all_passed = False

# Test 5: NumPy
try:
    import numpy as np
    print(f"[OK] NumPy version: {np.__version__}")
except ImportError as e:
    print(f"[FAIL] NumPy failed: {e}")
    all_passed = False

# Test 6: Matplotlib
try:
    import matplotlib
    print(f"[OK] Matplotlib version: {matplotlib.__version__}")
except ImportError as e:
    print(f"[FAIL] Matplotlib failed: {e}")
    all_passed = False

# Test 7: TensorFlow (OPTIONAL)
try:
    import tensorflow as tf
    print(f"[OK] TensorFlow version: {tf.__version__}")
except ImportError as e:
    print(f"[WARN] TensorFlow not found (Optional): {e}")
    # passed is still true as it is optional

# Test 8: Ultralytics YOLO
try:
    from ultralytics import YOLO
    print(f"[OK] Ultralytics YOLO ready!")
except ImportError as e:
    print(f"[FAIL] Ultralytics failed (ImportError): {e}")
    all_passed = False
except OSError as e:
    print(f"[FAIL] Ultralytics/Torch failed (OSError): {e}")
    print("      >> LIKELY CAUSE: Missing Microsoft Visual C++ Redistributable.")
    print("      >> SOLUTION: Download and install 'vc_redist.x64.exe' from Microsoft.")
    all_passed = False

# Test 9: Requests
try:
    import requests
    print(f"[OK] Requests version: {requests.__version__}")
except ImportError as e:
    print(f"[FAIL] Requests failed: {e}")
    all_passed = False

# Test 10: BeautifulSoup
try:
    from bs4 import BeautifulSoup
    print(f"[OK] BeautifulSoup ready!")
except ImportError as e:
    print(f"[FAIL] BeautifulSoup failed: {e}")
    all_passed = False

# Test 11: Pillow
try:
    from PIL import Image
    import PIL
    print(f"[OK] Pillow version: {PIL.__version__}")
except ImportError as e:
    print(f"[FAIL] Pillow failed: {e}")
    all_passed = False

print("\n" + "=" * 60)

if all_passed:
    print("Installation test complete - CORE PACKAGES WORKING!")
    print("\nYou are ready to build AI models for OleaCare!")
    print("\nNext steps:")
    print("1. Read the START_HERE.md for instructions")
    print("2. Try python example_olive_maturity.py")
else:
    print("Some CORE packages failed to install properly.")
    print("Check TROUBLESHOOTING.md for detailed help")

print("\n" + "=" * 60)
