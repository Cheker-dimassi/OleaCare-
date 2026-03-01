# 📑 OleaCare AI - File Index

Quick reference to find what you need.

---

## 🎯 Where to Start

**Brand new to AI?** → Open `START_HERE.md`

**Want quick setup?** → Open `QUICK_START.md`

**Need detailed guide?** → Open `AI_SETUP_GUIDE.md`

**Having problems?** → Open `TROUBLESHOOTING.md`

**Want overview?** → Open `README.md`

---

## 📚 Documentation Files

### START_HERE.md
**Purpose**: Your roadmap - tells you exactly what to do next  
**When to use**: First time opening this package  
**Contains**:
- Three learning paths (beginner, intermediate, advanced)
- Timeline for 3-month project
- Immediate next steps
- Success criteria

### README.md
**Purpose**: Complete project overview  
**When to use**: Want to understand the big picture  
**Contains**:
- What OleaCare AI does
- Technologies used
- Project goals
- Learning resources
- Project structure

### AI_SETUP_GUIDE.md
**Purpose**: Detailed installation instructions  
**When to use**: Setting up for the first time  
**Contains**:
- Google Colab setup (easy)
- Local installation (Windows/Mac/Linux)
- What each tool does
- Testing procedures
- Troubleshooting basics

### QUICK_START.md
**Purpose**: Fast reference card  
**When to use**: Need a quick reminder of commands  
**Contains**:
- 5-minute setup guide
- Essential commands
- Copy-paste examples
- Common fixes

### TROUBLESHOOTING.md
**Purpose**: Solutions to common problems  
**When to use**: Something isn't working  
**Contains**:
- Installation errors
- Runtime errors
- Package conflicts
- Debugging tips
- Where to get help

### FILE_INDEX.md
**Purpose**: This file - navigation guide  
**When to use**: Can't find what you need  
**Contains**:
- Description of every file
- When to use each file
- Quick navigation

---

## 🔧 Setup Scripts

### setup_windows.bat
**Purpose**: One-click installer for Windows  
**How to use**: Double-click this file  
**What it does**:
1. Checks if Python is installed
2. Creates virtual environment
3. Installs all packages
4. Runs verification test

**When to use**: First time setup on Windows

### install_packages.py
**Purpose**: Install all AI packages  
**How to use**: `python install_packages.py`  
**What it does**:
- Upgrades pip
- Installs ultralytics, opencv, scikit-learn, etc.
- Shows progress for each package
- Reports success/failure

**When to use**: 
- Manual installation
- Reinstalling packages
- Installing on Mac/Linux

### test_installation.py
**Purpose**: Verify everything is working  
**How to use**: `python test_installation.py`  
**What it does**:
- Tests all package imports
- Shows version numbers
- Reports ✅ or ❌ for each package

**When to use**:
- After installation
- Before starting a project
- When debugging import errors

---

## 💡 Example Scripts

### example_olive_maturity.py
**Purpose**: Working demo of color analysis  
**How to use**: `python example_olive_maturity.py`  
**What it does**:
1. Creates sample olive images (green, purple, black)
2. Analyzes color using OpenCV
3. Determines maturity (0-10 scale)
4. Gives farmer-friendly recommendations
5. Saves visualization image

**When to use**:
- Learning how OpenCV works
- Understanding color analysis
- Testing your setup
- As template for your own code

**Output**: `olive_maturity_analysis.png`

### create_architecture_diagram.py
**Purpose**: Visualize the AI system  
**How to use**: `python create_architecture_diagram.py`  
**What it does**:
1. Creates a diagram showing all components
2. Shows data flow (sensors → AI → farmer output)
3. Color-codes different layers
4. Saves as high-resolution PNG

**When to use**:
- Understanding system architecture
- Presentations
- Documentation
- Planning your implementation

**Output**: `oleacare_ai_architecture.png`

---

## 📁 Folder Structure (To Create)

You should create these folders as you progress:

### data/
**Purpose**: Store all your datasets  
**Create**: `mkdir data`  
**Subfolders**:
```
data/
├── images/
│   ├── healthy/       ← Healthy olive/leaf photos
│   ├── diseased/      ← Diseased olive/leaf photos
│   └── raw/           ← Unprocessed images
├── sensors/           ← ESP32 CSV files
│   ├── temperature.csv
│   ├── moisture.csv
│   └── humidity.csv
├── weather/           ← Weather data
│   └── tunisia_weather.csv
└── labels/            ← YOLO annotation files
    └── *.txt
```

### models/
**Purpose**: Store trained AI models  
**Create**: `mkdir models`  
**Files**:
```
models/
├── yolo_disease.pt           ← Trained YOLO model
├── irrigation_rf.pkl         ← Random Forest model
├── yield_predictor.pkl       ← Yield prediction model
└── checkpoints/              ← Training checkpoints
```

### notebooks/
**Purpose**: Jupyter notebooks for experiments  
**Create**: `mkdir notebooks`  
**Files**:
```
notebooks/
├── 01_data_exploration.ipynb
├── 02_yolo_training.ipynb
├── 03_yield_prediction.ipynb
└── 04_model_evaluation.ipynb
```

### output/
**Purpose**: Generated results and reports  
**Create**: `mkdir output`  
**Files**:
```
output/
├── predictions/       ← Model predictions
├── visualizations/    ← Charts and graphs
└── reports/           ← PDF reports for farmers
```

---

## 🎓 Learning Path by File

### Day 1: Setup
1. Read `START_HERE.md`
2. Run `setup_windows.bat` OR follow `QUICK_START.md`
3. Run `test_installation.py`
4. If problems: Check `TROUBLESHOOTING.md`

### Day 2: Understand
1. Read `README.md` completely
2. Run `create_architecture_diagram.py`
3. Study the diagram

### Day 3: First Code
1. Run `example_olive_maturity.py`
2. Open the file, read every line
3. Modify it (change colors, thresholds)
4. Run again with your changes

### Week 2: Deep Dive
1. Read `AI_SETUP_GUIDE.md` section "What Each Tool Does"
2. Follow OpenCV tutorials (link in README)
3. Practice with your own images

### Week 3: Build Models
1. Collect data (create `data/` folder)
2. Follow YOLO tutorials
3. Train your first model
4. Save to `models/` folder

---

## 🔍 Quick Find

**Need to...**

- **Install everything?** → `setup_windows.bat` or `install_packages.py`
- **Check if working?** → `test_installation.py`
- **See an example?** → `example_olive_maturity.py`
- **Understand the system?** → `create_architecture_diagram.py`
- **Get started?** → `START_HERE.md`
- **Quick reference?** → `QUICK_START.md`
- **Detailed setup?** → `AI_SETUP_GUIDE.md`
- **Fix a problem?** → `TROUBLESHOOTING.md`
- **Overview?** → `README.md`
- **Navigate files?** → `FILE_INDEX.md` (this file)

---

## 📊 File Sizes & Load Times

| File | Size | Read Time |
|------|------|-----------|
| START_HERE.md | ~10 KB | 5 minutes |
| README.md | ~12 KB | 8 minutes |
| AI_SETUP_GUIDE.md | ~14 KB | 15 minutes |
| QUICK_START.md | ~6 KB | 3 minutes |
| TROUBLESHOOTING.md | ~13 KB | As needed |
| FILE_INDEX.md | ~5 KB | 3 minutes |
| example_olive_maturity.py | ~5 KB | 10 seconds to run |
| create_architecture_diagram.py | ~9 KB | 5 seconds to run |

---

## 🎯 Recommended Reading Order

### First Time (Day 1)
1. `START_HERE.md` (5 min)
2. `QUICK_START.md` (3 min)
3. Run `setup_windows.bat` (15 min)
4. Run `test_installation.py` (1 min)

### Understanding Phase (Day 2-3)
1. `README.md` (8 min)
2. Run `create_architecture_diagram.py` (1 min)
3. Run `example_olive_maturity.py` (1 min)
4. Read `AI_SETUP_GUIDE.md` (15 min)

### Building Phase (Week 2+)
1. Keep `QUICK_START.md` open for reference
2. Use `TROUBLESHOOTING.md` when stuck
3. Refer to `README.md` for resources

---

## 💾 Backup Checklist

**Important files to backup**:
- [ ] Your code (anything you write)
- [ ] `data/` folder (your datasets)
- [ ] `models/` folder (trained models)
- [ ] `notebooks/` folder (experiments)
- [ ] Modified versions of example scripts

**Don't need to backup**:
- Documentation files (can re-download)
- Setup scripts (can re-download)
- `oleacare_env/` folder (can recreate)

---

## 🔄 Update Log

**Version 1.0** (February 2026)
- Initial release
- Complete documentation
- Setup scripts
- Working examples
- Troubleshooting guide

**Future additions** (planned):
- More example scripts
- Video tutorials
- Pre-trained models
- Sample datasets
- Jupyter notebooks

---

## 📞 Quick Help

**Can't find what you need?**
1. Check this index
2. Use Ctrl+F to search in files
3. Check `TROUBLESHOOTING.md`
4. Ask in ESPRIT forums

**File missing?**
- Re-download the package
- Check if you're in the right directory
- Run `dir` (Windows) or `ls` (Mac/Linux)

---

**Happy coding! 🌿**

*Last updated: February 2026*
