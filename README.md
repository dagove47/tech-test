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

---

## AWS Deployment Outline

Below is a high-level outline of how this project could be deployed on **AWS**:

### Backend (FastAPI)

- Build and push the Docker image to **Amazon ECR**.  
- Deploy via **Amazon ECS (Fargate)** for a fully managed container environment, or as a **Lambda** behind **API Gateway** for serverless execution.

### Frontend (React + Vite)

- Run `npm run build` to generate static assets.  
- Host the files in an **S3 bucket** with static website hosting.  
- Distribute globally with **CloudFront** + **ACM SSL** certificate.

### Database

- Use **Amazon RDS (PostgreSQL)** in a private subnet.  
- Enable automated backups and multi-AZ for redundancy.

### Secrets & Configuration

- Store JWT secrets and DB credentials in **AWS Secrets Manager** or **SSM Parameter Store**.  
- Grant ECS tasks or Lambda functions permissions via **IAM roles** (principle of least privilege).

### Networking & Security

- Use a **VPC** with private subnets for RDS and public subnets for ECS/Load Balancer.  
- Apply **Security Groups** to restrict traffic.  
- Terminate HTTPS with **Application Load Balancer** or **CloudFront**.

### CI/CD Pipeline

- Use **GitHub Actions** or **AWS CodePipeline** to:  
  - Run unit tests (Pytest, ESLint).  
  - Build and push Docker images.  
  - Deploy automatically to ECS and S3/CloudFront.

### Monitoring & Logging

- Enable **Amazon CloudWatch** for metrics, logs, and alarms.  
- Optionally integrate with **AWS X-Ray** for distributed tracing.
