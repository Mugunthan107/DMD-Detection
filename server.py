import io
import os
from typing import List, Optional

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="DMD Risk Prediction API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load artifacts
MODEL = None
SCALER = None
FEATURE_NAMES = None

def load_artifacts():
    global MODEL, SCALER, FEATURE_NAMES
    try:
        MODEL = joblib.load("best_model.pkl")
        print("Model loaded successfully")
    except Exception as e:
        print(f"Error loading model: {e}")
        MODEL = None
    
    try:
        SCALER = joblib.load("scaler.pkl")
        print("Scaler loaded successfully")
    except Exception as e:
        print(f"No scaler found: {e}")
        SCALER = None
    
    try:
        FEATURE_NAMES = joblib.load("feature_names.pkl")
        print("Feature names loaded successfully")
    except Exception as e:
        print(f"No feature names found: {e}")
        FEATURE_NAMES = None

# Load artifacts at startup
load_artifacts()

# Class to risk level mapping
CLASS_TO_RISK = {
    'Standard pediatric follow-up recommended': 'Low',
    'Continue routine monitoring': 'Low', 
    'Medium risk - monitor closely': 'Medium',
    'Increased monitoring recommended - pediatric neurology consultation': 'High',
    'URGENT: Immediate clinical evaluation recommended': 'High'
}

@app.get("/")
def root():
    return {"message": "DMD Risk API is running!"}

@app.post("/predict_csv")
async def predict_csv(file: UploadFile = File(...)):
    if MODEL is None:
        return {"error": "Model not loaded"}
    
    try:
        # Read CSV
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
        
        # Remove target column if present
        target_cols = ['Result', 'result', 'target', 'Target', 'label', 'Label', 'class', 'Class']
        for col in target_cols:
            if col in df.columns:
                df = df.drop(columns=[col])
                break
        
        # Ensure we have the right features
        if FEATURE_NAMES:
            # Use only the features the model was trained on
            missing_features = set(FEATURE_NAMES) - set(df.columns)
            if missing_features:
                return {"error": f"Missing features: {list(missing_features)}"}
            df = df[FEATURE_NAMES]
        
        # Scale features if scaler is available
        if SCALER:
            df_scaled = SCALER.transform(df)
        else:
            df_scaled = df.values
        
        # Get predictions and probabilities
        predictions = MODEL.predict(df_scaled)
        probabilities = MODEL.predict_proba(df_scaled)
        
        # Get the maximum probability for each prediction (confidence score)
        max_probs = np.max(probabilities, axis=1)
        
        # Map classes to risk levels
        risk_levels = [CLASS_TO_RISK.get(pred, 'Unknown') for pred in predictions]
        
        # Create results
        results = []
        for i, (pred, risk_level, max_prob) in enumerate(zip(predictions, risk_levels, max_probs)):
            results.append({
                "patient_id": f"Patient {i+1}",
                "risk_score": f"{max_prob:.3f}",
                "risk_category": f"{risk_level} Risk",
                "status": risk_level,
                "original_prediction": pred
            })
        
        return {"results": results}
        
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
