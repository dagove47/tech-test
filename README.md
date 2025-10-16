# Technical Test – Full Stack Application

## Overview

This project is a **containerized full-stack application** built with:

* **Backend:** FastAPI (Python 3.11)
* **Frontend:** React + Vite
* **Database:** PostgreSQL
* **Orchestration:** Docker Compose

The application allows **user authentication** using JWT and provides CRUD operations for **“Estimates”** (quotes) through a RESTful API.

---

## Features

### Authentication

* `/login` — form-based authentication (OAuth2 standard)

### Estimates Management

* `GET /estimates` — list all or filtered estimates
* `POST /estimates` — create a new estimate
* `PUT /estimates/{id}` — update status (approved, rejected, etc.)

### Health Check

* `GET /health` — verifies API is alive

---

## Technologies Used

| Layer             | Technology                         |
| ----------------- | ---------------------------------- |
| **Backend**       | FastAPI, SQLAlchemy, Pydantic, JWT |
| **Frontend**      | React, Vite, Fetch API             |
| **Database**      | PostgreSQL                         |
| **Testing**       | Pytest                             |
| **Auth**          | OAuth2PasswordRequestForm + JWT    |
| **Orchestration** | Docker Compose                     |

---

## Setup & Execution

### Prerequisites

* Docker & Docker Compose installed
* Port `5173` (frontend) and `8000` (backend) available

### 1 - Clone the repository

```bash
git clone https://github.com/<your-username>/tech-test.git
cd tech-test
```

### 2 - Build and run containers

```bash
docker-compose up --build
```

### 3 - Access the app

* **Frontend:** [http://localhost:5173](http://localhost:5173)
* **Swagger API Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)
* **Database (internal):** postgres:5432

---

## Credentials

| Username | Password | Role      |
| -------- | -------- | --------- |
| admin    | admin123 | Superuser |

---

## Running Tests

Execute automated API tests (Pytest) inside the backend container:

```bash
docker-compose exec -e PYTHONPATH=/app backend pytest -v
```

Expected output:

```
tests/test_main.py::test_login_success PASSED
tests/test_main.py::test_create_and_list_estimates PASSED
```

---

## Development Notes

* Swagger UI is enabled for easy testing.
* The backend auto-reloads on code changes (`uvicorn --reload`).
* Frontend is configured to communicate with the backend via environment variables (`VITE_API_URL=http://localhost:8000`).
* CORS is fully open for testing (`allow_origins=["*"]`).
