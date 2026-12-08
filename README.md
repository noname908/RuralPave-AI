# Pavement condition prediction

Web tool that estimates Pavement Condition Index (PCI), International Roughness Index (IRI), and remaining service life from pavement age and traffic. The page is in `UI/`. Predictions are served by `server.py` using the saved models in `models/`.

## Run locally

Use Python 3.11. The saved neural-network models need scikit-learn 1.3.0, and the gradient-boosting models need XGBoost 2.1.1.

```bash
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python server.py
```

Open http://127.0.0.1:8000/

## Citation

The Zenodo DOI for release `v1.0.0` goes here after you archive the GitHub release.
