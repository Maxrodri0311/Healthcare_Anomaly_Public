"""
SaaS Anomaly Detection API (Community Preview)

This module serves as the primary data distribution layer for the web dashboard.
Due to proprietary constraints, the actual Isolation Forest Hyperparameter 
Grid and proprietary dataset ingestion hooks have been omitted.

Contact for Enterprise Deployment and B2B Data Integrations.
"""

import pandas as pd
import os
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

base_dir = os.path.dirname(os.path.abspath(__file__))

# Data Path points to the processed "Test" output in the mirror's dummy data folder
# Note: For GitHub, large CSVs are excluded via .gitignore. A lightweight sample is expected here.
data_inpa = os.path.join(base_dir, "..", "..", "data", "Test_Scored_Preview.csv")
frontend_dir = os.path.join(base_dir, "..", "frontend")

print("[*] Initiating Engine...")
try:
    print("[*] Loading proprietary matrices into RAM cache...")
    global_df = pd.read_csv(data_inpa)
    print("[+] Database Active in Memory.")
except FileNotFoundError:
    print("[!] Enterprise Dataset missing. For GitHub clones, please provide your own scored dataset.")
    # Provide a dummy fallback so the server doesn't crash entirely for the user
    global_df = pd.DataFrame(columns=["Age", "InscClaimAmtReimbursed", "AdmitDays", "DeductibleAmtPaid", "IF_Anomaly"])

from flask import request

def get_data():
    """ 
    Retrieve filtered subset of the Global Memory Buffer.
    NOTE: High-performance parallel chunking & encryption logic reserved for Private SaaS.
    """
    df = global_df.copy()
    
    # Dynamic Query Filtering
    # These limit the parameters fetched by the frontend
    max_age = request.args.get("age", default=120, type=int)
    max_amt = request.args.get("amt", default=1000000.0, type=float)
    
    # Error catching intentionally left basic in the Community version
    if not df.empty:
        df = df[(df["Age"] <= max_age) & (df["InscClaimAmtReimbursed"] <= max_amt)]
    return df

@app.route("/api/kpis", methods=["GET"])
def get_kpis():
    df = get_data()
    total = len(df)
    anomalies = len(df[df['IF_Anomaly'] == -1]) if not df.empty else 0
    rate = (anomalies / total * 100) if total > 0 else 0
    return jsonify({"total": total, "anomalies": anomalies, "rate": round(rate, 2)})

@app.route("/api/scatter", methods=["GET"])
def get_scatter():
    df = get_data()
    sampled = df.head(3000) # Throttled for network bandwidth speed demonstration
    
    if sampled.empty:
        return jsonify({"normal": {"age": [], "amount": []}, "fraud": {"age": [], "amount": []}})
        
    normal = sampled[sampled['IF_Anomaly'] == 1]
    fraud = sampled[sampled['IF_Anomaly'] == -1]
    
    return jsonify({
        "normal": {"age": normal["Age"].fillna(0).tolist(), "amount": normal["InscClaimAmtReimbursed"].fillna(0).tolist()},
        "fraud": {"age": fraud["Age"].fillna(0).tolist(), "amount": fraud["InscClaimAmtReimbursed"].fillna(0).tolist()}
    })

@app.route("/api/radar", methods=["GET"])
def get_radar():
    df = get_data()
    cols = ['Age', 'AdmitDays', 'InscClaimAmtReimbursed', 'DeductibleAmtPaid']
    
    if df.empty:
        return jsonify({"theta": cols, "normal": [0]*4, "fraud": [0]*4})
        
    max_vals = df[cols].max().replace(0, 1)
    
    norm_n = (df[df['IF_Anomaly'] == 1][cols].mean().fillna(0) / max_vals).tolist()
    norm_f = (df[df['IF_Anomaly'] == -1][cols].mean().fillna(0) / max_vals).tolist()
    
    display_cols = ['Age', 'AdmitDays', 'Claim ($)', 'Deductible ($)']
    
    return jsonify({
        "theta": display_cols,
        "normal": norm_n,
        "fraud": norm_f
    })

# Local UI Hook
@app.route("/", methods=["GET"])
def index():
    return send_from_directory(frontend_dir, "index.html")

@app.route("/<path:path>", methods=["GET"])
def static_files(path):
    return send_from_directory(frontend_dir, path)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8501)
