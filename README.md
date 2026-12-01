# 02 House Price Prediction

Data is a seeded synthetic housing market with area, rooms, age and three neighborhoods. A fit-on-training pipeline handles missing ages and encodes neighborhood. Three models are compared on an unseen 20% split. Never use these synthetic estimates as market valuations.

Exercise: Compare holdout MAE and R² for the three models. Change neighborhood with the other form fields fixed and explain the effect. Stretch: Replace the synthetic data with Ames Housing and compare the impact of skew and outliers.

## Run locally

Open `index.html` in a browser to run the exported model. For the reproducible Python models and optional local API, install `requirements.txt` and run `python -m uvicorn main:app`. Open `/docs` to explore the API.
