import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix

print("=== DMD Model Diagnosis ===")


try:
    model = joblib.load("best_model.pkl")
    print("✅ Model loaded successfully")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    exit(1)


try:
    print("\n=== Loading training data ===")
    df = pd.read_csv('dmd_1_million_patients_ages_2_5.csv')
    print(f"Training data shape: {df.shape}")
    print(f"Columns: {list(df.columns)}")
    
    
    target_cols = ['Result', 'result', 'target', 'Target', 'label', 'Label', 'class', 'Class']
    target_col = None
    for col in target_cols:
        if col in df.columns:
            target_col = col
            break
    
    if target_col:
        print(f"Found target column: {target_col}")
        print(f"Target distribution:\n{df[target_col].value_counts()}")
        
        
        X = df.drop(columns=[target_col])
        y = df[target_col]
        
        print(f"Feature columns: {list(X.columns)}")
        print(f"Number of features: {len(X.columns)}")
        
        
        print("\n=== Testing model on training data ===")
        predictions = model.predict(X)
        proba = model.predict_proba(X)
        
        print(f"Raw predictions: {np.unique(predictions, return_counts=True)}")
        print(f"Probability shape: {proba.shape}")
        print(f"Probability range: {proba.min():.3f} to {proba.max():.3f}")
        
        
        if proba.shape[1] > 1:
            positive_proba = proba[:, 1]
        else:
            positive_proba = proba[:, 0]
        
        print(f"Positive class probability range: {positive_proba.min():.3f} to {positive_proba.max():.3f}")
        print(f"Probability percentiles:")
        percentiles = [10, 25, 50, 75, 90]
        for p in percentiles:
            value = np.percentile(positive_proba, p)
            print(f"  {p}th percentile: {value:.3f}")
        
        
        print("\n=== Suggested thresholds ===")
        low_threshold = np.percentile(positive_proba, 33)
        high_threshold = np.percentile(positive_proba, 67)
        print(f"Low threshold (33rd percentile): {low_threshold:.3f}")
        print(f"High threshold (67th percentile): {high_threshold:.3f}")
        
        
        low_count = np.sum(positive_proba < low_threshold)
        medium_count = np.sum((positive_proba >= low_threshold) & (positive_proba < high_threshold))
        high_count = np.sum(positive_proba >= high_threshold)
        
        print(f"Distribution with suggested thresholds:")
        print(f"  Low: {low_count} ({low_count/len(positive_proba)*100:.1f}%)")
        print(f"  Medium: {medium_count} ({medium_count/len(positive_proba)*100:.1f}%)")
        print(f"  High: {high_count} ({high_count/len(positive_proba)*100:.1f}%)")
        
    else:
        print("❌ No target column found")
        
except Exception as e:
    print(f"❌ Error analyzing training data: {e}")

print("\n=== Diagnosis complete ===")
