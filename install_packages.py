"""
OleaCare AI - Automatic Package Installer
This script installs all required packages for the OleaCare AI models.

Usage:
    python install_packages.py
"""

import subprocess
import sys

def install_package(package_name, version=None):
    """Install a package using pip."""
    try:
        if version:
            package = f"{package_name}=={version}"
        else:
            package = package_name
        
        print(f"\n📦 Installing {package}...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])
        print(f"✅ {package_name} installed successfully!")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install {package_name}: {e}")
        return False

def main():
    print("🌿 OleaCare AI - Package Installation")
    print("=" * 50)
    print("\nThis will install all required packages for AI modeling.")
    print("This may take 5-10 minutes depending on your internet speed.\n")
    
    # Upgrade pip first
    print("📦 Upgrading pip...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "--upgrade", "pip"])
    
    # List of packages to install
    packages = [
        ("ultralytics", "8.0.196"),
        ("opencv-python", "4.8.1.78"),
        ("scikit-learn", "1.3.2"),
        ("statsmodels", "0.14.0"),
        ("pandas", "2.1.3"),
        ("numpy", "1.26.2"),
        ("matplotlib", "3.8.2"),
        ("tensorflow", "2.15.0"),
        ("pillow", "10.1.0"),
        ("requests", "2.31.0"),
        ("beautifulsoup4", "4.12.2"),
        ("labelImg", "1.8.6"),
    ]
    
    successful = 0
    failed = 0
    
    for package_name, version in packages:
        if install_package(package_name, version):
            successful += 1
        else:
            failed += 1
    
    print("\n" + "=" * 50)
    print("📊 Installation Summary:")
    print(f"✅ Successful: {successful}")
    print(f"❌ Failed: {failed}")
    
    if failed == 0:
        print("\n🎉 All packages installed successfully!")
        print("Run 'python test_installation.py' to verify everything works.")
    else:
        print("\n⚠️ Some packages failed to install.")
        print("Try installing them manually or check the error messages above.")

if __name__ == "__main__":
    main()
