# 02 House Price Prediction

Data is a seeded synthetic housing market with area, rooms, age and three neighborhoods. A fit-on-training pipeline handles missing ages and encodes neighborhood. Three models are compared on an unseen 20% split. Never use these synthetic estimates as market valuations.

Exercise: Compare holdout MAE and R² for the three models. Change neighborhood with the other form fields fixed and explain the effect. Stretch: Replace the synthetic data with Ames Housing and compare the impact of skew and outliers.

## Live app

- [Vercel dashboard](https://house-price-prediction-alpha-five.vercel.app/)
- [FastAPI documentation](https://sangeeth-house-price-prediction-api.onrender.com/docs)

## Run locally

From the repository root, configure the backend with `.env.example` and export those variables in your shell, or use Docker Compose. Apply `backend/db/history.sql` in your Supabase project and provision this project's service credential as described in `docs/architecture.md`.

```sh
docker compose up --build backend
cd frontend
npm install
npm run dev
```

The browser client defaults to the production API. Set the API endpoint in `frontend/public/predictor.js` to `http://localhost:8000` when testing against a local backend.

The demo keeps up to 20 recent predictions per browser session. It accepts synthetic model inputs only. Browser storage preserves the private session across refreshes.
