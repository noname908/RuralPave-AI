import os

import joblib
import numpy as np
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UI_DIR = os.path.join(BASE_DIR, "docs")
MODELS_DIR = os.path.join(BASE_DIR, "models")

app = Flask(__name__, static_folder=UI_DIR, static_url_path="")
CORS(app)


def resolve_model(name):
    filename = os.path.basename(name or "")
    if filename != name or not filename.endswith(".joblib"):
        raise ValueError("Model file must be a .joblib file in the models folder.")
    path = os.path.join(MODELS_DIR, filename)
    if not os.path.isfile(path):
        raise FileNotFoundError(filename)
    return path


@app.route("/", methods=["GET", "POST"])
def process():
    if request.method == "GET":
        return send_from_directory(UI_DIR, "index.html")

    disc_comments = request.get_json(force=True)
    try:
        modelpath1 = resolve_model(disc_comments[1])
        modelpath2 = resolve_model(disc_comments[2])
        if disc_comments[0] == "2":
            model_input = disc_comments[3:]
        else:
            model_input = disc_comments[3]
    except (TypeError, IndexError, ValueError, FileNotFoundError) as exc:
        return jsonify({"error": str(exc)}), 400

    arr_pci = np.array(model_input).reshape(1, -1)
    model_pci = joblib.load(modelpath1)
    model_iri = joblib.load(modelpath2)
    y_pred_pci = model_pci.predict(arr_pci)
    y_pred_iri = model_iri.predict(arr_pci)
    response = jsonify(str(y_pred_pci[0]) + "_" + str(y_pred_iri[0]))
    response.headers.add("Access-Control-Allow-Origin", "*")
    return response


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    app.run(host="0.0.0.0", port=port, debug=False)
