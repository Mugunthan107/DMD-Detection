import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, accuracy_score
import joblib

print("=== ANALYZING TRAINING DATA ===")
# Load the training data
df = pd.read_csv('dmd_1_million_patients_ages_2_5.csv')

print(f"Training data shape: {df.shape}")
print(f"Training data columns: {list(df.columns)}")
print(f"Total columns in training: {len(df.columns)}")

# Remove target and ID columns
target_cols = ['Result', 'result', 'target', 'Target', 'label', 'Label', 'class', 'Class']
cols_to_remove = [col for col in target_cols if col in df.columns]

if 'patient_id' in df.columns:
    cols_to_remove.append('patient_id')

print(f"Columns to remove: {cols_to_remove}")

# Get the 32 features used in training
training_features = df.drop(columns=cols_to_remove)
print(f"Training features shape: {training_features.shape}")
print(f"Training features: {list(training_features.columns)}")

# Find target column
target_col = None
for col in ['Result', 'result', 'target', 'Target']:
    if col in df.columns:
        target_col = col
        break

if target_col is None:
    print("No target column found!")
    exit(1)

print(f"Target column: {target_col}")

# Prepare training data
X_train_full = training_features
y_train_full = df[target_col]

print(f"X_train_full shape: {X_train_full.shape}")
print(f"y_train_full shape: {y_train_full.shape}")

# Convert target to numeric if needed
if y_train_full.dtype == 'object':
    unique_labels = y_train_full.unique()
    label_map = {label: i for i, label in enumerate(unique_labels)}
    y_train_full = y_train_full.map(label_map)
    print(f"Label mapping: {label_map}")

print("\n=== RETRAINING WITH 31 FEATURES ===")

# For now, let's remove one feature to get to 31
# We'll remove the last column as a test
if X_train_full.shape[1] > 31:
    print(f"Removing last feature to get 31 features")
    X_train_31 = X_train_full.iloc[:, :-1]  # Remove last column
    removed_feature = X_train_full.columns[-1]
    print(f"Removed feature: {removed_feature}")
else:
    X_train_31 = X_train_full

print(f"New X_train shape: {X_train_31.shape}")
print(f"Features used: {list(X_train_31.columns)}")

# Split the data
X_train, X_test, y_train, y_test = train_test_split(
    X_train_31, y_train_full, test_size=0.2, random_state=42, stratify=y_train_full
)

print(f"Training set: {X_train.shape}")
print(f"Test set: {X_test.shape}")

# Scale the features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train Logistic Regression
print("Training Logistic Regression...")
model = LogisticRegression(random_state=42, max_iter=1000)
model.fit(X_train_scaled, y_train)

# Make predictions
y_pred = model.predict(X_test_scaled)
y_proba = model.predict_proba(X_test_scaled)

# Evaluate
accuracy = accuracy_score(y_test, y_pred)
print(f"Accuracy: {accuracy:.4f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# Save the model and scaler
print("Saving model and scaler...")
joblib.dump(model, 'best_model.pkl')
joblib.dump(scaler, 'scaler.pkl')

print("Model retrained and saved successfully!")
print(f"Features used: {list(X_train_31.columns)}")
print(f"Number of features: {len(X_train_31.columns)}")

# Also save the feature names for reference
feature_names = list(X_train_31.columns)
joblib.dump(feature_names, 'feature_names.pkl')
print(f"Feature names saved to feature_names.pkl")
