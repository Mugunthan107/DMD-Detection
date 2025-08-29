import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, accuracy_score
import joblib


print("Loading training data...")
df = pd.read_csv('dmd_1_million_patients_ages_2_5.csv')

print(f"Original shape: {df.shape}")
print(f"Columns: {list(df.columns)}")


target_cols = ['Result', 'result', 'target', 'Target', 'label', 'Label', 'class', 'Class']
cols_to_remove = [col for col in target_cols if col in df.columns]

if 'patient_id' in df.columns:
    cols_to_remove.append('patient_id')

print(f"Removing columns: {cols_to_remove}")


feature_df = df.drop(columns=cols_to_remove)
print(f"Feature shape: {feature_df.shape}")


target_col = None
for col in ['Result', 'result', 'target', 'Target']:
    if col in df.columns:
        target_col = col
        break

if target_col is None:
    print("No target column found!")
    exit(1)

print(f"Using target column: {target_col}")


X = feature_df
y = df[target_col]

print(f"X shape: {X.shape}")
print(f"y shape: {y.shape}")
print(f"Target distribution: {y.value_counts()}")


if y.dtype == 'object':
    
    unique_labels = y.unique()
    label_map = {label: i for i, label in enumerate(unique_labels)}
    y = y.map(label_map)
    print(f"Label mapping: {label_map}")


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

print(f"Training set: {X_train.shape}")
print(f"Test set: {X_test.shape}")


scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)


print("Training Logistic Regression...")
model = LogisticRegression(random_state=42, max_iter=1000)
model.fit(X_train_scaled, y_train)


y_pred = model.predict(X_test_scaled)
y_proba = model.predict_proba(X_test_scaled)


accuracy = accuracy_score(y_test, y_pred)
print(f"Accuracy: {accuracy:.4f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred))


print("Saving model and scaler...")
joblib.dump(model, 'best_model.pkl')
joblib.dump(scaler, 'scaler.pkl')

print("Model retrained and saved successfully!")
print(f"Features used: {list(X.columns)}")
print(f"Number of features: {len(X.columns)}")
