# Pavement condition prediction

Web tool that estimates Pavement Condition Index (PCI), International Roughness Index (IRI), and remaining service life from pavement age and traffic. The page is in `docs/`. Predictions run in the browser from the model files in `docs/models/`. The original trained models remain in `models/`.

The public site is GitHub Pages: https://mobiusss3.github.io/RuralPave-AI/

## Run locally

Use Python 3.11. The saved neural-network models need scikit-learn 1.3.0, and the gradient-boosting models need XGBoost 2.1.1.

```bash
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python server.py
```

Open http://127.0.0.1:8000/

## GitHub Pages

In the repository, open Settings → Pages. Under Build and deployment, choose Deploy from a branch. Set the branch to `main` and the folder to `/docs`, then save. The site address above becomes active after about a minute.

## Citation

The Zenodo DOI for release `v1.0.0` goes here after you archive the GitHub release.
