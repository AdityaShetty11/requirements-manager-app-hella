# Full Stack Exercise

A full-stack web application with user authentication and requirements management.

---

## What it does

- Users can sign up and log in
- After logging in, users are taken to the Requirements page
- The Requirements page shows a table of all requirements and a form to add new ones
- Passwords are hashed, tokens are used for auth, and all data is stored in PostgreSQL

---

## Project Structure

```
repo/
├── backend/       FastAPI backend
├── frontend/      React frontend
├── schema.sql     Database schema
└── README.md
```

---

## Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL running locally

---

## Database Setup

Run the schema file against your PostgreSQL instance to create the required schemas and tables:

```bash
psql -U <your_user> -d <your_database> -f schema.sql
```

---

## Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Copy the example env file and fill in your values:
   ```bash
   cp .env.example .env
   ```

   | Variable | Description |
   |----------|-------------|
   | `DB_HOST` | PostgreSQL host (e.g. `localhost`) |
   | `DB_PORT` | PostgreSQL port (e.g. `5432`) |
   | `DB_NAME` | Database name |
   | `DB_USER` | Database user |
   | `DB_PASSWORD` | Database password |
   | `JWT_SECRET` | Any long random string |
   | `JWT_ALGORITHM` | `HS256` |
   | `JWT_EXPIRE_MINUTES` | Token expiry in minutes (e.g. `60`) |
   | `ALLOWED_ORIGIN` | Frontend URL (e.g. `http://localhost:5173`) |

5. Start the server:
   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at `http://localhost:8000`.

---

## Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the example env file:
   ```bash
   cp .env.example .env
   ```

   | Variable | Description |
   |----------|-------------|
   | `VITE_API_BASE_URL` | Backend URL (e.g. `http://localhost:8000`) |

4. Start the dev server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/signup` | No | Register a new user |
| POST | `/auth/login` | No | Log in and receive a token |
| GET | `/requirements` | Yes | Fetch all requirements |
| POST | `/requirements` | Yes | Create a new requirement |

---

## Incomplete / Known Limitations

None. All requirements from the specification are implemented.

---

## Future Improvements

- **UI redesign with Material UI** — the current UI uses plain CSS. Migrating to MaterialUI would improve the look and feel with a consistent component library out of the box.
