
from flask import Flask, jsonify, send_from_directory
from pathlib import Path
import json

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend"

app = Flask(
    __name__,
    static_folder=str(FRONTEND_DIR),
    static_url_path="/static"
)

@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/api/instruments")
def get_instruments():
    file_path = BASE_DIR / "instruments.json"

    with open(file_path, "r", encoding="utf-8") as file:
        instruments = json.load(file)

    return jsonify(instruments)


if __name__ == "__main__":
    app.run(debug=True)
