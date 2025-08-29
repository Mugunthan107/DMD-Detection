import pandas as pd
import numpy as np
import joblib

print("=== Testing Model Predictions ===")


try:
    model = joblib.load("best_model.pkl")
    scaler = joblib.load("scaler.pkl")
    feature_names = joblib.load("feature_names.pkl")
    print("All artifacts loaded successfully")
except Exception as e:
    print(f"Error loading artifacts: {e}")
    exit(1)


print("\n=== Loading sample data ===")
df = pd.read_csv('dmd_1_million_patients_ages_2_5.csv', nrows=100)
print(f"Sample data shape: {df.shape}")


if 'Result' in df.columns:
    X = df.drop(columns=['Result'])
    y = df['Result']
else:
    X = df
    y = None


X = X[feature_names]
print(f"Feature columns: {list(X.columns)}")


X_scaled = scaler.transform(X)


predictions = model.predict(X_scaled)
probabilities = model.predict_proba(X_scaled)


CLASS_TO_RISK = {
    'Standard pediatric follow-up recommended': 'Low',
    'Continue routine monitoring': 'Low', 
    'Medium risk - monitor closely': 'Medium',
    'Increased monitoring recommended - pediatric neurology consultation': 'High',
    'URGENT: Immediate clinical evaluation recommended': 'High'
}


risk_levels = [CLASS_TO_RISK.get(pred, 'Unknown') for pred in predictions]


max_probs = np.max(probabilities, axis=1)

print(f"\n=== Prediction Results ===")
print(f"Total predictions: {len(predictions)}")


unique_predictions, counts = np.unique(predictions, return_counts=True)
print(f"\nOriginal class predictions:")
for pred, count in zip(unique_predictions, counts):
    print(f"  {pred}: {count} ({count/len(predictions)*100:.1f}%)")


risk_counts = {}
for risk in risk_levels:
    risk_counts[risk] = risk_counts.get(risk, 0) + 1

print(f"\nRisk level distribution:")
for risk, count in risk_counts.items():
    print(f"  {risk}: {count} ({count/len(risk_levels)*100:.1f}%)")

print(f"\n=== Sample Results ===")
for i in range(min(10, len(predictions))):
    print(f"Patient {i+1}: {predictions[i]} -> {risk_levels[i]} (confidence: {max_probs[i]:.3f})")

print(f"\n=== Confidence Score Statistics ===")
print(f"Min confidence: {max_probs.min():.3f}")
print(f"Max confidence: {max_probs.max():.3f}")
print(f"Mean confidence: {max_probs.mean():.3f}")
print(f"Std confidence: {max_probs.std():.3f}")

print("\nTest completed!")
