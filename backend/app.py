# backend/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'model', 'artifacts', 'sentiment_pipeline.joblib')
pipeline = joblib.load(MODEL_PATH)

LABELS = {'positive', 'negative', 'neutral'}  # optional sanity set

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True) or {}
    text = data.get("text", "").strip()

    if not text:
        return jsonify({"error": "text is required"}), 400

    # Predict label
    label = pipeline.predict([text])[0]

    # Optional: Decision function to derive confidence-like score
    # LinearSVC doesn't have predict_proba; you can omit or map margins
    response = {
        "label": label,
        "text": text
    }
    return jsonify(response), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
