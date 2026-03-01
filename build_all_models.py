"""
🌿 OleaCare AI - Complete Model Builder
This script demonstrates how to build, train, and use all 5 core AI models.

MODELS INCLUDED:
1. Yield Prediction (Random Forest)
2. Irrigation Optimization (Logistic Regression)
3. Income Calculation (Financial Logic)
4. Maturity Analysis (Computer Vision)
5. Weather Forecasting (Time Series/ARIMA)
"""

import numpy as np
import pandas as pd
import cv2
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, accuracy_score
import statsmodels.api as sm
import matplotlib.pyplot as plt
import sys

# Set output to UTF-8 to handle emojis
sys.stdout.reconfigure(encoding='utf-8')

# ==========================================
# 1. YIELD PREDICTION MODEL (Scikit-learn)
# ==========================================
class YieldPredictor:
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        
    def train_demo(self):
        print("\n🍅 1. TRAINING YIELD PREDICTOR...")
        # Synthetic Data: [Rainfall(mm), Fertilizer(kg), AvgTemp(C), TreeAge(years)]
        # Target: Yield (kg per tree)
        
        # Creating 100 sample records
        np.random.seed(42)
        X = np.random.rand(100, 4)
        X[:, 0] = X[:, 0] * 500 + 200  # Rainfall: 200-700mm
        X[:, 1] = X[:, 1] * 5 + 1      # Fertilizer: 1-6kg
        X[:, 2] = X[:, 2] * 15 + 15    # Temp: 15-30C
        X[:, 3] = X[:, 3] * 50 + 5     # Age: 5-55 years
        
        # Simple formula for "real" yield to train on (plus noise)
        y = (X[:, 0] * 0.1) + (X[:, 1] * 15) - (np.abs(X[:, 2] - 25) * 5) + (X[:, 3] * 1.5) + np.random.normal(0, 10, 100)
        
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
        self.model.fit(X_train, y_train)
        
        preds = self.model.predict(X_test)
        print(f"   Shape: Trained on {len(X_train)} samples")
        print(f"   Accuracy (MAE): +/- {mean_absolute_error(y_test, preds):.2f} kg error per tree")
        print("   ✅ Model Ready!")

    def predict(self, rainfall, fertilizer, temp, age):
        # Predict for a single tree
        input_data = [[rainfall, fertilizer, temp, age]]
        prediction = self.model.predict(input_data)[0]
        return prediction

# ==========================================
# 2. IRRIGATION OPTIMIZATION (Scikit-learn)
# ==========================================
class IrrigationSystem:
    def __init__(self):
        self.model = LogisticRegression()
    
    def train_demo(self):
        print("\n💧 2. TRAINING IRRIGATION OPTIMIZER...")
        # Data: [SoilMoisture(%), Temp(C), Humidity(%), DaysSinceRain]
        # Target: 0 (No Water) or 1 (Water Now)
        
        X = np.array([
            [10, 35, 20, 10], [15, 30, 30, 5], [40, 20, 80, 1], # Extreme cases
            [25, 28, 40, 3],  [20, 32, 25, 6], [35, 22, 60, 2],
            [12, 33, 20, 8],  [45, 18, 85, 0], [28, 25, 50, 2],
            [18, 30, 30, 5]
        ])
        # Manually labeled targets (1=Dry/Hot, 0=Wet/Cool)
        y = np.array([1, 1, 0, 0, 1, 0, 1, 0, 0, 1])
        
        self.model.fit(X, y)
        acc = accuracy_score(y, self.model.predict(X))
        print(f"   Accuracy: {acc*100:.1f}%")
        print("   ✅ Model Ready!")

    def should_irrigate(self, moisture, temp, humidity, days_dry):
        prediction = self.model.predict([[moisture, temp, humidity, days_dry]])[0]
        prob = self.model.predict_proba([[moisture, temp, humidity, days_dry]])[0][1]
        return bool(prediction), prob

# ==========================================
# 3. INCOME CALCULATION (Pandas)
# ==========================================
class FinancialCalculator:
    def calculate_net_income(self, total_oil_liters, quality="EXTRA VIERGE"):
        print("\n💰 3. CALCULATING INCOME...")
        
        # Market Prices (Tunisian Dinar)
        prices = {"EXTRA VIERGE": 35.0, "VIERGE": 25.0, "LAMPANTE": 15.0}
        price = prices.get(quality, 15.0)
        
        # Costs
        harvest_labor = 750  # Fixed estimate
        milling_cost = total_oil_liters * 2.0  # 2 TND per liter
        transport = 200
        
        gross = total_oil_liters * price
        total_cost = harvest_labor + milling_cost + transport
        net = gross - total_cost
        
        print(f"   Production: {total_oil_liters} Liters ({quality})")
        print(f"   Price: {price} TND/L")
        print(f"   Gross Rev: {gross:,.2f} TND")
        print(f"   Costs: -{total_cost:,.2f} TND")
        print(f"   ---------------------------")
        print(f"   NET INCOME: {net:,.2f} TND")
        return net

# ==========================================
# 4. MATURITY ANALYSIS (OpenCV)
# ==========================================
class MaturityAnalyzer:
    def analyze_image(self):
        print("\n🎨 4. ANALYZING MATURITY (Synthetic Image)...")
        # Create a synthetic purple olive image (representing maturity)
        img = np.zeros((100, 100, 3), dtype=np.uint8)
        img[:, :] = (128, 0, 128) # Purple in BGR
        
        # Convert to HSV
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        
        # ranges for purple
        lower_purple = np.array([120, 50, 50])
        upper_purple = np.array([160, 255, 255])
        
        mask = cv2.inRange(hsv, lower_purple, upper_purple)
        purple_ratio = np.sum(mask > 0) / (mask.shape[0] * mask.shape[1])
        
        print(f"   Purple Ratio: {purple_ratio*100:.1f}%")
        if purple_ratio > 0.5:
            print("   ✅ Status: MATURE (Harvest Now!)")
        else:
            print("   ❌ Status: NOT READY")

# ==========================================
# 5. WEATHER FORECASTING (Statsmodels)
# ==========================================
class WeatherForecaster:
    def forecast_temp(self):
        print("\n☀️ 5. FORECASTING WEATHER...")
        # Create synthetic time series data (30 days of temp)
        dates = pd.date_range(start='2025-10-01', periods=30)
        # Trend: slowly getting colder (Autumn)
        temps = [30 - (i * 0.2) + np.random.normal(0, 2) for i in range(30)]
        
        series = pd.Series(temps, index=dates)
        
        # Simple Exponential Smoothing (Holt's Linear Trend)
        # We use this because ARIMA needs more data to be stable
        from statsmodels.tsa.holtwinters import ExponentialSmoothing
        model = ExponentialSmoothing(series, trend='add').fit()
        
        # Forecast 5 days
        forecast = model.forecast(5)
        print("   Next 5 Days Temperature Forecast:")
        for date, temp in forecast.items():
            print(f"   📅 {date.strftime('%Y-%m-%d')}: {temp:.1f}°C")

# ==========================================
# MAIN EXECUTION
# ==========================================
def main():
    print("🌿 STARTING OLEACARE MODEL BUILD SYSTEM 🌿")
    print("===========================================")
    
    # 1. Yield
    yield_model = YieldPredictor()
    yield_model.train_demo()
    predicted_yield = yield_model.predict(rainfall=400, fertilizer=3, temp=25, age=20)
    print(f"   🔮 Prediction for a tree: {predicted_yield:.2f} kg")
    
    # 2. Irrigation
    water_model = IrrigationSystem()
    water_model.train_demo()
    should_water, prob = water_model.should_irrigate(moisture=12, temp=34, humidity=18, days_dry=7)
    print(f"   🔮 SENSORS READ: Moisture 12%, Temp 34°C")
    print(f"   👉 RECOMMENDATION: {'🌊 IRRIGATE NOW' if should_water else '🛑 WAIT'}")
    
    # 3. Income
    finance = FinancialCalculator()
    # Assume 1000 trees x predicted yield
    total_oil = (1000 * predicted_yield) * 0.20 # 20% oil content
    finance.calculate_net_income(total_oil)
    
    # 4. Maturity
    vision = MaturityAnalyzer()
    vision.analyze_image()
    
    # 5. Weather
    weather = WeatherForecaster()
    weather.forecast_temp()
    
    print("\n===========================================")
    print("✅ SYSTEM DEMO COMPLETE - ALL MODELS FUNCTIONAL")

if __name__ == "__main__":
    main()
