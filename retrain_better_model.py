import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.utils.class_weight import compute_class_weight

print("=== Retraining DMD Model with Better Distribution ===")


df = pd.read_csv('dmd_1_million_patients_ages_2_5.csv')
print(f"Training data shape: {df.shape}")


target_cols = ['Result', 'result', 'target', 'Target', 'label', 'Label', 'class', 'Class']
target_col = None
for col in target_cols:
    if col in df.columns:
        target_col = col
        break

if not target_col:
    print("❌ No target column found")
    exit(1)

print(f"Target column: {target_col}")
print(f"Target distribution:\n{df[target_col].value_counts()}")


X = df.drop(columns=[target_col])
y = df[target_col]

print(f"Feature columns: {list(X.columns)}")
print(f"Number of features: {len(X.columns)}")


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)


scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)


class_weights = compute_class_weight('balanced', classes=np.unique(y_train), y=y_train)
class_weight_dict = dict(zip(np.unique(y_train), class_weights))
print(f"Class weights: {class_weight_dict}")


model = LogisticRegression(random_state=42, class_weight=class_weight_dict, max_iter=1000)
model.fit(X_train_scaled, y_train)


y_pred = model.predict(X_test_scaled)
y_proba = model.predict_proba(X_test_scaled)

print("\n=== Model Performance ===")
print(classification_report(y_test, y_pred))


if y_proba.shape[1] > 1:
    positive_proba = y_proba[:, 1]
else:
    positive_proba = y_proba[:, 0]

print(f"\n=== Probability Distribution ===")
print(f"Range: {positive_proba.min():.3f} to {positive_proba.max():.3f}")
print(f"Mean: {positive_proba.mean():.3f}")
print(f"Std: {positive_proba.std():.3f}")


low_threshold = np.percentile(positive_proba, 33)
high_threshold = np.percentile(positive_proba, 67)

print(f"\n=== Balanced Thresholds ===")
print(f"Low threshold (33rd percentile): {low_threshold:.3f}")
print(f"High threshold (67rd percentile): {high_threshold:.3f}")

low_count = np.sum(positive_proba < low_threshold)
medium_count = np.sum((positive_proba >= low_threshold) & (positive_proba < high_threshold))
high_count = np.sum(positive_proba >= high_threshold)

print(f"Distribution:")
print(f"  Low: {low_count} ({low_count/len(positive_proba)*100:.1f}%)")
print(f"  Medium: {medium_count} ({medium_count/len(positive_proba)*100:.1f}%)")
print(f"  High: {high_count} ({high_count/len(positive_proba)*100:.1f}%)")


joblib.dump(model, "best_model.pkl")
joblib.dump(scaler, "scaler.pkl")
joblib.dump(list(X.columns), "feature_names.pkl")


thresholds = {
    "low_threshold": low_threshold,
    "high_threshold": high_threshold
}
joblib.dump(thresholds, "thresholds.pkl")

print("\n✅ Model retrained and saved successfully!")
print("Files saved:")
print("  - best_model.pkl")
print("  - scaler.pkl") 
print("  - feature_names.pkl")
print("  - thresholds.pkl")
