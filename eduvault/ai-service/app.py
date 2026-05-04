"""
EduVault AI Classification Service
Flask server that classifies document filenames/content into categories.
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

CATEGORIES = {
    "Certificates": [
        "certificate", "cert", "certification", "award", "achievement",
        "diploma", "honor", "honour", "appreciation", "participation",
        "completion", "training", "workshop", "seminar", "internship",
        "merit", "distinction", "accreditation", "license", "licence",
    ],
    "Marksheets": [
        "marksheet", "mark sheet", "markcard", "grade", "grades", "result",
        "results", "transcript", "scorecard", "report card", "academic",
        "semester", "exam", "examination", "marks", "score", "gpa", "cgpa",
        "percentage", "subject", "board", "university", "college", "school",
        "midterm", "final", "annual",
    ],
    "Resume": [
        "resume", "cv", "curriculum vitae", "curriculum_vitae", "bio",
        "biodata", "profile", "portfolio", "cover letter", "cover_letter",
        "linkedin", "work experience", "employment", "objective", "career",
        "professional", "job application",
    ],
}

WEIGHTS = {"multi": 2, "single": 1}


def classify(filename: str, content: str = "") -> dict:
    combined = f"{filename} {content}".lower()
    combined = re.sub(r"[_\-\./]", " ", combined)

    scores = {cat: 0 for cat in CATEGORIES}

    for cat, keywords in CATEGORIES.items():
        for kw in keywords:
            if kw in combined:
                word_count = len(kw.split())
                scores[cat] += WEIGHTS["multi"] if word_count > 1 else WEIGHTS["single"]

    best_cat = max(scores, key=scores.get)
    best_score = scores[best_cat]

    if best_score == 0:
        best_cat = "Others"
        confidence = 40
    else:
        confidence = min(55 + best_score * 7, 97)

    # Extract tags from filename
    words = re.sub(r"[_\-\.]", " ", filename.lower())
    tags = [w for w in words.split() if len(w) > 2 and not w.isdigit()][:5]

    return {
        "category": best_cat,
        "confidence": int(confidence),
        "tags": tags,
        "scores": scores,
    }


@app.route("/classify", methods=["POST"])
def classify_endpoint():
    data = request.get_json(force=True, silent=True) or {}
    filename = data.get("filename", "")
    content = data.get("content", "")

    if not filename:
        return jsonify({"error": "filename is required"}), 400

    result = classify(filename, content)
    return jsonify(result)


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "OK", "service": "EduVault AI Classifier"})


@app.route("/batch", methods=["POST"])
def batch_classify():
    """Classify multiple files at once."""
    data = request.get_json(force=True, silent=True) or {}
    files = data.get("files", [])
    results = []
    for f in files:
        res = classify(f.get("filename", ""), f.get("content", ""))
        res["filename"] = f.get("filename", "")
        results.append(res)
    return jsonify({"results": results})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
