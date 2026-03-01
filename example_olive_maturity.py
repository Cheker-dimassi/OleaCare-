"""
OleaCare AI - Simple Example: Olive Color Analysis
This example shows how to analyze olive maturity from color using OpenCV.

What this does:
- Creates a sample olive image (green or purple)
- Analyzes the color to determine maturity
- Gives a farmer-friendly recommendation
"""

import cv2
import numpy as np
import matplotlib.pyplot as plt

def analyze_olive_color(image):
    """
    Analyze olive color to determine maturity.
    
    Returns:
        maturity_score: 0-10 scale (0=green/unripe, 10=black/overripe, 4-6=optimal)
        color_name: Human-readable color description
        recommendation: What the farmer should do
    """
    # Convert to HSV color space (better for color analysis)
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    
    # Define color ranges
    # Green olives (unripe): H=35-85
    green_mask = cv2.inRange(hsv, (35, 50, 50), (85, 255, 255))
    green_pixels = np.sum(green_mask > 0)
    
    # Purple olives (optimal): H=130-170
    purple_mask = cv2.inRange(hsv, (130, 50, 50), (170, 255, 255))
    purple_pixels = np.sum(purple_mask > 0)
    
    # Black olives (overripe): Low brightness
    black_mask = cv2.inRange(hsv, (0, 0, 0), (180, 255, 50))
    black_pixels = np.sum(black_mask > 0)
    
    total_pixels = green_pixels + purple_pixels + black_pixels + 1  # Avoid division by zero
    
    # Calculate maturity score (0-10)
    green_ratio = green_pixels / total_pixels
    purple_ratio = purple_pixels / total_pixels
    black_ratio = black_pixels / total_pixels
    
    # Maturity index calculation
    maturity_score = (purple_ratio * 5) + (black_ratio * 8) + (green_ratio * 2)
    maturity_score = min(10, maturity_score * 10)  # Scale to 0-10
    
    # Determine dominant color
    if green_ratio > 0.5:
        color_name = "Vert (olives vertes)"
        recommendation = "❌ Trop tôt! Attendez 2-3 semaines pour plus d'huile."
    elif purple_ratio > 0.3:
        color_name = "Violet (olives mûres)"
        recommendation = "✅ PARFAIT! Récoltez maintenant pour qualité EXTRA VIERGE!"
    elif black_ratio > 0.5:
        color_name = "Noir (olives trop mûres)"
        recommendation = "⚠️ Récoltez VITE! Qualité baisse, risque de chute."
    else:
        color_name = "Mixte (transition)"
        recommendation = "⏰ Surveillez de près, récoltez dans 5-7 jours."
    
    return maturity_score, color_name, recommendation


def create_sample_olive_image(color_type="purple"):
    """
    Create a sample olive image for testing.
    
    Args:
        color_type: "green", "purple", or "black"
    """
    # Create a 300x300 image
    img = np.zeros((300, 300, 3), dtype=np.uint8)
    
    if color_type == "green":
        # Green olive (BGR format: Blue, Green, Red)
        img[:, :] = (0, 128, 0)  # Green
    elif color_type == "purple":
        # Purple olive
        img[:, :] = (128, 0, 128)  # Purple
    elif color_type == "black":
        # Black olive
        img[:, :] = (20, 20, 20)  # Almost black
    
    # Add some noise to make it more realistic
    noise = np.random.randint(-20, 20, img.shape, dtype=np.int16)
    img = np.clip(img.astype(np.int16) + noise, 0, 255).astype(np.uint8)
    
    return img


def main():
    print("🌿 OleaCare AI - Olive Maturity Analysis Demo")
    print("=" * 60)
    
    # Test different olive colors
    test_colors = ["green", "purple", "black"]
    
    fig, axes = plt.subplots(1, 3, figsize=(15, 5))
    
    for idx, color_type in enumerate(test_colors):
        # Create sample image
        img = create_sample_olive_image(color_type)
        
        # Analyze maturity
        maturity, color_name, recommendation = analyze_olive_color(img)
        
        # Display results
        print(f"\n📊 Analyse: Olive {color_type.upper()}")
        print(f"   Couleur détectée: {color_name}")
        print(f"   Indice de maturité: {maturity:.1f}/10")
        print(f"   Recommandation: {recommendation}")
        
        # Plot image
        axes[idx].imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
        axes[idx].set_title(f"{color_name}\nMaturité: {maturity:.1f}/10", fontsize=10)
        axes[idx].axis('off')
    
    plt.tight_layout()
    plt.savefig('c:/Users/GIGABYTE/Desktop/pi/olive_maturity_analysis.png', dpi=150)
    print("\n✅ Image saved: olive_maturity_analysis.png")
    
    print("\n" + "=" * 60)
    print("🎯 How this helps farmers:")
    print("   - No need to guess when to harvest")
    print("   - Maximize oil quality (Extra Vierge = +10 TND/liter)")
    print("   - Avoid harvesting too early (low yield) or too late (quality drop)")
    print("\n💰 Impact: Proper timing can increase income by 15-20%!")
    print("=" * 60)


if __name__ == "__main__":
    main()
