@echo off
REM OleaCare AI - One-Click Setup for Windows
REM This script automates the entire installation process

echo ========================================
echo    OleaCare AI - Automatic Setup
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH!
    echo.
    echo Please install Python 3.12 from:
    echo https://www.python.org/downloads/windows/
    echo.
    echo Make sure to check "Add Python to PATH" during installation!
    pause
    exit /b 1
)

echo [1/5] Python found!
python --version
echo.

REM Check Python version
for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
echo Using Python version: %PYTHON_VERSION%
echo.

REM Create virtual environment
echo [2/5] Creating virtual environment...
if exist oleacare_env (
    echo Virtual environment already exists, skipping...
) else (
    python -m venv oleacare_env
    if errorlevel 1 (
        echo ERROR: Failed to create virtual environment!
        pause
        exit /b 1
    )
    echo Virtual environment created successfully!
)
echo.

REM Activate virtual environment
echo [3/5] Activating virtual environment...
call oleacare_env\Scripts\activate.bat
if errorlevel 1 (
    echo ERROR: Failed to activate virtual environment!
    pause
    exit /b 1
)
echo Virtual environment activated!
echo.

REM Upgrade pip
echo [4/5] Upgrading pip...
python -m pip install --upgrade pip --quiet
echo Pip upgraded!
echo.

REM Install packages
echo [5/5] Installing AI packages (this may take 5-10 minutes)...
echo Please wait...
echo.

python install_packages.py

if errorlevel 1 (
    echo.
    echo WARNING: Some packages may have failed to install.
    echo Check the messages above for details.
) else (
    echo.
    echo ========================================
    echo    Installation Complete!
    echo ========================================
)

echo.
echo Running installation test...
echo.
python test_installation.py

echo.
echo ========================================
echo    Next Steps:
echo ========================================
echo 1. Read README.md for an overview
echo 2. Check AI_SETUP_GUIDE.md for details
echo 3. Try: python example_olive_maturity.py
echo.
echo To activate the environment later, run:
echo    oleacare_env\Scripts\activate
echo.
echo ========================================

pause
