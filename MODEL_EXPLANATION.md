# 🧠 OleaCare Model Guide

This guide explains the 5 AI models implemented in `build_all_models.py`.

## 1. Yield Prediction (Random Forest)
**Library**: `sklearn.ensemble.RandomForestRegressor`
- **What it does**: Predicts a number (kg of olives) based on inputs.
- **Why Random Forest?**: It's very accurate for agricultural data because it handles non-linear relationships well (e.g., "more fertilizer is good, but TOO much is bad").
- **Code Logic**:
  ```python
  model = RandomForestRegressor()
  model.fit(X_train, y_train)  # Learn patterns
  prediction = model.predict(new_data)
  ```

## 2. Irrigation Optimization (Logistic Regression)
**Library**: `sklearn.linear_model.LogisticRegression`
- **What it does**: Classifies the situation into two categories: "Irrigate" (1) or "Don't Irrigate" (0).
- **Why Logistic Regression?**: Simple, fast, and outputs a *probability* (e.g., "85% sure you need water").
- **Code Logic**:
  ```python
  model.fit(sensor_data, binary_labels)
  decision = model.predict(current_sensors)
  ```

## 3. Income Calculation (Pandas/Math)
**Library**: `pandas` (or just pure Python math)
- **What it does**: deterministic calculation. `Revenue - Costs = Profit`.
- **Logic**:
  - `Gross = Yield (L) * Price`
  - `Costs = Labor + Transport + Milling`
  - `Net = Gross - Costs`

## 4. Maturity Analysis (Computer Vision)
**Library**: `cv2` (OpenCV)
- **What it does**: Image Processing (not "Learning" in the traditional sense).
- **Logic**:
  1. Convert image to HSV color space (easier to separate colors).
  2. Create a "mask" for the color purple.
  3. Count purple pixels vs total pixels.
  4. If `> 50% purple` → Harvest.

## 5. Weather Forecasting (Time Series)
**Library**: `statsmodels.tsa.holtwinters`
- **What it does**: Extrapolates past trends into the future.
- **Logic**: Uses "Exponential Smoothing" to weigh recent days more heavily than old days.
- **Why not LSTM?**: Deep learning (LSTM) is great but requires MASSIVE data. For daily temps, statistical models like ARIMA or Holt-Winters are often better and faster.

---

## 🚀 How to use your own data?

1. **Collect Data**: Save your sensor readings in a CSV file (e.g., `sensors.csv`).
2. **Load Data**:
   ```python
   df = pd.read_csv('sensors.csv')
   X = df[['moisture', 'temp', 'humidity']]
   y = df['did_irrigate']
   ```
3. **Train**:
   ```python
   model.fit(X, y)
   ```
4. **Save Model**:
   ```python
   import joblib
   joblib.dump(model, 'irrigation_model.pkl')
   ```
