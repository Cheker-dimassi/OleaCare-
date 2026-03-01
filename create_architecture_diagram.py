"""
OleaCare AI - System Architecture Visualization
This creates a simple diagram showing how all the AI components work together.
"""

import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch
import numpy as np

def create_architecture_diagram():
    """Create a visual diagram of the OleaCare AI system."""
    
    fig, ax = plt.subplots(1, 1, figsize=(14, 10))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    # Title
    ax.text(5, 9.5, 'OleaCare AI System Architecture', 
            ha='center', va='top', fontsize=18, fontweight='bold')
    
    # Color scheme
    color_data = '#E8F5E9'      # Light green
    color_ai = '#BBDEFB'        # Light blue
    color_output = '#FFF9C4'    # Light yellow
    color_hardware = '#FFCCBC'  # Light orange
    
    # Layer 1: Data Collection (Bottom)
    y_data = 1.5
    
    # Hardware sensors
    box1 = FancyBboxPatch((0.5, y_data), 1.8, 1, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_hardware, linewidth=2)
    ax.add_patch(box1)
    ax.text(1.4, y_data + 0.5, 'ESP32 Sensors\n📡\nTemp, Humidity\nSoil Moisture', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Camera/Images
    box2 = FancyBboxPatch((2.8, y_data), 1.8, 1, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_hardware, linewidth=2)
    ax.add_patch(box2)
    ax.text(3.7, y_data + 0.5, 'Camera/Drone\n📷\nOlive Images\nLeaf Photos', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Weather API
    box3 = FancyBboxPatch((5.1, y_data), 1.8, 1, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_hardware, linewidth=2)
    ax.add_patch(box3)
    ax.text(6.0, y_data + 0.5, 'Weather API\n🌤️\nForecast\nHistorical Data', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Market Data
    box4 = FancyBboxPatch((7.4, y_data), 1.8, 1, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_hardware, linewidth=2)
    ax.add_patch(box4)
    ax.text(8.3, y_data + 0.5, 'Market Data\n💰\nOil Prices\n(ONH Tunisia)', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Layer 2: Data Processing
    y_process = 3.5
    
    box5 = FancyBboxPatch((0.5, y_process), 4, 0.8, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_data, linewidth=2)
    ax.add_patch(box5)
    ax.text(2.5, y_process + 0.4, 'Data Preprocessing\nOpenCV | Pandas | NumPy', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    box6 = FancyBboxPatch((5.2, y_process), 4, 0.8, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_data, linewidth=2)
    ax.add_patch(box6)
    ax.text(7.2, y_process + 0.4, 'Feature Engineering\nColor Analysis | Time Series', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Layer 3: AI Models
    y_ai = 5.5
    
    # YOLO
    box7 = FancyBboxPatch((0.5, y_ai), 2, 1.2, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_ai, linewidth=2)
    ax.add_patch(box7)
    ax.text(1.5, y_ai + 0.6, 'YOLOv8\n🔍\nDisease Detection\nOlive Counting', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Random Forest
    box8 = FancyBboxPatch((3, y_ai), 2, 1.2, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_ai, linewidth=2)
    ax.add_patch(box8)
    ax.text(4, y_ai + 0.6, 'Random Forest\n🌳\nYield Prediction\nIrrigation', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # LSTM/ARIMA
    box9 = FancyBboxPatch((5.5, y_ai), 2, 1.2, 
                          boxstyle="round,pad=0.1", 
                          edgecolor='black', facecolor=color_ai, linewidth=2)
    ax.add_patch(box9)
    ax.text(6.5, y_ai + 0.6, 'ARIMA/SARIMA\n📈\nWeather Forecast\nTrend Analysis', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Color Analysis
    box10 = FancyBboxPatch((8, y_ai), 1.5, 1.2, 
                           boxstyle="round,pad=0.1", 
                           edgecolor='black', facecolor=color_ai, linewidth=2)
    ax.add_patch(box10)
    ax.text(8.75, y_ai + 0.6, 'OpenCV\n🎨\nMaturity\nAnalysis', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Layer 4: Farmer Translation
    y_trans = 7.5
    
    box11 = FancyBboxPatch((1.5, y_trans), 7, 0.8, 
                           boxstyle="round,pad=0.1", 
                           edgecolor='black', facecolor='#E1BEE7', linewidth=2)
    ax.add_patch(box11)
    ax.text(5, y_trans + 0.4, 'Farmer Translation Service\n"maturityIndex: 4.8" → "Olives mûres (couleur violette) ✅"', 
            ha='center', va='center', fontsize=9, fontweight='bold')
    
    # Layer 5: Output
    y_output = 8.8
    
    # Dashboard
    box12 = FancyBboxPatch((0.8, y_output), 2.5, 0.7, 
                           boxstyle="round,pad=0.1", 
                           edgecolor='black', facecolor=color_output, linewidth=2)
    ax.add_patch(box12)
    ax.text(2.05, y_output + 0.35, 'Farmer Dashboard\n📱 Angular App', 
            ha='center', va='center', fontsize=8, fontweight='bold')
    
    # SMS
    box13 = FancyBboxPatch((3.8, y_output), 2.5, 0.7, 
                           boxstyle="round,pad=0.1", 
                           edgecolor='black', facecolor=color_output, linewidth=2)
    ax.add_patch(box13)
    ax.text(5.05, y_output + 0.35, 'SMS Alerts\n📲 Twilio', 
            ha='center', va='center', fontsize=8, fontweight='bold')
    
    # PDF Report
    box14 = FancyBboxPatch((6.8, y_output), 2.5, 0.7, 
                           boxstyle="round,pad=0.1", 
                           edgecolor='black', facecolor=color_output, linewidth=2)
    ax.add_patch(box14)
    ax.text(8.05, y_output + 0.35, 'PDF Reports\n📄 jsPDF', 
            ha='center', va='center', fontsize=8, fontweight='bold')
    
    # Add arrows showing data flow
    arrow_props = dict(arrowstyle='->', lw=2, color='#424242')
    
    # Data to Processing
    ax.annotate('', xy=(2.5, y_process), xytext=(2.5, y_data + 1), 
                arrowprops=arrow_props)
    ax.annotate('', xy=(7.2, y_process), xytext=(7.2, y_data + 1), 
                arrowprops=arrow_props)
    
    # Processing to AI
    ax.annotate('', xy=(1.5, y_ai), xytext=(1.5, y_process + 0.8), 
                arrowprops=arrow_props)
    ax.annotate('', xy=(4, y_ai), xytext=(4, y_process + 0.8), 
                arrowprops=arrow_props)
    ax.annotate('', xy=(6.5, y_ai), xytext=(6.5, y_process + 0.8), 
                arrowprops=arrow_props)
    
    # AI to Translation
    ax.annotate('', xy=(5, y_trans), xytext=(5, y_ai + 1.2), 
                arrowprops=arrow_props)
    
    # Translation to Output
    ax.annotate('', xy=(2.05, y_output), xytext=(3.5, y_trans + 0.8), 
                arrowprops=arrow_props)
    ax.annotate('', xy=(5.05, y_output), xytext=(5, y_trans + 0.8), 
                arrowprops=arrow_props)
    ax.annotate('', xy=(8.05, y_output), xytext=(6.5, y_trans + 0.8), 
                arrowprops=arrow_props)
    
    # Add legend
    legend_elements = [
        mpatches.Patch(facecolor=color_hardware, edgecolor='black', label='Data Collection'),
        mpatches.Patch(facecolor=color_data, edgecolor='black', label='Data Processing'),
        mpatches.Patch(facecolor=color_ai, edgecolor='black', label='AI Models'),
        mpatches.Patch(facecolor=color_output, edgecolor='black', label='Farmer Output')
    ]
    ax.legend(handles=legend_elements, loc='upper right', fontsize=9)
    
    plt.tight_layout()
    plt.savefig('c:/Users/GIGABYTE/Desktop/pi/oleacare_ai_architecture.png', 
                dpi=300, bbox_inches='tight', facecolor='white')
    print("✅ Architecture diagram saved: oleacare_ai_architecture.png")
    
    return fig

if __name__ == "__main__":
    print("🌿 Creating OleaCare AI Architecture Diagram...")
    create_architecture_diagram()
    print("\n📊 Diagram shows:")
    print("   1. Data Collection (sensors, cameras, APIs)")
    print("   2. Data Processing (OpenCV, Pandas)")
    print("   3. AI Models (YOLO, Random Forest, ARIMA)")
    print("   4. Translation to farmer language")
    print("   5. Output (dashboard, SMS, reports)")
    print("\n✅ Open the PNG file to see the full system!")
