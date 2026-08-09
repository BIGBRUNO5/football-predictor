# Football Predictor

Football Predictor is a full-stack football betting intelligence platform with a Django backend, a Next.js frontend, and modular apps for fixtures, predictions, recommendations, ingestion, and ML workflows.

## What this project includes

- Django REST API for predictions and recommendations
- Modular app structure for teams, fixtures, stats, predictions, ingestion, ML, and recommendations
- Next.js frontend for a polished user experience
- Local SQLite fallback for easier onboarding
- A Betika-style slip analysis concept for daily recommendations and personalized betting insights

## Project structure

- `backend/` — Django backend project and apps
- `backend/core/` — Django project settings, routing, WSGI/ASGI
- `backend/teams/`, `backend/fixtures/`, `backend/stats/`, `backend/predictions/` — domain models and business logic
- `backend/ingestion/` — external data ingestion pipeline
- `backend/ml_engine/` — feature engineering and model training scaffolding
- `backend/recommendations/` — ranking and recommendation engine
- `frontend/` — Next.js app for the user interface

## Getting started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd football-predictor
```

### 2. Create and activate a virtual environment

On Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

### 3. Install backend dependencies

```bash
pip install Django djangorestframework psycopg2-binary python-decouple django-cors-headers djangorestframework-simplejwt
```

### 4. Install frontend dependencies

```bash
cd frontend
npm install
cd ..
```

### 5. Create a local environment file
Create a `.env` file at the project root with your Football Data API key:

```bash
cat > .env <<'EOF'
FOOTBALL_API_KEY=4dc0fc55e5d145049e5639b7864d47f4
EOF
```

The project uses `python-decouple` to read `.env`, and `.env` is already excluded by `.gitignore`.

Add any keys you need here, for example:

```bash
FOOTBALL_API_KEY=4dc0fc55e5d145049e5639b7864d47f4
ODDS_API_KEY=487235f7939594463601d8ad361186e5
```

### 6. Run the backend

```bash
venv\Scripts\python.exe manage.py migrate
venv\Scripts\python.exe manage.py runserver
```

The backend will be available at:

- http://127.0.0.1:8000/
- http://127.0.0.1:8000/api/recommendations/top-picks/

### 6. Run the frontend

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will be available at:

- http://localhost:3000/

## Local database note

The project currently supports a local SQLite fallback for easier setup. If you want to use PostgreSQL instead, update the `.env` file and switch `USE_SQLITE` to `false`.

## How to contribute

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes and commit them:

```bash
git add .
git commit -m "Add your feature"
```

4. Push your branch:

```bash
git push origin feature/your-feature-name
```

5. Open a pull request with a clear summary of your changes.

## Suggested contribution areas

- Improve the recommendation engine
- Add richer frontend pages and components
- Improve ingestion reliability
- Add tests for the Django API and ML pipeline
- Improve documentation and onboarding

## GitHub push checklist

Before pushing to GitHub:

- Check that your `.env` file is not committed if it contains secrets
- Make sure `db.sqlite3` and local virtual environment files are not unintentionally committed
- Review the repository state with:

```bash
git status
```

## License

This project is currently unlicensed. If you plan to share it publicly, consider adding a license such as MIT.
