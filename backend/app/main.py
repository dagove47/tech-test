from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import Optional
from app import database, models, schemas, crud, auth
from app.schemas import EstimateCreate, EstimateOut, LoginRequest, TokenOut

# Initialize database tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Estimates API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

# -----------------------------
# Authentication Endpoints
# -----------------------------

@app.post("/login", response_model=TokenOut, summary="Login (form)")
def login_form(
    form_data: OAuth2PasswordRequestForm = Depends(),  # requiere python-multipart
):
    """
    Authenticates a user using form data credentials.
    Args:
        form_data (OAuth2PasswordRequestForm): Submitted form data with username and password.
    Returns:
        TokenOut: JWT access token and token type.
    Raises:
        HTTPException: 401 if credentials are invalid.
    """
    username = form_data.username
    password = form_data.password
    if not auth.authenticate_user(username, password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = auth.create_access_token({"sub": username})
    return {"access_token": token, "token_type": "bearer"}

@app.post("/login_json", response_model=TokenOut, summary="Login (JSON)")
def login_json(payload: LoginRequest):
    """
    Authenticates a user via a JSON body instead of form-data.
    Useful for Postman or direct API calls.
    Args:
        payload (LoginRequest): JSON with `username` and `password`.
    Returns:
        TokenOut: JWT access token and token type.
    Raises:
        HTTPException: 401 if credentials are invalid.
    """
    if not auth.authenticate_user(payload.username, payload.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = auth.create_access_token({"sub": payload.username})
    return {"access_token": token, "token_type": "bearer"}

# -----------------------------
# Estimates Endpoints
# -----------------------------

@app.get("/estimates", response_model=list[EstimateOut])
def list_estimates(
    status: Optional[str] = None,
    limit: int = 50,
    offset: int = 0,
    db: Session = Depends(database.get_db),
    current_user: str = Depends(auth.get_current_user),
):
    """
    Retrieves a list of estimates, optionally filtered by status.
    Args:
        status (Optional[str]): Filter by status (`pending`, `approved`, `rejected`).
        limit (int): Max number of results to return.
        offset (int): Pagination offset.
        db (Session): SQLAlchemy session dependency.
        current_user (str): Authenticated user (from JWT).
    Returns:
        list[EstimateOut]: List of estimate records.
    """
    return crud.get_estimates(db, status=status, limit=limit, offset=offset)

@app.post("/estimates", response_model=EstimateOut)
def create_estimate(
    estimate: EstimateCreate,
    db: Session = Depends(database.get_db),
    current_user: str = Depends(auth.get_current_user),
):
    """
    Creates a new estimate record.
    Args:
        estimate (EstimateCreate): Input data for the new estimate.
        db (Session): SQLAlchemy session dependency.
        current_user (str): Authenticated user.
    Returns:
        EstimateOut: The created estimate record.
    """
    return crud.create_estimate(db, estimate)

@app.put("/estimates/{estimate_id}", response_model=EstimateOut)
def update_estimate_status(
    estimate_id: int,
    status: str,
    db: Session = Depends(database.get_db),
    current_user: str = Depends(auth.get_current_user),
):
    """
    Updates the status of an existing estimate.
    Args:
        estimate_id (int): ID of the estimate to update.
        status (str): New status value.
        db (Session): SQLAlchemy session dependency.
        current_user (str): Authenticated user.
    Returns:
        EstimateOut: Updated estimate data.
    Raises:
        HTTPException: 404 if the estimate does not exist.
    """
    updated = crud.update_status(db, estimate_id, status)
    if not updated:
        raise HTTPException(status_code=404, detail="Estimate not found")
    return updated

# -----------------------------
# Health Check
# -----------------------------

@app.get("/health")
def health():
    """
    Basic health check endpoint.
    Returns:
        dict: {"status": "ok"} if API is running.
    """
    return {"status": "ok"}
