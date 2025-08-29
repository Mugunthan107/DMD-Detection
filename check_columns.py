import pandas as pd


df = pd.read_csv('dmd_1_million_patients_ages_2_5.csv', nrows=0)
print("Training dataset columns:")
print(list(df.columns))
print(f"Total columns: {len(df.columns)}")


if 'Result' in df.columns:
    print("\n'Result' column found - this should be removed for prediction")
else:
    print("\nNo 'Result' column found")
