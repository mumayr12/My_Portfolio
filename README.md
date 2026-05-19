# Mohammed Umayr — Portfolio

A modern full-stack portfolio website built with **Django REST Framework** (backend) and **React + Bootstrap** (frontend).

## Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Backend  | Django 6, Django REST Framework     |
| Frontend | React 19, Vite, Bootstrap 5         |
| Database | SQLite (dev)                        |

## Project Structure

```
Portfolio/
├── backend/          # Django API
│   ├── api/          # Models, serializers, views
│   └── portfolio_api/
└── frontend/         # React SPA
    └── src/
        └── components/
```

## Quick Start

### 1. Backend

```powershell
cd backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_portfolio
python manage.py runserver
```

API: http://127.0.0.1:8000/api/profile/me/

### 2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Site: http://localhost:5173

## Updating Content

- **Via admin:** Create a superuser (`python manage.py createsuperuser`), then edit at http://127.0.0.1:8000/admin/
- **Re-seed from CV:** `python manage.py seed_portfolio` (replaces all portfolio data)

## Production Notes

- Set `DEBUG=False` and a strong `SECRET_KEY` in environment variables
- Configure `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS`
- Build frontend: `npm run build` and serve static files or deploy separately

## License

Personal portfolio — all rights reserved.
