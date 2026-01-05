import pandas as pd
import os

files = [
    '../docs/顧客檔案資料.xlsx',
    '../docs/顧客餐飲消費紀錄.xlsx'
]

for f in files:
    print(f"--- Analyzing {f} ---")
    if os.path.exists(f):
        try:
            df = pd.read_excel(f)
            print(f"Columns: {list(df.columns)}")
            print(f"Shape: {df.shape}")
            print("Head:")
            print(df.head(3))
            print("Types:")
            print(df.dtypes)
        except Exception as e:
            print(f"Error reading {f}: {e}")
    else:
        print(f"File not found: {f}")
    print("\n")
