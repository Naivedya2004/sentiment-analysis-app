# backend/model/train.py
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC
from sklearn.metrics import classification_report, accuracy_score
import joblib
import os

DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')
ARTIFACTS_DIR = os.path.join(os.path.dirname(__file__), 'artifacts')
os.makedirs(ARTIFACTS_DIR, exist_ok=True)

def load_data():
    df_train = pd.read_csv(os.path.join(DATA_DIR, 'train.csv'))
    if not {'text','label'}.issubset(df_train.columns):
        raise ValueError("CSV must have 'text' and 'label' columns")
    return df_train

def build_pipeline():
    # Vectorizer + LinearSVC in a Pipeline
    return Pipeline(steps=[
        ('tfidf', TfidfVectorizer(
            lowercase=True,
            stop_words='english',
            ngram_range=(1,2),
            max_features=50000
        )),
        ('clf', LinearSVC())
    ])

def main():
    df = load_data()
    X_train, X_valid, y_train, y_valid = train_test_split(
        df['text'], df['label'], test_size=0.2, random_state=42, stratify=df['label']
    )

    pipe = build_pipeline()
    pipe.fit(X_train, y_train)

    preds = pipe.predict(X_valid)
    acc = accuracy_score(y_valid, preds)
    print(f"Validation accuracy: {acc:.4f}")
    print(classification_report(y_valid, preds))

    # Save full pipeline as a single artifact
    joblib.dump(pipe, os.path.join(ARTIFACTS_DIR, 'sentiment_pipeline.joblib'))
    print("Saved to artifacts/sentiment_pipeline.joblib")

if __name__ == "__main__":
    main()
